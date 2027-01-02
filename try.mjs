// Opens the packed app the way a person would, and checks what is different on a Mac.
import { _electron } from 'playwright-core';
import { extractAll } from '@electron/asar';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir, release } from 'node:os';
import { execSync } from 'node:child_process';
import { join } from 'node:path';
import assert from 'node:assert/strict';
const exe = '/Applications/FRIENDMEET.app/Contents/MacOS/FRIENDMEET';
const data = mkdtempSync(join(tmpdir(), 'fm-'));
const say = (...a) => console.log('·', ...a);
// Whatever goes wrong, say so, show the screen and stop, rather than wait for an app that won't close.
const look = (why) => { say(why); try { if (existsSync(join(data, 'log.txt'))) console.log(readFileSync(join(data, 'log.txt'), 'utf8').slice(-3000)); execSync('screencapture -x -t jpg /tmp/s.jpg && sips -Z 900 -s formatOptions 45 /tmp/s.jpg >/dev/null'); console.log('SCREEN ' + readFileSync('/tmp/s.jpg').toString('base64').replace(/.{4000}/g, '$&\nSCREEN ')); } catch (e) { say('no picture', e.message); } };
const stop = (e) => { look(`STOPPED ${e?.stack ?? e}`); process.exit(1); };
process.on('uncaughtException', stop); process.on('unhandledRejection', stop);
setTimeout(() => stop('took too long'), 240_000).unref();
say('Darwin', release(), process.arch);
const open = async () => { const app = await _electron.launch({ executablePath: exe, env: { ...process.env, FRIENDMEET_DATA: data }, timeout: 60_000 }); for (const s of [app.process().stdout, app.process().stderr]) s.on('data', (d) => say('APP', String(d).trim().slice(0, 600))); say('started'); const win = await app.firstWindow(); say('first window', win.url()); win.on('pageerror', (e) => say('PAGE ERROR', e.message)); return [app, win]; };
mkdirSync('shots');
let [app, win] = await open();
try {
  await win.getByRole('heading').first().waitFor({ timeout: 60_000 });
  await win.waitForURL(/localhost/, { timeout: 60_000 });
  await win.waitForTimeout(1500);
  await win.screenshot({ path: 'shots/1-first.png' });
  say('opened', win.url(), await app.evaluate(({ app }) => app.getVersion()));
  const menu = await app.evaluate(({ Menu }) => Menu.getApplicationMenu().items.map((m) => [m.label, m.submenu.items.map((i) => `${i.label} ${i.accelerator ?? ''}`.trim())]));
  say('menu', JSON.stringify(menu));
  const made = await win.evaluate(async () => { const r = await fetch('/api/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: 'mac', email: 'mac@example.com', displayName: 'Mac', password: 'a long password 1' }) }); return [r.status, await r.text()]; });
  say('register', made[0]); assert.ok(made[0] < 300, made[1]);
  await win.reload(); await win.waitForTimeout(3000); await win.screenshot({ path: 'shots/2-in.png' });
  const has = await win.evaluate(() => ({ platform: friendmeetApp.platform, walls: typeof friendmeetApp.wallpapers, screen: typeof friendmeetApp.screenSettings }));
  say(JSON.stringify(has)); assert.deepEqual(has, { platform: 'darwin', walls: 'undefined', screen: 'function' });
  // Copy and paste go through the menu on a Mac.
  await win.evaluate(() => { const i = document.createElement('textarea'); i.id = 'paste'; document.body.append(i); i.focus(); });
  await app.evaluate(({ clipboard, BrowserWindow }) => { clipboard.writeText('pasted'); BrowserWindow.getAllWindows()[0].webContents.paste(); });
  await win.waitForFunction(() => document.querySelector('#paste').value === 'pasted'); say('paste works');
  const sources = await Promise.race([win.evaluate(() => friendmeetApp.sources().then((l) => l.map((s) => s.name), (e) => `failed: ${e}`)), new Promise((r) => setTimeout(() => r('still waiting for an answer to the Mac\'s question'), 15_000))]);
  say('screens', JSON.stringify(sources), await app.evaluate(({ systemPreferences }) => ['screen', 'microphone', 'camera'].map((t) => systemPreferences.getMediaAccessStatus(t)).join()));
  if (Array.isArray(sources) && sources.length) {
    const got = await Promise.race([new Promise((r) => setTimeout(() => r('still waiting for an answer to the Mac\'s question'), 20_000)), win.evaluate(async () => { const [s] = await friendmeetApp.sources(); await friendmeetApp.chooseSource(s.id, true); try { const m = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true }); await new Promise((r) => setTimeout(r, 1500)); const out = m.getTracks().map((t) => `${t.kind} ${t.readyState} ${JSON.stringify(t.getSettings())}`); m.getTracks().forEach((t) => t.stop()); return out; } catch (e) { return `${e.name}: ${e.message}`; } })]);
    say('sharing', JSON.stringify(got));
  }
  const mic = await Promise.race([win.evaluate(() => navigator.mediaDevices.getUserMedia({ audio: true }).then((m) => m.getTracks().map((t) => t.label), (e) => e.name)), new Promise((r) => setTimeout(() => r('still waiting for an answer to the Mac\'s question'), 8000))]);
  say('microphone', JSON.stringify(mic));
  // A link from the browser after signing in with Google.
  // The page hands the code to the host, and starts over signed in, or the same as before for a made-up one like this.
  const again = win.waitForEvent('load', { timeout: 15_000 });
  const asked = win.waitForRequest((r) => r.method() === 'POST' && /google/.test(r.url()), { timeout: 15_000 });
  await app.evaluate(({ app }) => app.emit('open-url', { preventDefault() {} }, `friendmeet://google/${'a'.repeat(43)}`));
  say('link handed over to', new URL((await asked).url()).pathname); await again; await win.waitForTimeout(1500); say('links work');
  // Settings, which say different things on a Mac.
  const opened = app.waitForEvent('window'); await win.evaluate(() => friendmeetApp.openSettings()); const set = await opened;
  await set.getByRole('button', { name: 'Check for updates' }).click(); await set.waitForFunction(() => document.querySelector('#update-note').textContent.trim().length > 8, null, { timeout: 30_000 }); await set.waitForTimeout(3000);
  say('update check:', await set.locator('#update-note').textContent());
  await set.getByRole('button', { name: 'Turn on' }).click(); await set.waitForFunction(() => /Mac/.test(document.querySelector('#share-note').textContent), null, { timeout: 15_000 });
  await set.screenshot({ path: 'shots/3-settings.png' }); say('sharing note:', (await set.locator('#share-note').textContent()).slice(0, 90));
} catch (e) { stop(e); } finally { await win.screenshot({ path: 'shots/4-last.png' }).catch(() => {}); if (existsSync(join(data, 'log.txt'))) console.log(readFileSync(join(data, 'log.txt'), 'utf8').slice(-3000)); look('closing'); await app.evaluate(({ app }) => app.exit(0)).catch(() => {}); }
// An update in the updates folder is what runs next time.
const next = join(data, 'updates', '9.0.0');
extractAll('/Applications/FRIENDMEET.app/Contents/Resources/app.asar', next);
if (!existsSync(join(next, 'server', 'server.mjs'))) cpSync('/Applications/FRIENDMEET.app/Contents/Resources/app.asar.unpacked/server', join(next, 'server'), { recursive: true });
writeFileSync(join(next, 'package.json'), JSON.stringify({ name: 'friendmeet-app', version: '9.0.0' }));
writeFileSync(join(data, 'updates', 'state.json'), JSON.stringify({ version: '9.0.0', tries: 0 }));
[app, win] = await open();
await win.waitForURL(/localhost/, { timeout: 60_000 }); await win.getByText('Mac').first().waitFor({ timeout: 30_000 });
await new Promise((r) => setTimeout(r, 1500));
const state = JSON.parse(readFileSync(join(data, 'updates', 'state.json'), 'utf8')); say('after an update', JSON.stringify(state)); assert.equal(state.tries, 0);
const o2 = app.waitForEvent('window'); await win.evaluate(() => friendmeetApp.openSettings()); const s2 = await o2; await s2.waitForFunction(() => document.querySelector('#version').textContent); assert.equal(await s2.locator('#version').textContent(), '9.0.0');
await win.screenshot({ path: 'shots/5-updated.png' });
say('ALL GOOD'); process.exit(0);
