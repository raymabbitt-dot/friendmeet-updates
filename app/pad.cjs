// Gives this computer an Xbox controller that isn't really there, which a friend in a call holds.
// Windows has no way to do that by itself, so it needs the free ViGEmBus driver (github.com/nefarius/ViGEmBus).
// ViGEmClient.dll talks to that driver. It's by Nefarius Software Solutions and contributors, under the MIT license.
// ViGEmClient.dll's license:
/*
MIT License

Copyright (c) 2017-2019 Nefarius Software Solutions e.U. and Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
const fs = require('node:fs');
const path = require('node:path');

const DRIVER = 'https://github.com/nefarius/ViGEmBus/releases/latest';
const OK = 0x20000000;
const MISSING = 0xe0000001;
const NOTHING = { wButtons: 0, bLeftTrigger: 0, bRightTrigger: 0, sThumbLX: 0, sThumbLY: 0, sThumbRX: 0, sThumbRY: 0 };
/** What the controller is given. Null for anything that doesn't make sense. */
function report(e) {
  if (!e || !Number.isInteger(e.b) || !Array.isArray(e.x) || e.x.length !== 4 || ![e.l, e.r, ...e.x].every(Number.isFinite)) return null;
  const pull = (n) => Math.round(Math.min(1, Math.max(0, n)) * 255);
  const lean = (n) => { const v = Math.min(1, Math.max(-1, n)); return Math.round(v * (v < 0 ? 32768 : 32767)); };
  // The middle button opens Windows' own menus, so it never comes through.
  return { wButtons: e.b & 0xf3ff, bLeftTrigger: pull(e.l), bRightTrigger: pull(e.r), sThumbLX: lean(e.x[0]), sThumbLY: lean(e.x[1]), sThumbRX: lean(e.x[2]), sThumbRY: lean(e.x[3]) };
}
function library(koffi, file) {
  const REPORT = koffi.struct({ wButtons: 'uint16', bLeftTrigger: 'uint8', bRightTrigger: 'uint8', sThumbLX: 'int16', sThumbLY: 'int16', sThumbRX: 'int16', sThumbRY: 'int16' });
  const lib = koffi.load(file);
  const one = (name, back, ...takes) => lib.func(name, back, takes);
  return {
    alloc: one('vigem_alloc', 'void *'), free: one('vigem_free', 'void', 'void *'),
    connect: one('vigem_connect', 'uint32', 'void *'), disconnect: one('vigem_disconnect', 'void', 'void *'),
    make: one('vigem_target_x360_alloc', 'void *'), drop: one('vigem_target_free', 'void', 'void *'),
    add: one('vigem_target_add', 'uint32', 'void *', 'void *'), remove: one('vigem_target_remove', 'uint32', 'void *', 'void *'),
    update: one('vigem_target_x360_update', 'uint32', 'void *', 'void *', REPORT),
  };
}
/** Plugs one in. Returns { send, unplug }, or { problem: 'driver' | 'failed' }. */
function plugWith(lib) {
  const bus = lib.alloc();
  if (!bus) return { problem: 'failed' };
  const at = lib.connect(bus) >>> 0;
  if (at !== OK) { lib.free(bus); return { problem: at === MISSING ? 'driver' : 'failed', code: at.toString(16) }; }
  const pad = lib.make();
  const added = pad ? lib.add(bus, pad) >>> 0 : 0;
  if (added !== OK) { if (pad) lib.drop(pad); lib.disconnect(bus); lib.free(bus); return { problem: 'failed', code: added.toString(16) }; }
  return {
    send: (r) => (lib.update(bus, pad, r) >>> 0) === OK,
    unplug() { lib.update(bus, pad, NOTHING); lib.remove(bus, pad); lib.drop(pad); lib.disconnect(bus); lib.free(bus); },
  };
}
let lib;
/** Returns what plugs a controller into this computer, or null where that isn't possible. */
function socket(dataDir) {
  // For tests: writes down what the controller does. A file next to it stands in for the missing driver.
  const list = process.env.FRIENDMEET_PAD;
  if (list) return () => (fs.existsSync(`${list}-missing`) ? { problem: 'driver' } : { send: (r) => { fs.appendFileSync(list, `${JSON.stringify(r)}\n`); return true; }, unplug: () => fs.appendFileSync(list, '"unplugged"\n') });
  if (process.platform !== 'win32') return null;
  let file = path.join(__dirname, 'ViGEmClient.dll');
  // Windows can't read a library from inside the packed app, so that one gets a copy outside.
  if (/app\.asar[\\/]/.test(file)) {
    const copy = path.join(dataDir, 'ViGEmClient.dll');
    const bytes = fs.readFileSync(file);
    if (!fs.existsSync(copy) || !fs.readFileSync(copy).equals(bytes)) fs.writeFileSync(copy, bytes);
    file = copy;
  }
  lib ??= library(require(path.join(__dirname, 'koffi.node')), file);
  return () => plugWith(lib);
}
/** One friend's controller, from their first press until unplug. said: 'on', 'driver' or 'failed', when that changes. */
function pad({ plug, said, log = () => {}, now = Date.now, retry = 3000, quiet = 1000 }) {
  let on = null;
  let state = null;
  let triedAt = -Infinity;
  let timer = null;
  const say = (s) => { if (s !== state) { state = s; said(s); } };
  const unplug = () => { clearTimeout(timer); const was = on; on = null; try { was?.unplug(); } catch (err) { log(err); } };
  return {
    unplug,
    update(e) {
      const r = report(e);
      if (!r) return;
      if (!on) {
        if (now() - triedAt < retry) return;
        triedAt = now();
        let got;
        try { got = plug(); } catch (err) { log(err); got = { problem: 'failed' }; }
        if (got.problem) { if (got.problem !== state) log(`Controller: ${got.problem} ${got.code ?? ''}`); return say(got.problem); }
        on = got;
        say('on');
      }
      if (!on.send(r)) { unplug(); return say('failed'); }
      // If their connection drops, nothing may stay held down.
      clearTimeout(timer);
      timer = setTimeout(() => { on?.send(NOTHING); }, quiet);
    },
  };
}
module.exports = { DRIVER, NOTHING, library, pad, plugWith, report, socket };
