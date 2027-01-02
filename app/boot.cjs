// Starts the newest version on this computer: a downloaded update, or the one that came with the installer.
const { app } = require('electron');
const fs = require('node:fs');
const path = require('node:path');
const { newer } = require('./lib.cjs');

const dataDir = process.env.FRIENDMEET_DATA ?? path.join(process.env.LOCALAPPDATA ?? app.getPath('appData'), 'FRIENDMEET');
const updates = path.join(dataDir, 'updates');
const stateFile = path.join(updates, 'state.json');
const bundled = require('./package.json').version;
fs.mkdirSync(dataDir, { recursive: true });
app.setPath('userData', path.join(dataDir, 'app'));
// Opening the app again just shows the one already running, so it must not count as a try.
const first = app.requestSingleInstanceLock();
let dir = __dirname;
try {
  const state = JSON.parse(fs.readFileSync(stateFile, 'utf8'));
  const candidate = path.join(updates, state.version);
  // An update that twice failed to open is skipped, so a bad one can't lock anyone out.
  if (/^\d+\.\d+\.\d+$/.test(state.version) && newer(state.version, bundled) && (state.tries ?? 0) < 2 && fs.existsSync(path.join(candidate, 'main.cjs'))) {
    if (first) fs.writeFileSync(stateFile, JSON.stringify({ ...state, tries: (state.tries ?? 0) + 1 }));
    dir = candidate;
  }
} catch { /* no updates yet */ }
global.friendmeet = { dataDir, updates, stateFile, shell: bundled };
if (!first) app.quit();
else try { require(path.join(dir, 'main.cjs')); } catch (err) {
  if (dir === __dirname) throw err;
  require('./main.cjs');
}
