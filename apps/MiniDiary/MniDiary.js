document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("diaryInput");
  const saveBtn = document.getElementById("saveBtn");
  const list = document.getElementById("entriesList");

  const modal = document.getElementById("modal");
  const modalText = document.getElementById("modalText");
  const modalTimestamp = document.getElementById("modalTimestamp");
  const closeModal = document.getElementById("closeModal");
  const editBtn = document.getElementById("editBtn");
  const saveEditBtn = document.getElementById("saveEditBtn");
  const deleteModalBtn = document.getElementById("deleteModalBtn");
  const downloadBtn = document.getElementById("downloadBtn");

  let entries = JSON.parse(localStorage.getItem("diaryEntries")) || [];
  let currentEditIndex = null;

  function render() {
    list.innerHTML = "";
    entries.forEach((entry, index) => {
      const div = document.createElement("div");
      div.className = "entry";

      const text = document.createElement("p");
      text.textContent = entry.text.length > 100 ? entry.text.slice(0, 100) + "..." : entry.text;

      const time = document.createElement("div");
      time.className = "timestamp";
      time.textContent = entry.time;

      div.appendChild(text);
      div.appendChild(time);
      div.addEventListener("click", () => openModal(index));
      list.appendChild(div);
    });
  }

  saveBtn.addEventListener("click", () => {
    const val = input.value.trim();
    if (val) {
      const now = new Date().toLocaleString();
      entries.unshift({ text: val, time: now });
      localStorage.setItem("diaryEntries", JSON.stringify(entries));
      input.value = "";
      render();
    }
  });

  function openModal(index) {
    currentEditIndex = index;
    modalText.value = entries[index].text;
    modalTimestamp.textContent = entries[index].time;
    modalText.readOnly = true;
    editBtn.style.display = "inline-block";
    saveEditBtn.style.display = "none";
    modal.style.display = "flex";
  }

  closeModal.addEventListener("click", () => {
    modal.style.display = "none";
    currentEditIndex = null;
  });

  editBtn.addEventListener("click", () => {
    modalText.readOnly = false;
    modalText.focus();
    editBtn.style.display = "none";
    saveEditBtn.style.display = "inline-block";
  });

  saveEditBtn.addEventListener("click", () => {
    if (currentEditIndex !== null) {
      entries[currentEditIndex].text = modalText.value;
      localStorage.setItem("diaryEntries", JSON.stringify(entries));
      modalText.readOnly = true;
      editBtn.style.display = "inline-block";
      saveEditBtn.style.display = "none";
      render();
    }
  });

  deleteModalBtn.addEventListener("click", () => {
    if (currentEditIndex !== null) {
      entries.splice(currentEditIndex, 1);
      localStorage.setItem("diaryEntries", JSON.stringify(entries));
      modal.style.display = "none";
      render();
    }
  });

  downloadBtn.onclick = () => {
    if (currentEditIndex !== null) {
      const entry = entries[currentEditIndex];
      const content = `Time: ${entry.time}\n\n${entry.text}`;
      const blob = new Blob([content], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const filename = `DiaryNote_${new Date().toISOString().slice(0,10)}.txt`;
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  render();
});
