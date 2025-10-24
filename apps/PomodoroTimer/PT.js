document.addEventListener('DOMContentLoaded', () => {
  let focusMinutes = 25;
  let breakMinutes = 5;
  let timeLeft = focusMinutes * 60;
  let isRunning = false;
  let isFocus = true;
  let timerId = null;

  const timerDisplay = document.getElementById("timer");
  const progressBar = document.getElementById("progressBar");
  const sessionLabel = document.getElementById("session-label");
  const focusInput = document.getElementById("focusTime");
  const breakInput = document.getElementById("breakTime");
  const currentTimeDisplay = document.getElementById("current-time");
  const startPauseBtn = document.getElementById("startPauseBtn");
  const setBtn = document.querySelector(".set-btn");

  // Live clock
  function updateCurrentTime() {
    currentTimeDisplay.textContent = new Date().toLocaleTimeString();
  }
  updateCurrentTime();
  setInterval(updateCurrentTime, 1000);

  function formatMMSS(seconds) {
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function updateDisplay() {
    timerDisplay.textContent = formatMMSS(timeLeft);
    const total = (isFocus ? focusMinutes : breakMinutes) * 60;
    const pct = Math.min(100, Math.max(0, ((total - timeLeft) / total) * 100));
    progressBar.style.width = pct + '%';
  }

  function startPauseTimer() {
    focusMinutes = Math.max(1, parseInt(focusInput.value) || 25);
    breakMinutes = Math.max(1, parseInt(breakInput.value) || 5);

    if (!isRunning) {
      if (!timerId) {
        timeLeft = (isFocus ? focusMinutes : breakMinutes) * 60;
      }
      timerId = setInterval(runTimer, 1000);
      isRunning = true;
      startPauseBtn.textContent = "⏸ Pause";
      focusInput.disabled = true;
      breakInput.disabled = true;
      setBtn.disabled = true;
    } else {
      clearInterval(timerId);
      timerId = null;
      isRunning = false;
      startPauseBtn.textContent = "▶️ Start";
      focusInput.disabled = false;
      breakInput.disabled = false;
      setBtn.disabled = false;
    }
    updateDisplay();
  }

  function runTimer() {
    if (timeLeft > 0) {
      timeLeft--;
      updateDisplay();
    } else {
      try { new Audio("https://www.soundjay.com/button/beep-07.wav").play(); } catch (e) {}
      if (isFocus) {
        isFocus = false;
        timeLeft = breakMinutes * 60;
        sessionLabel.textContent = "Break Time 🛋️";
      } else {
        isFocus = true;
        timeLeft = focusMinutes * 60;
        sessionLabel.textContent = "Focus Session";
      }
      updateDisplay();
    }
  }

  function resetTimer() {
    clearInterval(timerId);
    timerId = null;
    isRunning = false;

    // Keep current mode
    focusMinutes = Math.max(1, parseInt(focusInput.value) || 25);
    breakMinutes = Math.max(1, parseInt(breakInput.value) || 5);

    if (isFocus) {
      timeLeft = focusMinutes * 60;
      sessionLabel.textContent = "Focus Session";
    } else {
      timeLeft = breakMinutes * 60;
      sessionLabel.textContent = "Break Time 🛋️";
    }

    startPauseBtn.textContent = "▶️ Start";
    focusInput.disabled = false;
    breakInput.disabled = false;
    setBtn.disabled = false;
    updateDisplay();
  }

  function applyCustomTime() {
    if (isRunning) {
      alert("Pause the timer before setting new time.");
      return;
    }
    focusMinutes = Math.max(1, parseInt(focusInput.value) || 25);
    breakMinutes = Math.max(1, parseInt(breakInput.value) || 5);
    isFocus = true;
    timeLeft = focusMinutes * 60;
    sessionLabel.textContent = "Focus Session";
    updateDisplay();
  }

  function selectMode(mode) {
    if (isRunning) {
      alert("Pause the timer before switching mode.");
      return;
    }
    if (mode === 'focus') {
      isFocus = true;
      timeLeft = focusMinutes * 60;
      sessionLabel.textContent = "Focus Session";
    } else {
      isFocus = false;
      timeLeft = breakMinutes * 60;
      sessionLabel.textContent = "Break Time 🛋️";
    }
    updateDisplay();
  }

  // Expose to HTML
  window.startPauseTimer = startPauseTimer;
  window.resetTimer = resetTimer;
  window.applyCustomTime = applyCustomTime;
  window.selectMode = selectMode;

  updateDisplay();
});
