const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('ink', { onInk: (fn) => { ipcRenderer.on('ink', (_e, mark) => fn(mark)); } });
