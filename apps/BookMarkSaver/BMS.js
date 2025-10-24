document.addEventListener("DOMContentLoaded", () => {
  displayBookmarks();
});

function saveBookmark() {
  const input = document.getElementById("urlInput");
  const url = input.value.trim();
  if (!url) return;

  let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
  bookmarks.push(url);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

  input.value = "";
  displayBookmarks();
}

function displayBookmarks() {
  const list = document.getElementById("bookmarkList");
  list.innerHTML = "";

  const bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

  bookmarks.forEach((url, index) => {
    const item = document.createElement("div");
    item.className = "bookmark-item";

    const link = document.createElement("a");
    link.href = url.startsWith("http") ? url : `https://${url}`;
    link.target = "_blank";
    link.textContent = url;

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = () => {
      bookmarks.splice(index, 1);
      localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
      displayBookmarks();
    };

    item.appendChild(link);
    item.appendChild(delBtn);
    list.appendChild(item);
  });
}
