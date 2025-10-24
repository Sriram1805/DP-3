document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("list");
  let items = JSON.parse(localStorage.getItem("shoppingList")) || [];

  function renderList() {
    list.innerHTML = "";
    items.forEach((item, index) => {
      const li = document.createElement("li");
      li.innerHTML = `
        ${item.name} - ${item.quantity} ${item.unit}
        <button class="delete-btn" onclick="deleteItem(${index})">Delete</button>
      `;
      list.appendChild(li);
    });
  }

  window.addItem = function () {
    const name = document.getElementById("item").value.trim();
    const quantity = document.getElementById("quantity").value.trim();
    const unit = document.getElementById("unit").value;

    if (!name || !quantity || !unit) {
      alert("Please enter item, quantity and unit.");
      return;
    }

    items.push({ name, quantity, unit });
    localStorage.setItem("shoppingList", JSON.stringify(items));
    renderList();

    document.getElementById("item").value = "";
    document.getElementById("quantity").value = "";
    document.getElementById("unit").value = "";
  };

  window.deleteItem = function (index) {
    items.splice(index, 1);
    localStorage.setItem("shoppingList", JSON.stringify(items));
    renderList();
  };

  renderList();
});


  document.getElementById("back-btn").addEventListener("click", () => {
    window.location.href = "../../index.html";
  });



