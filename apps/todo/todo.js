document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("taskInput");
  const taskTime = document.getElementById("taskTime");
  const addTaskBtn = document.getElementById("addTaskBtn");
  const taskList = document.getElementById("taskList");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
      const li = document.createElement("li");

      li.innerHTML = `
        <input type="checkbox" class="task-checkbox" data-index="${index}" ${task.completed ? "checked" : ""}>
        <span style="flex:1; margin-left: 10px; text-decoration: ${task.completed ? 'line-through' : 'none'};">
          ${task.text}
          ${task.time ? `⏰ <small>${task.time}</small>` : ""}
        </span>
        <button onclick="deleteTask(${index})">❌</button>
      `;
      taskList.appendChild(li);
    });

    // Update completion state
    document.querySelectorAll(".task-checkbox").forEach((checkbox) => {
      checkbox.addEventListener("change", (e) => {
        const idx = parseInt(e.target.getAttribute("data-index"));
        tasks[idx].completed = e.target.checked;
        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTasks();
      });
    });
  }

  window.deleteTask = function(index) {
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
  };

  window.clearAllTasks = function() {
    tasks = [];
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
  };

  window.clearCompletedTasks = function() {
    tasks = tasks.filter(task => !task.completed);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
  };

  addTaskBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    const timeText = taskTime.value;
    if (taskText !== "") {
      tasks.push({ text: taskText, time: timeText, completed: false, alerted: false });
      localStorage.setItem("tasks", JSON.stringify(tasks));
      taskInput.value = "";
      taskTime.value = "";
      renderTasks();
    }
  });

  renderTasks();

  // Reminder alert
  setInterval(() => {
    const now = new Date();
    const currentTime = now.toTimeString().slice(0, 5);
    tasks.forEach(task => {
      if (task.time === currentTime && !task.alerted) {
        alert(`⏰ Reminder: "${task.text}"`);
        task.alerted = true;
        localStorage.setItem("tasks", JSON.stringify(tasks));
      }
    });
  }, 30000);
});
