// Clear placeholder text {{ text }} when user types in textarea
const inputText = document.getElementById("inputText");
inputText.addEventListener("focus", () => {
  if (inputText.value === "{{ text }}") {
    inputText.value = "";
  }
});

function convertToUpper() {
  inputText.value = inputText.value.toUpperCase();
}

function convertToLower() {
  inputText.value = inputText.value.toLowerCase();
}

function convertToTitle() {
  const words = inputText.value.toLowerCase().split(" ");
  const titleCased = words.map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
  inputText.value = titleCased;
}

function removeSpaces() {
  inputText.value = inputText.value.replace(/\s+/g, ' ').trim();
}

function copyText() {
  navigator.clipboard.writeText(inputText.value)
    .then(() => alert("Copied to clipboard!"))
    .catch(() => alert("Copy failed."));
}
