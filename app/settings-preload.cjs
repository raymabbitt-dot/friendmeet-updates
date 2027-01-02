const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('settings', {
  mac: process.platform === 'darwin',
  ask: (name, value) => ipcRenderer.invoke(name, value),
  onWaiting: (fn) => { ipcRenderer.on('waiting-for-tailscale', () => fn()); },
});
