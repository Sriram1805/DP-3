const quoteBox = document.getElementById("quote-box");
const newQuoteInput = document.getElementById("newQuote");

let quotes = [
  "Believe in yourself.",
  "Every day is a second chance.",
  "Your limitation—it’s only your imagination.",
  "Push yourself, because no one else is going to do it for you.",
  "Sometimes later becomes never. Do it now.",
  "Dream it. Wish it. Do it.",
  "Success doesn’t just find you. You have to go out and get it.",
  "Great things never come from comfort zones.",
  "Don’t stop when you’re tired. Stop when you’re done.",
  "Wake up with determination. Go to bed with satisfaction.",
  "Do something today that your future self will thank you for.",
  "Little things make big days.",
  "It's going to be hard, but hard does not mean impossible.",
  "Don’t wait for opportunity. Create it.",
  "The key to success is to focus on goals, not obstacles.",
  "Start where you are. Use what you have. Do what you can.",
  "Act as if what you do makes a difference. It does.",
  "With the new day comes new strength and new thoughts.",
  "The only way to do great work is to love what you do.",
  "You are never too old to set another goal or to dream a new dream.",
];


let currentIndex = 0;

function showQuote() {
  quoteBox.textContent = quotes[currentIndex];
  currentIndex = (currentIndex + 1) % quotes.length;
}

function addQuote() {
  const newQuote = newQuoteInput.value.trim();
  if (newQuote) {
    quotes.push(newQuote);
    newQuoteInput.value = "";
    currentIndex = quotes.length - 1; // Set index to new quote
    showQuote(); // Show the newly added quote
  }
}


// Show a new quote every 5 seconds
showQuote();
setInterval(showQuote, 5000);
