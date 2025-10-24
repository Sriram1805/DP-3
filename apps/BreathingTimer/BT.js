let duration = 6000;
let interval;
const breathText = document.getElementById("breathText");
const ring = document.querySelector(".ring");
const circumference = 2 * Math.PI * 100;

function setMode(ms) {
  duration = ms;
}

function setCustomMode() {
  const custom = parseInt(document.getElementById("customTime").value);
  if (!isNaN(custom) && custom > 0) {
    duration = custom;
  }
}

function startBreathing() {
  clearInterval(interval);
  animateBreathing(); // Start immediately
  interval = setInterval(animateBreathing, duration * 2);
}

function animateBreathing() {
  breathText.textContent = "Inhale...";
  animateCircle(true);

  setTimeout(() => {
    breathText.textContent = "Exhale...";
    animateCircle(false);
  }, duration);
}

function animateCircle(isInhale) {
  const offset = isInhale ? 0 : circumference;
  ring.style.transition = `stroke-dashoffset ${duration}ms linear`;
  ring.style.strokeDashoffset = offset;
}
