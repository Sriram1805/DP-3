const appMap = {
  "To-Do List": "apps/todo/todo.html",
  "Mini Diary": "apps/MiniDiary/MniDiary.html",
  "Custom Alarm": "apps/CustomAlarm/CA.html",
  "Mood Tracker": "apps/MoodTracker/MT.html",
  "Pomodoro Timer": "apps/PomodoroTimer/PT.html",
  "Routine Checker": "apps/RoutineChecker/RC.html",
  "Calculator": "apps/Calculator/CAL.html",
  "Daily Quote": "apps/DailyQuotes/DQ.html",
  "Text Converter": "http://127.0.0.1:5000/",
  "Dice Roller": "apps/DiceRoller/DR.html",
  "Breathing Timer": "apps/BreathingTimer/BT.html",
  "Bookmark Saver": "apps/BookMarkSaver/BMS.html",
  "Shopping List": "apps/ShoppingList/SL.html",
};

document.querySelectorAll(".app-card").forEach((card) => {
  const title = card.textContent.trim().replace(/^[^\w]+/, "");
  const path = appMap[title];
  if (path) {
    card.addEventListener("click", () => {
      window.location.href = path;
    });
  }
});
const bubbles = document.querySelectorAll(".bubble");
const speed = 0.8;

const directions = Array.from(bubbles).map(() => ({
  x: (Math.random() < 0.5 ? -1 : 1) * speed,
  y: (Math.random() < 0.5 ? -1 : 1) * speed,
}));

bubbles.forEach((bubble) => {
  bubble.style.left = `${Math.random() * (window.innerWidth - 100)}px`;
  bubble.style.top = `${Math.random() * (window.innerHeight - 100)}px`;
});

function animateBubbles() {
  bubbles.forEach((bubble, i) => {
    const rect = bubble.getBoundingClientRect();
    let x = parseFloat(bubble.style.left);
    let y = parseFloat(bubble.style.top);

    if (rect.right >= window.innerWidth || rect.left <= 0) {
      directions[i].x *= -1;
    }
    if (rect.bottom >= window.innerHeight || rect.top <= 0) {
      directions[i].y *= -1;
    }

    x += directions[i].x;
    y += directions[i].y;

    bubble.style.left = `${x}px`;
    bubble.style.top = `${y}px`;
  });

  requestAnimationFrame(animateBubbles);
}

animateBubbles();
