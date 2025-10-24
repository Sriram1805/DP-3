document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("taskInput");
  const timeInput = document.getElementById("timeInput");
  const taskList = document.getElementById("taskList");

  let tasks = JSON.parse(localStorage.getItem("routineTasks")) || [];

  function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
      const li = document.createElement("li");
      if (task.done) li.classList.add("done");

      li.innerHTML = `
        <span>${task.time} - ${task.text}</span>
        <span class="task-buttons">
          <button onclick="toggleDone(${index})">${task.done ? "✅" : "☐"}</button>
          <button onclick="deleteTask(${index})">🗑️</button>
        </span>
      `;
      taskList.appendChild(li);
    });
  }

  window.addTask = function () {
    const text = taskInput.value.trim();
    const time = timeInput.value.trim();
    if (!text || !time) return;

    tasks.push({ text, time, done: false, lastAlertDate: null, lastUncheckedAt: null });
    localStorage.setItem("routineTasks", JSON.stringify(tasks));
    taskInput.value = "";
    timeInput.value = "";
    renderTasks();
  };

  window.deleteTask = function (index) {
    tasks.splice(index, 1);
    localStorage.setItem("routineTasks", JSON.stringify(tasks));
    renderTasks();
  };

  window.toggleDone = function (index) {
    const task = tasks[index];
    task.done = !task.done;

    // If task was unticked, store the time
    task.lastUncheckedAt = task.done ? null : Date.now();

    localStorage.setItem("routineTasks", JSON.stringify(tasks));
    renderTasks();
  };

  // ⏰ Alert Checker
  setInterval(() => {
    const now = new Date();
    const currentTime = now.toTimeString().slice(0, 5); // "HH:MM"
    const today = now.toDateString();

    tasks.forEach((task, index) => {
      if (
        task.time === currentTime &&
        task.lastAlertDate !== today
      ) {
        alert(`🔔 ${task.time} - ${task.text}`);
        task.lastAlertDate = today;
      }
    });

    localStorage.setItem("routineTasks", JSON.stringify(tasks));
  }, 30000); // Every 30 seconds

  // ✅ Auto-recheck unmarked tasks after 2 minutes
  setInterval(() => {
    const now = Date.now();
    tasks.forEach((task, index) => {
      if (!task.done && task.lastUncheckedAt && now - task.lastUncheckedAt >= 2 * 60 * 1000) {
        task.done = true;
        task.lastUncheckedAt = null;
      }
    });

    localStorage.setItem("routineTasks", JSON.stringify(tasks));
    renderTasks();
  }, 10000); // Check every 10 seconds

  renderTasks();
});
