
const score = localStorage.getItem("quizScore");
const total = localStorage.getItem("totalQuestions");

const scoreDisplay = document.getElementById("score-display");
scoreDisplay.textContent = `You scored ${score} out of ${total}!`;

const restartBtn = document.getElementById("restart-btn");
restartBtn.addEventListener("click", () => {
  localStorage.clear(); 
  window.location.href = "index.html"; 
});
