const { contextBridge, ipcRenderer, webFrame } = require('electron');
const mac = process.platform === 'darwin';
contextBridge.exposeInMainWorld('friendmeetApp', {
  platform: process.platform,
  ...(mac && { screenSettings: () => ipcRenderer.send('screen-settings') }),
  openGoogle: (path) => ipcRenderer.send('open-google', path),
  onGoogle: (fn) => { ipcRenderer.on('google', (_e, code) => fn(code)); },
  onUpdate: (fn) => { ipcRenderer.on('update', (_e, state) => fn(state)); ipcRenderer.send('update-state'); },
  onAway: (fn) => { ipcRenderer.on('away', (_e, away) => fn(away === true)); },
  show: () => ipcRenderer.send('show'),
  restartToUpdate: () => ipcRenderer.send('restart-to-update'),
  sources: () => ipcRenderer.invoke('sources'),
  chooseSource: (id, sound) => ipcRenderer.invoke('choose-source', String(id), sound === true),
  allowControl: (name, has) => ipcRenderer.invoke('allow-control', String(name), { pad: has?.pad === true }),
  onPad: (fn) => { ipcRenderer.on('pad-said', (_e, state) => fn(state)); },
  stopControl: () => ipcRenderer.send('stop-control'),
  control: (what) => ipcRenderer.send('control', what),
  ink: (mark) => ipcRenderer.send('ink', mark),
  onControlStopped: (fn) => { ipcRenderer.on('control-stopped', () => fn()); },
  // There is no Wallpaper Engine for Macs.
  ...(!mac && {
    wallpapers: () => ipcRenderer.invoke('wallpapers'),
    currentWallpaper: () => ipcRenderer.invoke('current-wallpaper'),
    playWallpaper: (id) => ipcRenderer.invoke('play-wallpaper', String(id)),
    stopWallpaper: () => ipcRenderer.invoke('stop-wallpaper'),
  }),
  join: (link) => ipcRenderer.invoke('join-from-app', String(link)),
  setZoom: (factor) => webFrame.setZoomFactor(Math.min(2, Math.max(0.5, Number(factor) || 1))),
  /** Only for the person whose computer this is, in their own FRIENDMEET. */
  hostAccount: () => ipcRenderer.invoke('host-account'),
  resetHost: (password) => ipcRenderer.invoke('reset-host', String(password)),
  openSettings: () => ipcRenderer.send('open-settings'),
});
