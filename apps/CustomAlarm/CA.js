document.addEventListener("DOMContentLoaded", function () {
  const alarmList = [];
  const alarmSound = document.getElementById("alarmSound");
  const stopAlarmBtn = document.getElementById("stopAlarmBtn");
  const yourAlarmsSection = document.getElementById("your-alarms-section");
  let currentRingingAlarmTime = null; // Track which alarm is ringing

  // 🔊 Ask for audio permission after first interaction
  document.body.addEventListener("click", () => {
    alarmSound.play().then(() => {
      alarmSound.pause();
      alarmSound.currentTime = 0;
      console.log("🔊 Audio permission granted");
    }).catch(() => {
      console.warn("⚠️ Audio permission denied");
    });
  }, { once: true });

  // ⏰ Function to update current time every second
  function updateCurrentTime() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const currentTime = `${hours}:${minutes}:${seconds}`;
    const display = document.getElementById("current-time");
    if (display) {
      display.textContent = currentTime;
    }
    checkAlarms(`${hours}:${minutes}`);
  }

  setInterval(updateCurrentTime, 1000);
  updateCurrentTime(); // Initial call

  // ➕ Add new alarm
  window.addAlarm = function () {
    const alarmTime = document.getElementById("alarmTime").value;
    if (!alarmTime) {
      alert("Please select a valid time.");
      return;
    }

    if (!alarmList.some(alarm => alarm.time === alarmTime)) {
      alarmList.push({ time: alarmTime, active: true });
      displayAlarms();
      yourAlarmsSection.style.display = "block";
    } else {
      alert("Alarm already exists.");
    }
  };

  // 📃 Display alarms in the list
  function displayAlarms() {
    const list = document.getElementById("alarmList");
    list.innerHTML = "";

    alarmList.forEach((alarm, index) => {
      const li = document.createElement("li");
      li.textContent = alarm.time;

      const switchLabel = document.createElement("label");
      switchLabel.classList.add("switch");

      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = alarm.active;
      input.dataset.index = index; // Track which alarm
      input.onchange = () => {
        alarmList[index].active = input.checked;
      };

      const slider = document.createElement("span");
      slider.classList.add("slider");

      switchLabel.appendChild(input);
      switchLabel.appendChild(slider);

      const deleteBtn = document.createElement("button");
      deleteBtn.className = "delete-btn";
      deleteBtn.innerText = "Delete";
      deleteBtn.onclick = () => {
        alarmList.splice(index, 1);
        displayAlarms();
        if (alarmList.length === 0) {
          yourAlarmsSection.style.display = "none";
        }
      };

      const btnGroup = document.createElement("div");
      btnGroup.style.display = "flex";
      btnGroup.style.alignItems = "center";
      btnGroup.style.gap = "10px";
      btnGroup.appendChild(switchLabel);
      btnGroup.appendChild(deleteBtn);

      li.appendChild(btnGroup);
      list.appendChild(li);
    });
  }

  // 🕐 Check if any alarm matches current time
  function checkAlarms(currentHHMM) {
    alarmList.forEach((alarm, index) => {
      if (alarm.active && alarm.time === currentHHMM) {
        currentRingingAlarmTime = alarm.time;
        triggerAlarm();
      }
    });
  }

  // 🔔 Play alarm sound
  function triggerAlarm() {
    if (alarmSound.paused) {
      alarmSound.play().catch((err) => {
        console.error("⚠️ Failed to play alarm:", err);
      });
      stopAlarmBtn.style.display = "inline-block";
    }
  }

  // 🛑 Stop alarm button
  stopAlarmBtn.addEventListener("click", () => {
    alarmSound.pause();
    alarmSound.currentTime = 0;
    stopAlarmBtn.style.display = "none";

    if (currentRingingAlarmTime) {
      // Deactivate the ringing alarm
      const ringingIndex = alarmList.findIndex(alarm => alarm.time === currentRingingAlarmTime);
      if (ringingIndex !== -1) {
        alarmList[ringingIndex].active = false;

        // Uncheck the toggle visually
        const toggles = document.querySelectorAll(`#alarmList input[type="checkbox"]`);
        toggles.forEach(toggle => {
          if (toggle.dataset.index == ringingIndex) {
            toggle.checked = false;
          }
        });
      }

      currentRingingAlarmTime = null; // Reset
    }
  });
});
