const questions = [
  {
    question: "🤔What can you never eat 🍟for breakfast?🤤",
    answers: [
      { text: "Cake🍰", correct: false },
      { text: "Pizza🍕", correct: false },
      { text: "Lunch🍱", correct: true },
      { text: "Ice Cream🍨", correct: false }
    ]
  },
  {
    question: "🤔What has hands but can’t clap👏?",
    answers: [
      { text: "Shy Monkey🐒", correct: false },
      { text: "Broken robot🤖", correct: false },
      { text: "Clock⏰", correct: true },
      { text: "Sleepy Human🥱", correct: false }
    ]
  },
  {
    question: "🤔What gets wetter the more it dries?",
    answers: [
      { text: "Sponge", correct: true },
      { text: "Towel", correct:false },
      { text: "Rain", correct: false },
      { text: "Me When I'm Confused", correct: false }
    ]
  },
    {
    question: "🤔Why did the student eat his homework?",
    answers: [
      { text: "He was Hungry", correct: false },
      { text: "The teacher said it was a piece of cake", correct: true },
      { text: "He lost his lunch", correct: false },
      { text: "He thought it was paper dosa ", correct: false }
    ]
  },
    {
    question: "🤔What goes up but never comes down?",
    answers: [
      { text: "A balloon ", correct: false },
      { text: "Your age ", correct: true },
      { text: "My marks after exams", correct: false },
      { text: "Airplane", correct: false }
    ]
  },
    {
    question: "🤔Why did the banana go to the doctor?",
    answers: [
      { text: "It was not peeling well", correct: true },
      { text: "It slipped", correct: false },
      { text: " It lost its peel", correct: false },
      { text: " It wanted a vitamin test", correct: false }
    ]
  },
    {
    question: "🤔Which room has no doors or windows?",
    answers: [
      { text: "Classroom", correct: false },
      { text: "Bathroom", correct: false },
      { text: "Mushroom", correct: true },
      { text: "Zoom room", correct: false }
    ]
  },
    {
    question: "🤔Why did the bicycle fall over?",
    answers: [
      { text: "It was tired", correct: true },
      { text: " It saw a car", correct: false },
      { text: "It tripped on a rock", correct: false },
      { text: "It wanted attention ", correct: false }
    ]
  },
    {
    question: "🤔What kind of tree can you carry in your hand?",
    answers: [
      { text: "A baby tree", correct: false },
      { text: "A palm tree", correct: true },
      { text: "A mini tree", correct: false },
      { text: "A tree emoji", correct: false }
    ]
  },
  {
    question: "🤔What do you call cheese that isn’t yours?",
    answers: [
      { text: " Borrowed cheese", correct: false },
      { text: "Nacho cheese", correct: true },
      { text: "Cheese thief", correct: false },
      { text: "Someone else’s cheese", correct: false }
    ]
  }
];

const questionText = document.getElementById("question-text");
const answerButtons = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  questionText.textContent = currentQuestion.question;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("btn");
    button.addEventListener("click", () => selectAnswer(answer, button));
    answerButtons.appendChild(button);
  });
}

function resetState() {
  nextBtn.style.display = "none";
  answerButtons.innerHTML = "";
}

function selectAnswer(answer, button) {
  const correct = answer.correct;
  if (correct) {
    button.style.backgroundColor = "#4CAF50";
    score++;
  } else {
    button.style.backgroundColor = "#f44336";
  }

  Array.from(answerButtons.children).forEach(btn => btn.disabled = true);
  nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    localStorage.setItem("quizScore", score);
    localStorage.setItem("totalQuestions", questions.length);
    window.location.href = "result.html";
  }
});

startQuiz();
