// Letting a friend control this screen. Everything they can do goes through here, and only after a yes in a window the web page can't touch.
const { BrowserWindow, globalShortcut, ipcMain, powerMonitor, screen } = require('electron');
const path = require('node:path');
const { driver, hands } = require('./control.cjs');
const { DRIVER, pad, socket } = require('./pad.cjs');

const KEYS = 'Control+Alt+Q';
/** log: writes to the log. stopped: control ended from this side. */
function remote({ log, stopped, changed, dataDir, padSaid, open }) {
  /** What is being shared: a screen's id, '' when Windows doesn't say which, 'window', or null for nothing. */
  let shared = null;
  let panel = null;
  let answer = null;
  let on = null;
  const closePanel = () => { const p = panel; panel = null; if (p && !p.isDestroyed()) p.destroy(); };
  const display = () => {
    const all = screen.getAllDisplays();
    return all.find((d) => String(d.id) === shared) ?? (shared === '' && all.length === 1 ? all[0] : null);
  };
  function stop(tell = false) {
    answer?.('no');
    if (on) {
      try { if (on.act) on.act(on.drive.release()); } catch (err) { log(err); }
      on.pad?.unplug();
      on = null;
      globalShortcut.unregister(KEYS);
      if (tell) stopped();
    }
    closePanel();
  }
  const place = (width, height) => { const { x, y, width: w } = screen.getPrimaryDisplay().workArea; return { x: Math.round(x + (w - width) / 2), y: y + 12, width, height }; };
  /** pad: they have a controller, so they can also be given only that. Resolves to 'yes', 'pad' for only the controller, or why not. */
  async function ask(name, { pad: hasPad = false } = {}) {
    if (shared === null) return 'window';
    if (on || answer) return 'busy';
    let act = null;
    let plug = null;
    try { act = hands(); } catch (err) { log(err); }
    try { plug = socket(dataDir); } catch (err) { log(err); }
    // The mouse needs a whole screen to point at. A controller doesn't.
    const whole = Boolean(act && display());
    if (!whole && !(hasPad && plug)) return shared === 'window' ? 'window' : 'unsupported';
    const mine = new BrowserWindow({
      ...place(440, hasPad && plug ? 250 : 190), frame: false, resizable: false, minimizable: false, maximizable: false, fullscreenable: false, skipTaskbar: true, show: false, backgroundColor: '#15353f', title: 'FRIENDMEET control',
      webPreferences: { preload: path.join(__dirname, 'panel-preload.cjs'), sandbox: true, contextIsolation: true, nodeIntegration: false, backgroundThrottling: false },
    });
    panel = mine;
    mine.setAlwaysOnTop(true, 'screen-saver');
    mine.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
    mine.webContents.on('will-navigate', (e) => e.preventDefault());
    // No panel means no way to see or stop it, so control goes too.
    mine.on('closed', () => { if (panel === mine) { panel = null; stop(true); } });
    mine.webContents.on('render-process-gone', () => { if (panel === mine) stop(true); });
    const said = new Promise((done) => { answer = done; });
    const late = setTimeout(() => answer?.('no'), 45_000);
    void mine.loadFile(path.join(__dirname, 'panel.html'), { query: { name: String(name).slice(0, 50), ...(whole && { whole: '1' }), ...(hasPad && plug && { pad: '1' }) } }).then(() => { if (panel === mine) mine.showInactive(); }, log);
    const reply = await said;
    answer = null;
    clearTimeout(late);
    if (!(reply === 'yes' && whole) && !(reply === 'pad' && hasPad && plug) || panel !== mine) { closePanel(); return 'no'; }
    on = { act: reply === 'yes' ? act : null, drive: driver(), pad: plug && pad({ plug, log, said: (s) => { if (panel === mine) { mine.setBounds(place(480, s === 'driver' ? 116 : 56)); mine.webContents.send('pad', s); } padSaid(s); } }) };
    const shortcut = globalShortcut.register(KEYS, () => stop(true));
    mine.setBounds(place(480, 56));
    mine.webContents.send('on', shortcut, reply);
    return reply;
  }
  function input(e) {
    if (!on) return;
    if (e?.t === 'pad') return on.pad?.update(e);
    if (!on.act) return;
    const d = display();
    if (!d) return stop(true);
    try { on.act(on.drive.steps(e, process.platform === 'win32' ? screen.dipToScreenRect(null, d.bounds) : d.bounds)); } catch (err) { log(err); stop(true); }
  }
  ipcMain.on('panel', (e, what) => {
    if (!panel || e.sender !== panel.webContents) return;
    if (what === 'stop') stop(true); else if (what === 'driver') open(DRIVER); else answer?.(what === 'yes' || what === 'pad' ? what : 'no');
  });
  powerMonitor.on('lock-screen', () => stop(true));
  return { ask, input, stop, display, sharing: (source) => { stop(true); changed(); shared = source?.id.startsWith('screen:') ? String(source.display_id ?? '') : source ? 'window' : null; } };
}
module.exports = { remote };
