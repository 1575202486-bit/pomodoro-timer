const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 420,
    height: 560,
    resizable: false,
    frame: false,
    transparent: true,
    alwaysOnTop: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  mainWindow.loadFile(path.join(__dirname, 'renderer', 'index.html'));
  mainWindow.setAlwaysOnTop(true, 'floating');

  // Open DevTools for debugging
  mainWindow.webContents.openDevTools({ mode: 'detach' });

  // Listen for a specific console message from renderer to trigger close.
  // This bypasses IPC entirely and works regardless of preload state.
  let closeRequested = false;
  mainWindow.webContents.on('console-message', (event, level, message) => {
    if (message === '__CLOSE_APP__' && !closeRequested) {
      closeRequested = true;
      console.log('main: got __CLOSE_APP__ via console-message, quitting');
      app.quit();
    }
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  ipcMain.on('close-window', () => {
    console.log('main: received close-window IPC, quitting');
    app.quit();
  });
});

app.on('window-all-closed', () => {
  app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
