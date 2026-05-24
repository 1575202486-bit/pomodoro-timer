const { contextBridge, ipcRenderer } = require('electron');

console.log('preload.js loaded');

contextBridge.exposeInMainWorld('electronAPI', {
  closeWindow: function () {
    console.log('preload: closeWindow called');
    try {
      ipcRenderer.send('close-window');
      console.log('preload: ipcRenderer.send completed');
    } catch (e) {
      console.error('preload: ipcRenderer.send failed', e);
      window.close();
    }
  }
});
