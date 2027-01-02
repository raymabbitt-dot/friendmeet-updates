// The FRIENDMEET desktop app: a window, plus the server when this computer is the one everyone connects to.
const { app, BrowserWindow, desktopCapturer, dialog, ipcMain, Menu, nativeImage, Notification, protocol, screen, session, shell, systemPreferences, Tray, utilityProcess } = require('electron');
const { execFile, spawn } = require('node:child_process');
const { randomBytes } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { inviteAddress, googleCode, placeWindow, shareProblem } = require('./lib.cjs');
const { remote } = require('./remote.cjs');
const { ink } = require('./ink.cjs');
const updater = require('./updater.cjs');
const wallpapers = require('./wallpapers.cjs');

const MAC = process.platform === 'darwin';
const PORT = Number(process.env.FRIENDMEET_PORT ?? 4310);
const LOCAL = `http://localhost:${PORT}`;
// The same folder the earlier versions used, so accounts and messages carry over.
const { dataDir, updates, stateFile, shell: installed } = global.friendmeet;
const version = require('./package.json').version;
const configFile = path.join(dataDir, 'app.json');
const logFile = path.join(dataDir, 'log.txt');
/** backups: the folder picked for backups, or null for the usual one. address: a friend's FRIENDMEET, or null for this computer. share: the public address of this one, or null. */
let config = { address: null, share: null, backups: null };
try { config = { ...config, ...JSON.parse(fs.readFileSync(configFile, 'utf8')) }; } catch { /* first run */ }
// Written beside the old one first, so losing power halfway can't empty it.
const save = (patch) => { config = { ...config, ...patch }; fs.writeFileSync(`${configFile}.new`, JSON.stringify(config)); fs.renameSync(`${configFile}.new`, configFile); };
const log = (text) => { try { if (fs.existsSync(logFile) && fs.statSync(logFile).size > 1e6) fs.rmSync(logFile); fs.appendFileSync(logFile, `${new Date().toISOString()} ${String(text).trimEnd()}\n`); } catch { /* never stop for a log */ } };

// The server reads its files directly, so it lives beside the packed app rather than in it.
const serverDir = path.join(__dirname, 'server').replace(/app\.asar(?=[\\/])/, 'app.asar.unpacked');

let win = null;
let settings = null;
let tray = null;
let quitting = false;
const home = () => config.address ?? LOCAL;

// ---- Server ----
/** Lets this app, and nothing else, ask its own server for the signed-in person's account. */
const appKey = randomBytes(32).toString('hex');
let server = null;
let recentStops = [];
/** Used for one start only: a backup to go back to, and who to tell how it went. */
let goingBack = null;
const backupDir = () => config.backups ?? path.join(dataDir, 'backups');
let toldAboutBackup = false;
function hearServer(text) {
  const went = /RESTORE (DONE|FAILED)/.exec(text)?.[1];
  if (went && goingBack) { goingBack.done(went === 'DONE'); goingBack = null; }
  if (/BACKUP FAILED/.test(text) && !toldAboutBackup && !settings) {
    toldAboutBackup = true;
    const note = new Notification({ title: "FRIENDMEET couldn't make a backup", body: 'Choose this to open settings and pick another folder.' });
    note.on('click', openSettings);
    note.show();
  }
}
function startServer() {
  if (server || config.address) return;
  const child = utilityProcess.fork(path.join(serverDir, 'server.mjs'), [], {
    stdio: 'pipe', serviceName: 'FRIENDMEET server',
    env: { ...process.env, PORT: String(PORT), APP_KEY: appKey, DATA_DIR: dataDir, PUBLIC_DIR: path.join(serverDir, 'public'), NODE_NO_WARNINGS: '1', BACKUP_DIR: backupDir(), RESTORE_FROM: goingBack?.from ?? '', OPEN_BROWSER: '', ...(config.share ? { SHARE_URL: config.share } : {}) },
  });
  server = child;
  let said = '';
  for (const out of [child.stdout, child.stderr]) out.on('data', (d) => { said = (said + d).slice(-2000); log(d); hearServer(String(d)); });
  child.on('exit', (code) => {
    if (server === child) server = null;
    if (goingBack) { goingBack.done(false); goingBack = null; }
    if (quitting || child.expected) return;
    log(`Server stopped with code ${code}`);
    if (said.includes('already running')) return portTaken();
    recentStops = [...recentStops.filter((t) => t > Date.now() - 60_000), Date.now()];
    // It comes straight back, and open windows reconnect by themselves.
    if (recentStops.length < 6) setTimeout(startServer, 500);
    else dialog.showErrorBox('FRIENDMEET keeps stopping', `Something is wrong. The details are in ${logFile}`);
  });
}
function stopServer() {
  const child = server;
  if (!child) return Promise.resolve();
  child.expected = true;
  return new Promise((done) => { child.once('exit', done); child.kill(); });
}
async function portTaken() {
  const { response } = await dialog.showMessageBox({
    type: 'warning', buttons: ['Try again', 'Quit'], title: 'FRIENDMEET', message: 'An older FRIENDMEET is still open',
    detail: 'Close the black FRIENDMEET window, then choose Try again.',
  });
  if (response === 0) startServer(); else app.quit();
}

// ---- Window ----
const icon = path.join(__dirname, 'icon.png');
const openOutside = (url) => { if (/^https?:\/\//.test(url)) void shell.openExternal(url); };
const isHome = (url) => { try { return new URL(url).origin === new URL(home()).origin; } catch { return false; } };
const waiting = () => win?.loadFile(path.join(__dirname, 'waiting.html'), { query: { mine: config.address ? '' : '1' } });

async function load(where = '/') {
  if (!win) return;
  const url = home() + where;
  // Waits for the server to answer before showing it.
  for (let i = 0; win && !win.isDestroyed(); i++) {
    if (home() + where !== url) return;
    try { await fetch(`${home()}/api/sign-in-options`, { signal: AbortSignal.timeout(5000) }).then((r) => { if (!r.ok) throw new Error(String(r.status)); }); break; } catch { /* not yet */ }
    // While a friend's computer is off, reaching this page is as far as the app can get.
    if (i === 4) void waiting()?.then(() => { if (config.address) startedWell(); }, log);
    await new Promise((r) => setTimeout(r, i < 20 ? 300 : 3000));
  }
  if (win && !win.isDestroyed()) win.loadURL(url).then(startedWell, (e) => log(e));
}
function show() {
  if (win) { if (win.isMinimized()) win.restore(); win.show(); win.focus(); return; }
  win = new BrowserWindow({
    ...placeWindow(config.window, screen.getAllDisplays().map((d) => d.workArea)), minWidth: 400, minHeight: 500, backgroundColor: '#1b414c', icon, title: 'FRIENDMEET', autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.cjs'), sandbox: true, contextIsolation: true, nodeIntegration: false, backgroundThrottling: false },
  });
  if (config.window?.full) win.maximize();
  let moved;
  const remember = () => { clearTimeout(moved); moved = setTimeout(() => { if (win && !win.isDestroyed() && !win.isMinimized() && win.isVisible()) try { save({ window: { ...win.getNormalBounds(), full: win.isMaximized() } }); } catch (e) { log(e); } }, 800); };
  for (const e of ['resize', 'move', 'maximize', 'unmaximize']) win.on(e, remember);
  // The page can't tell by itself, because calls need it to keep running at full speed.
  const away = () => { if (win && !win.isDestroyed()) win.webContents.send('away', win.isMinimized() || !win.isVisible()); };
  for (const e of ['minimize', 'restore', 'hide', 'show']) win.on(e, away);
  win.webContents.on('did-finish-load', away);
  win.webContents.setWindowOpenHandler(({ url }) => { openOutside(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e) => { if (!isHome(e.url)) { e.preventDefault(); openOutside(e.url); } });
  // A new page knows nothing about what the last one was allowed.
  win.webContents.on('did-start-navigation', (d) => { if (d.isMainFrame && !d.isSameDocument) control?.sharing(null); });
  win.webContents.on('render-process-gone', (_e, d) => { control?.sharing(null); log(`Window stopped: ${d.reason}`); if (!quitting && d.reason !== 'clean-exit') void load(); });
  win.on('close', (e) => {
    // Friends are relying on this computer, so closing the window only hides it.
    if (quitting || !config.share || config.address) return;
    e.preventDefault();
    win.hide();
    if (!config.toldAboutTray) { save({ toldAboutTray: true }); tray?.displayBalloon?.({ title: 'FRIENDMEET is still running', content: 'Friends can stay connected. To stop it, right-click this icon and choose Quit.' }); }
  });
  win.on('closed', () => { win = null; control?.sharing(null); if (!quitting) app.quit(); });
  void load();
}
function showTray() {
  if (tray) return;
  // The menu bar on a Mac is only so tall, and doesn't shrink a picture by itself.
  tray = new Tray(MAC ? nativeImage.createFromPath(icon).resize({ width: 18, height: 18 }) : icon);
  tray.setToolTip('FRIENDMEET');
  tray.setContextMenu(Menu.buildFromTemplate([{ label: 'Open FRIENDMEET', click: show }, { label: 'Settings', click: openSettings }, { type: 'separator' }, { label: 'Quit', click: () => app.quit() }]));
  // On a Mac a click already opens the menu.
  if (!MAC) tray.on('click', show);
}
function openSettings() {
  if (settings) return settings.focus();
  settings = new BrowserWindow({
    width: 560, height: 720, parent: win ?? undefined, backgroundColor: '#15353f', icon, title: 'FRIENDMEET settings', autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'settings-preload.cjs'), sandbox: true, contextIsolation: true, nodeIntegration: false },
  });
  settings.webContents.setWindowOpenHandler(({ url }) => { openOutside(url); return { action: 'deny' }; });
  settings.webContents.on('will-navigate', (e) => e.preventDefault());
  settings.on('closed', () => { settings = null; });
  void settings.loadFile(path.join(__dirname, 'settings.html'));
}

// ---- Letting friends connect ----
const TAILSCALE = [process.env.FRIENDMEET_TAILSCALE, 'C:\\Program Files\\Tailscale\\tailscale.exe', 'C:\\Program Files (x86)\\Tailscale\\tailscale.exe'].find((p) => p && fs.existsSync(p));
// On a Mac only the version without a window can make a public address, and Homebrew puts that in one of these.
const MAC_TAILSCALE = ['/opt/homebrew/bin/tailscale', '/usr/local/bin/tailscale'];
const findTailscale = () => TAILSCALE ?? (MAC ? MAC_TAILSCALE.find((p) => fs.existsSync(p)) : undefined) ?? [process.env.ProgramFiles].map((d) => d && path.join(d, 'Tailscale', 'tailscale.exe')).find((p) => p && fs.existsSync(p));
const run = (exe, args) => new Promise((done) => execFile(exe, args, { windowsHide: true, timeout: 15_000 }, (err, stdout, stderr) => done({ ok: !err, out: `${stdout}${stderr}` , stdout })));
async function turnOnSharing() {
  const exe = findTailscale();
  if (!exe) return { problem: 'missing' };
  const status = await run(exe, ['status', '--json']);
  let info = {};
  try { info = JSON.parse(status.stdout); } catch { /* handled below */ }
  if (info.BackendState !== 'Running') return { problem: 'signed-out' };
  const result = await new Promise((done) => {
    const child = spawn(exe, ['funnel', '--bg', '--yes', String(PORT)], { windowsHide: true });
    let out = '';
    let opened = false;
    const timer = setTimeout(() => child.kill(), 5 * 60_000);
    const hear = (d) => {
      out += d;
      // The first time, Tailscale asks for a yes on its website and waits for it.
      const link = /https:\/\/login\.tailscale\.com\/\S+/.exec(out)?.[0];
      if (link && !opened) { opened = true; void shell.openExternal(link); settings?.webContents.send('waiting-for-tailscale'); }
    };
    child.stdout.on('data', hear);
    child.stderr.on('data', hear);
    child.on('error', (e) => { out += e; });
    child.on('close', (code) => { clearTimeout(timer); done({ code, out }); });
  });
  log(`tailscale funnel: ${result.code} ${result.out}`);
  const problem = shareProblem(result);
  if (problem) return { problem, details: result.out.trim().slice(-400) };
  const name = JSON.parse((await run(exe, ['status', '--json'])).stdout).Self.DNSName.replace(/\.$/, '');
  return { share: `https://${name}` };
}
async function setShare(share) {
  save({ share });
  await stopServer();
  startServer();
  if (share) showTray();
}

// ---- Updates ----
const where = { current: version, shell: installed, updates, stateFile };
/** A version waiting for a restart, 'installer', or null. */
let waitingUpdate = null;
function startedWell() {
  try {
    const state = JSON.parse(fs.readFileSync(stateFile, 'utf8'));
    if (state.version === version && state.tries) fs.writeFileSync(stateFile, JSON.stringify({ version, tries: 0 }));
  } catch { /* running the installed version */ }
}
let checking = null;
/** Resolves to whether the check worked. Two at once share one check. */
const checkForUpdate = () => (checking ??= lookForUpdate().finally(() => { checking = null; }));
let lastLook = 0;
async function lookForUpdate() {
  lastLook = Date.now();
  let worked = true;
  if (waitingUpdate && waitingUpdate !== 'installer') where.current = waitingUpdate;
  try { waitingUpdate = (await updater.check(where)) ?? waitingUpdate; } catch (err) { worked = false; log(`Update check: ${err.message}`); }
  if (waitingUpdate) { log(`Update ready: ${waitingUpdate}`); win?.webContents.send('update', waitingUpdate); }
  return worked;
}
/** Tells the window first, so it can go back to the call it was in. */
const restart = async () => {
  try { await Promise.race([win?.webContents.executeJavaScript("dispatchEvent(new Event('fm:restarting'))"), new Promise((r) => setTimeout(r, 1000))]); } catch { /* the window may be gone */ }
  app.relaunch({ args: process.argv.slice(1).filter((a) => !a.startsWith('friendmeet:')) });
  app.quit();
};
ipcMain.on('update-state', (e) => { if (fromApp(e) && waitingUpdate) e.sender.send('update', waitingUpdate); });
ipcMain.on('restart-to-update', (e) => { if (fromApp(e)) void restart(); });

// ---- Settings page ----
const BACKUP = /^friendmeet-(\d{4})-(\d{2})-(\d{2})-(\d{2})(\d{2})(\d{2})\.db$/;
/** Newest first, with the time each was made. */
function listBackups() {
  let names = [];
  try { names = fs.readdirSync(backupDir()); } catch { /* none yet, or its drive isn't connected */ }
  return names.filter((n) => BACKUP.test(n)).sort().reverse().map((name) => { const [, y, m, d, h, min, s] = BACKUP.exec(name).map(Number); return { name, at: new Date(y, m - 1, d, h, min, s).getTime() }; });
}
async function backUpNow() {
  const r = await fetch(`${LOCAL}/api/host/backup`, { method: 'POST', headers: { 'x-friendmeet-app': appKey } });
  const { problem } = await r.json();
  if (!r.ok) throw new Error(`Backup: ${r.status}`);
  return problem;
}
const fromSettings = (e) => settings && e.sender === settings.webContents;
const view = () => ({ address: config.address, share: config.share, google: fs.existsSync(path.join(dataDir, 'google.json')), backups: { folder: backupDir(), chosen: Boolean(config.backups), list: listBackups() }, redirect: `${config.share ?? LOCAL}/api/google/callback`, version });
const handle = (name, fn) => ipcMain.handle(name, async (e, value) => {
  if (!fromSettings(e)) throw new Error('Not allowed');
  try { return { ...(await fn(value)), view: view() }; } catch (err) { log(err.stack); return { error: 'Something went wrong. Try again.', view: view() }; }
});
handle('view', () => ({}));
handle('check-updates', async () => ((await checkForUpdate()) ? { update: waitingUpdate } : { error: "Couldn't check for updates. Make sure you're online, then try again." }));
handle('restart', () => { void restart(); return {}; });
handle('share-on', async () => { const r = await turnOnSharing(); if (r.share) await setShare(r.share); return r; });
handle('share-off', async () => { const exe = findTailscale(); if (exe) await run(exe, ['funnel', '--https=443', 'off']); await setShare(null); return {}; });
/** Joins with the account from this computer, so nobody has to sign up twice. Returns the page to open there. */
async function bringAccount(to) {
  const call = async (url, body, headers = {}) => {
    const r = await session.defaultSession.fetch(url, { method: body ? 'POST' : 'GET', credentials: 'include', headers, body: body && JSON.stringify(body), signal: AbortSignal.timeout(10_000) });
    return { status: r.status, data: await r.json().catch(() => ({})) };
  };
  const code = to.path.split('/')[2];
  try {
    if (!code) return to.path;
    // Been there before and still signed in.
    if ((await call(`${to.origin}/api/bootstrap`)).status === 200) {
      const joined = await call(`${to.origin}/api/invites/${code}/join`, {});
      return joined.status === 200 ? `/servers/${joined.data.id}` : to.path;
    }
    if (config.address) return to.path;
    const mine = await call(`${LOCAL}/api/account/export`, {}, { 'x-friendmeet-app': appKey });
    if (mine.status !== 200 || !mine.data.passwordHash) return to.path;
    let made = await call(`${to.origin}/api/account/import`, { ...mine.data, invite: code });
    // An older FRIENDMEET has no room for profile pictures.
    if (made.status === 413) made = await call(`${to.origin}/api/account/import`, { ...mine.data, profile: undefined, invite: code });
    if (made.status === 200) return `/servers/${made.data.serverId}`;
    log(`Couldn't bring the account along: ${made.status} ${made.data.error ?? ''}`);
    return made.status === 409 ? `${to.path}?problem=name-taken` : to.path;
  } catch (err) { log(err); return to.path; }
}
async function joinFriend(text) {
  const to = inviteAddress(text);
  if (!to) return { error: "That isn't a FRIENDMEET invite link. It should start with https://" };
  const ok = await fetch(`${to.origin}/api/sign-in-options`, { signal: AbortSignal.timeout(10_000) }).then(async (r) => r.ok && typeof (await r.json()).google === 'boolean').catch(() => false);
  if (!ok) return { error: "Can't reach that FRIENDMEET. Your friend's computer may be off. Check the link and try again." };
  const where = await bringAccount(to);
  save({ address: to.origin });
  await stopServer();
  void load(where);
  return {};
}
handle('join', async (text) => {
  const r = await joinFriend(text);
  if (!r.error) setTimeout(() => settings?.close(), 300);
  return r;
});
handle('use-mine', async () => { save({ address: null }); startServer(); void load(); return {}; });
handle('back-up', async () => { const problem = await backUpNow(); return problem ? { error: problem } : {}; });
handle('backup-folder', async () => {
  const { filePaths: [picked] } = await dialog.showOpenDialog(settings, { title: 'Where should backups go?', buttonLabel: 'Use this folder', properties: ['openDirectory', 'createDirectory'] });
  if (!picked) return {};
  // In a folder of their own, so they never mix with anything else. Picking that folder again works too.
  const folder = path.basename(picked) === 'FRIENDMEET backups' ? picked : path.join(picked, 'FRIENDMEET backups');
  try { fs.mkdirSync(folder, { recursive: true }); fs.accessSync(folder, fs.constants.W_OK); } catch { return { error: "FRIENDMEET can't save to that folder. Pick another." }; }
  save({ backups: folder });
  toldAboutBackup = false;
  await stopServer();
  startServer();
  return { changed: true };
});
handle('go-back', async (name) => {
  const pick = listBackups().find((b) => b.name === name);
  if (!pick) return { error: 'That backup is gone. Pick another.' };
  const { response } = await dialog.showMessageBox(settings, {
    type: 'warning', buttons: ['Go back', 'Cancel'], defaultId: 1, cancelId: 1, title: 'FRIENDMEET', message: `Go back to ${new Date(pick.at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}?`,
    detail: 'Everything since then disappears for everyone who uses this FRIENDMEET: messages, files, accounts and servers. People may need to sign in again. How things are now is backed up first.',
  });
  if (response !== 0) return {};
  const problem = await backUpNow();
  if (problem) return { error: `Nothing was changed, because how things are now couldn't be backed up. ${problem}` };
  if (!listBackups().some((b) => b.name === name)) return { error: 'That backup was just cleared out to make room. Pick another.' };
  await stopServer();
  const worked = await new Promise((done) => { goingBack = { from: path.join(backupDir(), name), done }; startServer(); });
  void load();
  return worked ? { wentBack: true } : { error: "That backup couldn't be used, so nothing was changed. Try another one." };
});
handle('google', async ({ id, secret }) => {
  if (!/\.apps\.googleusercontent\.com$/.test(id.trim()) || !secret.trim()) return { error: 'The Client ID ends in .apps.googleusercontent.com. Check both and try again.' };
  fs.writeFileSync(path.join(dataDir, 'google.json'), JSON.stringify({ web: { client_id: id.trim(), client_secret: secret.trim() } }), { mode: 0o600 });
  await stopServer();
  startServer();
  void load();
  return {};
});
const fromApp = (e) => win && e.sender === win.webContents && e.senderFrame === win.webContents.mainFrame && (isHome(e.senderFrame.url) || e.senderFrame.url.startsWith('file:'));
// Someone at the computer everything is kept on can always get back into the account that runs it. A friend's page can't ask for this.
const fromOwn = (e) => fromApp(e) && !config.address && new URL(e.senderFrame.url).origin === LOCAL;
const asHost = async (where, body) => {
  const r = await fetch(`${LOCAL}/api/host/${where}`, { method: body ? 'POST' : 'GET', headers: { 'x-friendmeet-app': appKey, 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
  const data = await r.json().catch(() => ({}));
  return r.ok ? data : { error: data.error ?? 'Something went wrong. Try again.' };
};
ipcMain.handle('host-account', async (e) => { if (!fromOwn(e)) return null; const who = await asHost('who').catch(() => null); return who?.username ? who : null; });
ipcMain.handle('reset-host', async (e, password) => {
  if (!fromOwn(e)) return { error: 'Not allowed' };
  const who = await asHost('who').catch(() => null);
  if (!who?.username) return { error: 'There is no account here yet.' };
  const { response } = await dialog.showMessageBox(win, { type: 'question', buttons: ['Set new password', 'Cancel'], defaultId: 1, cancelId: 1, noLink: true, message: `Set a new password for ${who.displayName}?`, detail: 'This is the account that runs FRIENDMEET on this computer. It will be signed out everywhere else.' });
  return response === 0 ? asHost('reset', { password }).catch(() => ({ error: 'Something went wrong. Try again.' })) : { cancelled: true };
});
ipcMain.on('show', (e) => { if (fromApp(e)) show(); });
ipcMain.on('open-settings', (e) => { if (fromApp(e)) openSettings(); });
let chosen = null;
/** Set up once the app has started. */
let control = null;
let marks = null;
ipcMain.handle('allow-control', (e, name, has) => (fromApp(e) && control ? control.ask(name, { pad: has?.pad === true }) : 'no'));
ipcMain.on('stop-control', (e) => { if (fromApp(e)) control?.stop(); });
ipcMain.on('ink', (e, mark) => { if (fromApp(e)) marks?.show(mark); });
ipcMain.on('control', (e, what) => { if (fromApp(e)) control?.input(what); });
ipcMain.handle('sources', async (e) => {
  if (!fromApp(e)) return [];
  let list;
  // A Mac asks the person the first time, and gives nothing until they've allowed it.
  try { list = await desktopCapturer.getSources({ types: ['screen', 'window'], thumbnailSize: { width: 320, height: 180 } }); } catch (err) { if (!MAC) throw err; log(err); list = []; }
  if (MAC && systemPreferences.getMediaAccessStatus('screen') !== 'granted') return [];
  return list.filter((s) => !s.thumbnail.isEmpty() && s.name !== wallpapers.WINDOW).map((s) => ({ id: s.id, name: s.name, screen: s.id.startsWith('screen:'), picture: s.thumbnail.toDataURL() }));
});
ipcMain.on('screen-settings', (e) => { if (fromApp(e) && MAC) void shell.openExternal('x-apple.systempreferences:com.apple.preference.security?Privacy_ScreenCapture'); });
ipcMain.handle('choose-source', (e, id, sound) => { if (fromApp(e)) chosen = { id, sound }; });
ipcMain.handle('wallpapers', (e) => (fromApp(e) ? wallpapers.list() : null));
ipcMain.handle('current-wallpaper', (e) => (fromApp(e) ? wallpapers.current() : null));
ipcMain.handle('stop-wallpaper', (e) => { if (fromApp(e)) return wallpapers.stop(); });
ipcMain.handle('play-wallpaper', async (e, id) => {
  if (!fromApp(e)) return false;
  // One pixel inside the far corner of the rightmost screen, so it never covers anything but still counts as on screen.
  const { bounds } = screen.getAllDisplays().reduce((a, b) => (b.bounds.x + b.bounds.width > a.bounds.x + a.bounds.width ? b : a));
  const corner = { x: bounds.x + bounds.width - 1, y: bounds.y + bounds.height - 1 };
  const at = process.platform === 'win32' ? screen.dipToScreenPoint(corner) : corner;
  if (!(await wallpapers.play(id, at.x, at.y))) return false;
  // Its window takes a moment to open.
  for (let i = 0; i < 20; i++) {
    const source = (await desktopCapturer.getSources({ types: ['window'], thumbnailSize: { width: 0, height: 0 } })).find((s) => s.name === wallpapers.WINDOW);
    if (source) { chosen = { id: source.id, sound: false, wallpaper: true }; return true; }
    await new Promise((r) => setTimeout(r, 300));
  }
  log('Wallpaper Engine did not open a window');
  void wallpapers.stop();
  return false;
});
// The computer's sound without FRIENDMEET's, so nobody in the call is heard on the stream. Asking for it by name matters:
// left to itself, the browser engine quietly includes everything on Windows 10, where this does work from version 2004.
// Macs can do it from macOS 14.2, which calls itself Darwin 23.2.
const [major, minor, build] = require('node:os').release().split('.').map(Number);
const OWN_SOUND_LEFT_OUT = (process.platform === 'win32' ? build >= 19041 : MAC && (major > 23 || (major === 23 && minor >= 2))) ? 'loopbackWithoutChrome' : null;
// Only shares what was just picked in FRIENDMEET's own list.
async function pickForSharing(request, done) {
  const pick = chosen;
  chosen = null;
  if (!pick || !isHome(request.securityOrigin)) return done({});
  // The list is sometimes empty the first time.
  let source;
  for (let i = 0; i < 3 && !source; i++) source = (await desktopCapturer.getSources({ types: ['screen', 'window'], thumbnailSize: { width: 0, height: 0 } })).find((s) => s.id === pick.id);
  if (!source) return done({});
  if (!pick.wallpaper) control?.sharing(source);
  done({ video: source, ...(pick.sound && request.audioRequested && OWN_SOUND_LEFT_OUT ? { audio: OWN_SOUND_LEFT_OUT } : {}) });
}
ipcMain.handle('join-from-app', async (e, link) => {
  if (!fromApp(e)) return 'Not allowed';
  const to = inviteAddress(link);
  if (to && to.origin !== new URL(home()).origin) {
    const { response } = await dialog.showMessageBox(win, {
      type: 'question', buttons: ['Connect', 'Cancel'], defaultId: 0, cancelId: 1, title: 'FRIENDMEET', message: "Connect to your friend's FRIENDMEET?",
      detail: `This app will use ${to.origin}, and your account comes with you: same username and same password. Servers and messages made on this computer stay on it. You can switch back in Settings.`,
    });
    if (response !== 0) return null;
  }
  return (await joinFriend(link)).error ?? null;
});
ipcMain.on('open-google', (e, where) => { if (fromApp(e) && typeof where === 'string' && where.startsWith('/api/google/start?')) void shell.openExternal(home() + where); });

// ---- Starting up ----
protocol.registerSchemesAsPrivileged([{ scheme: 'fm-wallpaper', privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true } }]);
function handleLink(argv) {
  const code = googleCode(argv);
  if (code) win?.webContents.send('google', code);
}
{
  if (app.isPackaged) app.setAsDefaultProtocolClient('friendmeet');
  app.setAppUserModelId('app.friendmeet');
  // A Mac hands over links this way, and asks for the window again when its icon in the Dock is clicked.
  app.on('open-url', (e, url) => { e.preventDefault(); if (win) { show(); handleLink([url]); } });
  app.on('activate', () => { if (app.isReady() && !quitting) show(); });
  app.on('second-instance', (_e, argv) => { show(); handleLink(argv); });
  let saved = false;
  app.on('before-quit', (e) => {
    quitting = true;
    if (saved) return;
    // Windows can drop a recent sign-in that isn't on disk yet, so write it before closing.
    e.preventDefault();
    saved = true;
    void Promise.race([session.defaultSession.cookies.flushStore(), new Promise((r) => setTimeout(r, 2000))]).catch(log).finally(() => app.quit());
  });
  app.on('window-all-closed', () => app.quit());
  app.on('quit', () => { control?.stop(); server?.kill(); void wallpapers.stop(); });
  void app.whenReady().then(() => {
    Menu.setApplicationMenu(Menu.buildFromTemplate([
      { label: 'FRIENDMEET', submenu: [...(MAC ? [{ role: 'about' }, { type: 'separator' }] : []), { label: 'Settings', accelerator: 'CmdOrCtrl+,', click: openSettings }, ...(MAC ? [{ type: 'separator' }, { role: 'hide' }, { role: 'hideOthers' }, { role: 'unhide' }, { type: 'separator' }] : []), { role: 'quit' }] },
      { role: 'editMenu' },
      { label: 'View', submenu: [{ role: 'reload' }, { role: 'resetZoom' }, { role: 'zoomIn' }, { role: 'zoomOut' }, { role: 'togglefullscreen' }] },
      ...(MAC ? [{ role: 'windowMenu' }] : []),
    ]));
    // Saves a sign-in as soon as it happens, in case the app or Windows stops suddenly.
    session.defaultSession.cookies.on('changed', (_e, cookie) => { if (cookie.name === 'fm_session') session.defaultSession.cookies.flushStore().catch(log); });
    const allowed = new Set(['notifications', 'media', 'speaker-selection', 'clipboard-sanitized-write', 'fullscreen', 'display-capture']);
    session.defaultSession.setPermissionRequestHandler((wc, permission, done, d) => {
      const ok = allowed.has(permission) && isHome(d.requestingUrl ?? wc.getURL());
      if (!ok || !MAC || permission !== 'media') return done(ok);
      // A Mac has its own question about the microphone and camera, asked once.
      void Promise.all((d.mediaTypes ?? []).map((t) => systemPreferences.askForMediaAccess(t === 'video' ? 'camera' : 'microphone'))).then((all) => done(all.every(Boolean)), (err) => { log(err); done(true); });
    });
    session.defaultSession.setDisplayMediaRequestHandler((request, done) => { pickForSharing(request, done).catch((e) => { log(e); done({}); }); });
    session.defaultSession.setPermissionCheckHandler((_wc, permission, origin) => allowed.has(permission) && isHome(origin));
    session.defaultSession.protocol.handle('fm-wallpaper', (request) => wallpapers.serve(request).catch((e) => { log(e); return new Response('', { status: 500 }); }));
    marks = ink({ log, display: () => control.display() });
    control = remote({ log, dataDir, open: (url) => void shell.openExternal(url), padSaid: (s) => { if (win && !win.isDestroyed()) win.webContents.send('pad-said', s); }, changed: () => marks.close(), stopped: () => { if (win && !win.isDestroyed()) win.webContents.send('control-stopped'); } });
    updater.tidy(where);
    setTimeout(checkForUpdate, 5000);
    setInterval(checkForUpdate, 5 * 60_000);
    // Coming back to the app is a good moment to look too.
    app.on('browser-window-focus', () => { if (Date.now() - lastLook > 60_000) void checkForUpdate(); });
    startServer();
    if (config.share && !config.address) { showTray(); const exe = findTailscale(); if (exe) void run(exe, ['funnel', '--bg', '--yes', String(PORT)]).then((r) => { if (!r.ok) log(r.out); }); }
    show();
  });
}
