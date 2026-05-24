document.addEventListener('DOMContentLoaded', () => {
  const dom = {
    timeDisplay: document.getElementById('timeDisplay'),
    modeLabel: document.getElementById('modeLabel'),
    startPauseBtn: document.getElementById('startPauseBtn'),
    progressRing: document.getElementById('progressRing'),
    timerDisplay: document.getElementById('timerDisplay'),
    appContainer: document.getElementById('appContainer'),
    sessionCount: document.getElementById('sessionCount'),
    resetBtn: document.getElementById('resetBtn'),
    skipBtn: document.getElementById('skipBtn'),
    closeBtn: document.getElementById('closeBtn'),
    timerCard: document.getElementById('timerCard')
  };

  initTimer(dom);

  dom.startPauseBtn.addEventListener('click', start);
  dom.resetBtn.addEventListener('click', reset);
  dom.skipBtn.addEventListener('click', skip);

  function doClose(e) {
    console.log('doClose called', e ? e.type : 'no-event');
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
    // Visual feedback that click was registered
    dom.closeBtn.style.background = '#EF5350';
    dom.closeBtn.style.color = '#fff';

    // Try multiple closing strategies in sequence
    // Strategy 1: IPC via preload (standard Electron approach)
    if (window.electronAPI && window.electronAPI.closeWindow) {
      console.log('Strategy 1: electronAPI.closeWindow()');
      window.electronAPI.closeWindow();
    }

    // Strategy 2: console message hook (bypasses IPC entirely)
    console.log('__CLOSE_APP__');

    // Strategy 3: direct window.close() as last resort
    setTimeout(function () {
      console.log('Strategy 3: window.close()');
      window.close();
    }, 100);
  }

  dom.closeBtn.addEventListener('mousedown', doClose);
  dom.closeBtn.addEventListener('click', doClose);
  console.log('Close button listeners attached to:', dom.closeBtn);

  // Keyboard shortcut: Escape to close
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      console.log('ESC pressed');
      doClose(e);
    }
  });

  // Request notification permission early
  if (Notification.permission === 'default') {
    Notification.requestPermission();
  }
});
