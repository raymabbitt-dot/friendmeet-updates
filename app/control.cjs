// Turns what a friend does on the picture of a shared screen into mouse and keyboard input on this computer.
const path = require('node:path');
const fs = require('node:fs');

// Where each key sits on the keyboard, so games and every keyboard language work. E0 marks the second key of a pair.
const SCAN = {};
const row = (first, names) => names.split(' ').forEach((n, i) => { SCAN[n] = first + i; });
row(0x01, 'Escape Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0 Minus Equal Backspace Tab KeyQ KeyW KeyE KeyR KeyT KeyY KeyU KeyI KeyO KeyP BracketLeft BracketRight Enter ControlLeft KeyA KeyS KeyD KeyF KeyG KeyH KeyJ KeyK KeyL Semicolon Quote Backquote ShiftLeft Backslash KeyZ KeyX KeyC KeyV KeyB KeyN KeyM Comma Period Slash ShiftRight NumpadMultiply AltLeft Space CapsLock F1 F2 F3 F4 F5 F6 F7 F8 F9 F10');
row(0x46, 'ScrollLock Numpad7 Numpad8 Numpad9 NumpadSubtract Numpad4 Numpad5 Numpad6 NumpadAdd Numpad1 Numpad2 Numpad3 Numpad0 NumpadDecimal');
Object.assign(SCAN, { IntlBackslash: 0x56, F11: 0x57, F12: 0x58 });
const E0 = 0xe000;
Object.assign(SCAN, { NumLock: E0 | 0x45, NumpadEnter: E0 | 0x1c, ControlRight: E0 | 0x1d, NumpadDivide: E0 | 0x35, AltRight: E0 | 0x38, Home: E0 | 0x47, ArrowUp: E0 | 0x48, PageUp: E0 | 0x49, ArrowLeft: E0 | 0x4b, ArrowRight: E0 | 0x4d, End: E0 | 0x4f, ArrowDown: E0 | 0x50, PageDown: E0 | 0x51, Insert: E0 | 0x52, Delete: E0 | 0x53, MetaLeft: E0 | 0x5b, MetaRight: E0 | 0x5c, ContextMenu: E0 | 0x5d });

const part = (n) => (Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : null);
/** Keeps track of what is held down, so nothing stays stuck when control ends. Each step is a small list for the computer to do. */
function driver() {
  const keys = new Set();
  const buttons = new Set();
  const at = (e, area) => {
    const [x, y] = [part(e.x), part(e.y)];
    return x === null || y === null ? null : { do: 'move', x: Math.round(area.x + x * (area.width - 1)), y: Math.round(area.y + y * (area.height - 1)) };
  };
  const release = () => {
    const out = [...[...buttons].map((button) => ({ do: 'button', button, down: false })), ...[...keys].map((scan) => ({ do: 'key', scan, down: false }))];
    keys.clear();
    buttons.clear();
    return out;
  };
  return {
    release,
    /** area: the shared screen, in real pixels. Anything that doesn't make sense does nothing. */
    steps(e, area) {
      if (!e || typeof e !== 'object') return [];
      if (e.t === 'release') return release();
      if (e.t === 'key') {
        const scan = Object.hasOwn(SCAN, e.code) ? SCAN[e.code] : 0;
        if (!scan || (!e.down && !keys.has(scan))) return [];
        if (e.down) keys.add(scan); else keys.delete(scan);
        return [{ do: 'key', scan, down: Boolean(e.down) }];
      }
      const to = at(e, area);
      if (!to) return [];
      if (e.t === 'move') return [to];
      if (e.t === 'button' && [0, 1, 2].includes(e.button)) {
        if (!e.down && !buttons.has(e.button)) return [];
        if (e.down) buttons.add(e.button); else buttons.delete(e.button);
        return [to, { do: 'button', button: e.button, down: Boolean(e.down) }];
      }
      if (e.t === 'wheel') {
        const turn = (n) => (Number.isFinite(n) ? Math.round(Math.min(2000, Math.max(-2000, n))) : 0);
        return [to, { do: 'wheel', across: false, by: -turn(e.dy) }, { do: 'wheel', across: true, by: turn(e.dx) }].filter((s) => s.do !== 'wheel' || s.by);
      }
      return [];
    },
  };
}

const BUTTONS = [[0x02, 0x04], [0x20, 0x40], [0x08, 0x10]];
/** What Windows is given for each step. desk: all the screens together, in real pixels. */
function forWindows(steps, desk, swapped) {
  const mouse = (dwFlags, mouseData = 0, dx = 0, dy = 0) => ({ type: 0, u: { mi: { dx, dy, mouseData, dwFlags, time: 0, dwExtraInfo: 0 } } });
  return steps.map((s) => {
    if (s.do === 'key') return { type: 1, u: { ki: { wVk: 0, wScan: s.scan & 0xff, dwFlags: 0x08 | (s.scan & E0 ? 0x01 : 0) | (s.down ? 0 : 0x02), time: 0, dwExtraInfo: 0 } } };
    if (s.do === 'wheel') return mouse(s.across ? 0x1000 : 0x0800, s.by);
    // Windows swaps the buttons again for people who use the mouse left-handed.
    if (s.do === 'button') return mouse(BUTTONS[swapped ? [2, 1, 0][s.button] : s.button][s.down ? 0 : 1]);
    const scale = (n, from, size) => Math.round(((n - from) * 65535) / Math.max(1, size - 1));
    return mouse(0x0001 | 0x4000 | 0x8000, 0, scale(s.x, desk.x, desk.width), scale(s.y, desk.y, desk.height));
  });
}
function types(koffi) {
  const MOUSE = koffi.struct({ dx: 'int32', dy: 'int32', mouseData: 'int32', dwFlags: 'uint32', time: 'uint32', dwExtraInfo: 'uintptr_t' });
  const KEY = koffi.struct({ wVk: 'uint16', wScan: 'uint16', dwFlags: 'uint32', time: 'uint32', dwExtraInfo: 'uintptr_t' });
  return koffi.struct({ type: 'uint32', u: koffi.union({ mi: MOUSE, ki: KEY }) });
}
let ready;
/** Returns what carries out steps on this computer, or null where that isn't possible. */
function hands() {
  // For tests: writes the steps down instead of doing them.
  const list = process.env.FRIENDMEET_HANDS;
  if (list) return (steps) => fs.appendFileSync(list, steps.map((s) => `${JSON.stringify(s)}\n`).join(''));
  if (process.platform !== 'win32') return null;
  if (ready) return ready;
  const koffi = require(path.join(__dirname, 'koffi.node'));
  const INPUT = types(koffi);
  const user32 = koffi.load('user32.dll');
  const send = user32.func('__stdcall', 'SendInput', 'uint32', ['uint32', koffi.pointer(INPUT), 'int']);
  const metric = user32.func('__stdcall', 'GetSystemMetrics', 'int', ['int']);
  ready = (steps) => {
    if (!steps.length) return;
    const desk = { x: metric(76), y: metric(77), width: metric(78), height: metric(79) };
    const list = forWindows(steps, desk, metric(23) !== 0);
    send(list.length, list, koffi.sizeof(INPUT));
  };
  return ready;
}
module.exports = { driver, forWindows, hands, types };
