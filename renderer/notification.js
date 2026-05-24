function playChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();

    const notes = [
      { freq: 523.25, start: 0,    dur: 0.15 },
      { freq: 659.25, start: 0.15, dur: 0.15 },
      { freq: 783.99, start: 0.3,  dur: 0.3  },
      { freq: 659.25, start: 0.6,  dur: 0.15 },
      { freq: 783.99, start: 0.75, dur: 0.5  }
    ];

    notes.forEach(({ freq, start, dur }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.value = freq;

      gain.gain.setValueAtTime(0.3, ctx.currentTime + start);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + dur);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime + start);
      osc.stop(ctx.currentTime + start + dur);
    });
  } catch (e) {
    // Audio not available, silently ignore
  }
}

function notify(title, body) {
  if (Notification.permission === 'granted') {
    new Notification(title, { body, icon: null });
  } else if (Notification.permission !== 'denied') {
    Notification.requestPermission().then(permission => {
      if (permission === 'granted') {
        new Notification(title, { body, icon: null });
      }
    });
  }
}
