const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('panel', { say: (what) => ipcRenderer.send('panel', what), onStart: (fn) => { ipcRenderer.on('on', (_e, shortcut, what) => fn(shortcut, what)); }, onPad: (fn) => { ipcRenderer.on('pad', (_e, state) => fn(state)); } });
