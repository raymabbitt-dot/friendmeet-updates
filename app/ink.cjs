// Shows friends' marks on the real screen of the person sharing it: a see-through window that clicks pass through.
const { BrowserWindow } = require('electron');
const os = require('node:os');
const path = require('node:path');

// Older Windows can't leave a window out of what is shared, and would show a black screen instead.
const able = process.platform !== 'win32' || Number(os.release().split('.')[2]) >= 19041;
/** display: the screen being shared, or null. */
function ink({ log, display }) {
  let win = null;
  let ready = null;
  let idle;
  const close = () => { clearTimeout(idle); const w = win; win = null; ready = null; if (w && !w.isDestroyed()) w.destroy(); };
  function show(m) {
    const d = able && display();
    if (!d) return;
    const points = Array.isArray(m?.points) ? m.points.slice(0, 200).map(Number) : [];
    if (!points.length || points.length % 2 || points.some((n) => !(n >= 0 && n <= 1)) || !/^#[0-9a-f]{6}$/.test(m.colour)) return;
    if (!win) {
      const mine = win = new BrowserWindow({
        ...d.bounds, frame: false, transparent: true, resizable: false, movable: false, focusable: false, skipTaskbar: true, hasShadow: false, show: false, title: 'FRIENDMEET marks',
        webPreferences: { preload: path.join(__dirname, 'ink-preload.cjs'), sandbox: true, contextIsolation: true, nodeIntegration: false, backgroundThrottling: false },
      });
      mine.setIgnoreMouseEvents(true);
      mine.setAlwaysOnTop(true, 'screen-saver');
      // The people watching already see the marks in their own app.
      mine.setContentProtection(true);
      mine.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
      mine.webContents.on('will-navigate', (e) => e.preventDefault());
      mine.on('closed', () => { if (win === mine) close(); });
      mine.webContents.on('render-process-gone', () => { if (win === mine) close(); });
      ready = mine.loadFile(path.join(__dirname, 'ink.html')).then(() => { if (win === mine) mine.showInactive(); });
      ready.catch((e) => { if (win === mine) { log(e); close(); } });
    }
    const mine = win;
    const mark = { id: String(m.id), name: String(m.name).slice(0, 50), colour: m.colour, points };
    ready.then(() => { if (win === mine) mine.webContents.send('ink', mark); }, () => {});
    clearTimeout(idle);
    idle = setTimeout(close, 8000);
  }
  return { show, close };
}
module.exports = { ink };
