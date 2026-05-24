const FOCUS_TIME = 25 * 60;  // 25 minutes in seconds
const BREAK_TIME = 5 * 60;   // 5 minutes in seconds
const CIRCUMFERENCE = 2 * Math.PI * 88; // ~552.92

const state = {
  mode: 'focus',        // 'focus' | 'break'
  status: 'idle',       // 'idle' | 'running' | 'paused'
  totalSeconds: FOCUS_TIME,
  remainingSeconds: FOCUS_TIME,
  intervalId: null,
  sessionCount: 0
};

// DOM refs (set after DOM ready)
let timeDisplay, modeLabel, startPauseBtn, progressRing, timerDisplay, appContainer, sessionCount;

function initTimer(dom) {
  timeDisplay = dom.timeDisplay;
  modeLabel = dom.modeLabel;
  startPauseBtn = dom.startPauseBtn;
  progressRing = dom.progressRing;
  timerDisplay = dom.timerDisplay;
  appContainer = dom.appContainer;
  sessionCount = dom.sessionCount;
  updateDisplay();
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
}

function updateDisplay() {
  timeDisplay.textContent = formatTime(state.remainingSeconds);

  const progress = state.remainingSeconds / state.totalSeconds;
  const offset = CIRCUMFERENCE * (1 - progress);
  progressRing.style.strokeDashoffset = offset;

  if (state.mode === 'focus') {
    modeLabel.textContent = '🍅 专注';
    appContainer.classList.remove('break-mode');
  } else {
    modeLabel.textContent = '☕ 休息';
    appContainer.classList.add('break-mode');
  }

  sessionCount.textContent = `今日完成：${state.sessionCount} 个番茄`;
}

function updateStartPauseBtn() {
  const icon = startPauseBtn.querySelector('.btn-icon');
  const text = startPauseBtn.querySelector('.btn-text');

  if (state.status === 'running') {
    icon.textContent = '⏸';
    text.textContent = '暂停';
  } else {
    icon.textContent = '▶';
    text.textContent = state.status === 'paused' ? '继续' : '开始';
  }
}

function tick() {
  state.remainingSeconds--;

  if (state.remainingSeconds <= 0) {
    finish();
    return;
  }

  updateDisplay();
}

function start() {
  if (state.status === 'running') {
    pause();
    return;
  }

  state.status = 'running';
  appContainer.classList.add('running');

  state.intervalId = setInterval(tick, 1000);
  updateStartPauseBtn();
}

function pause() {
  state.status = 'paused';
  appContainer.classList.remove('running');

  if (state.intervalId) {
    clearInterval(state.intervalId);
    state.intervalId = null;
  }
  updateStartPauseBtn();
}

function reset() {
  pause();
  state.status = 'idle';
  state.remainingSeconds = state.totalSeconds;
  updateDisplay();
  updateStartPauseBtn();
}

function skip() {
  pause();
  finish();
}

function finish() {
  if (state.intervalId) {
    clearInterval(state.intervalId);
    state.intervalId = null;
  }

  state.status = 'idle';
  appContainer.classList.remove('running');

  // Bounce animation
  timerDisplay.classList.add('finished');
  setTimeout(() => timerDisplay.classList.remove('finished'), 600);

  playChime();

  if (state.mode === 'focus') {
    state.sessionCount++;
    notify('🍅 番茄完成！', '专注时间结束，休息一下吧~');
    state.mode = 'break';
    state.totalSeconds = BREAK_TIME;
    state.remainingSeconds = BREAK_TIME;
  } else {
    notify('☕ 休息结束！', '该开始新的番茄啦~');
    state.mode = 'focus';
    state.totalSeconds = FOCUS_TIME;
    state.remainingSeconds = FOCUS_TIME;
  }

  updateDisplay();
  updateStartPauseBtn();
}

function getState() {
  return state;
}
