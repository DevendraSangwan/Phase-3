const quotes = [
  "Believe in yourself",
  "Practice makes perfect",
  "Never give up",
  "Success comes with hard work",
  "Stay positive and focused",
  "Learning never stops",
  "Dream big and work hard",
  "Small steps lead to big results",
  "Consistency is the key to success",
  "Failure is a step toward success",
  "Confidence comes from preparation",
  "Hard work always pays off",
  "Focus on progress, not perfection",
  "Discipline creates success",
  "Be patient and keep trying",
  "Mistakes help us learn",
  "Stay curious and keep learning",
  "Believe you can and you will",
  "Effort today brings success tomorrow",
  "Never stop improving yourself"
];

const quoteText = document.getElementById("quote");
const button = document.getElementById("btn");

function showQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.innerText = quotes[randomIndex];
}

button.addEventListener("click", showQuote);
