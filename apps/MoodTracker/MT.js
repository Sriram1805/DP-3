let selectedMood = null;
let selectedLabel = null;
let moodEntries = JSON.parse(localStorage.getItem("moodEntries")) || [];

function selectMood(emoji, label) {
  selectedMood = emoji;
  selectedLabel = label;
}

function saveMood() {
  const note = document.getElementById("moodNote").value.trim();
  if (!selectedMood) return alert("Please select a mood!");

  const now = new Date();
  const timestamp = now.toLocaleString();

  const moodEntry = {
    id: Date.now(),
    emoji: selectedMood,
    label: selectedLabel,
    note: note,
    time: timestamp
  };

  moodEntries.unshift(moodEntry);
  localStorage.setItem("moodEntries", JSON.stringify(moodEntries));

  document.getElementById("moodNote").value = "";
  selectedMood = null;
  selectedLabel = null;

  renderMoodEntries();
}

function renderMoodEntries() {
  const list = document.getElementById("moodList");
  list.innerHTML = "";

  moodEntries.forEach((entry) => {
    const li = document.createElement("li");
    li.className = "mood-entry";

    li.innerHTML = `
      <div>
        <div style="font-size: 1.2rem;">${entry.emoji} <strong>${entry.label}</strong></div>
        <div style="font-size: 0.85rem; color: #ccc;">${entry.time}</div>
        ${entry.note ? `<div style="margin-top: 5px;">📝 ${entry.note}</div>` : ""}
      </div>
      <button class="delete-btn" onclick="deleteMood(${entry.id})">Delete</button>
    `;
    list.appendChild(li);
  });

  renderMoodSummary();
}

function deleteMood(id) {
  moodEntries = moodEntries.filter(entry => entry.id !== id);
  localStorage.setItem("moodEntries", JSON.stringify(moodEntries));
  renderMoodEntries();
}

function renderMoodSummary() {
  const summary = document.getElementById("moodSummary");
  summary.innerHTML = "";

  if (moodEntries.length === 0) {
    summary.innerHTML = "<p style='color: gray;'>No mood data yet.</p>";
    return;
  }

  const counts = { Happy: 0, Neutral: 0, Sad: 0, Angry: 0, Tired: 0 };
  moodEntries.forEach(entry => {
    if (counts[entry.label] !== undefined) counts[entry.label]++;
  });

  const total = moodEntries.length;
  const colorMap = {
    Happy: "#00ffcc",
    Neutral: "#cccccc",
    Sad: "#3498db",
    Angry: "#ff4d4d",
    Tired: "#a29bfe"
  };

  Object.entries(counts).forEach(([mood, count]) => {
    const percent = ((count / total) * 100).toFixed(1);
    summary.innerHTML += `
      <div class="progress-label">${mood} - ${percent}%</div>
      <div class="progress-container">
        <div class="progress-bar" style="width: ${percent}%; background-color: ${colorMap[mood]}"></div>
      </div>
    `;
  });
}

// Excel Export (Without Emojis)
document.getElementById("exportExcelBtn").addEventListener("click", () => {
  const wsData = [["Date & Time", "Mood", "Note"]];
  
  moodEntries.forEach(entry => {
    wsData.push([entry.time, entry.label, entry.note || ""]);
  });

  const ws = XLSX.utils.aoa_to_sheet(wsData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "MoodHistory");
  XLSX.writeFile(wb, "Mood_History.xlsx");
});

document.addEventListener("DOMContentLoaded", renderMoodEntries);
