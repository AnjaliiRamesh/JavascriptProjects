const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answer-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
  {
  question: "Which animal is known as the King of the Jungle?",
  answers: [
    { text: "Tiger", correct: false },
    { text: "Elephant", correct: false },
    { text: "Lion", correct: true },
    { text: "Leopard", correct: false },
  ],
},
{
  question: "How many days are there in a leap year?",
  answers: [
    { text: "364", correct: false },
    { text: "365", correct: false },
    { text: "366", correct: true },
    { text: "367", correct: false },
  ],
},
{
  question: "Which is the smallest prime number?",
  answers: [
    { text: "0", correct: false },
    { text: "1", correct: false },
    { text: "2", correct: true },
    { text: "3", correct: false },
  ],
},
{
  question: "What does HTML stand for?",
  answers: [
    { text: "Hyper Text Markup Language", correct: true },
    { text: "High Text Machine Language", correct: false },
    { text: "Hyperlink Text Model Language", correct: false },
    { text: "Home Tool Markup Language", correct: false },
  ],
},
{
  question: "Which gas do plants absorb from the atmosphere?",
  answers: [
    { text: "Oxygen", correct: false },
    { text: "Nitrogen", correct: false },
    { text: "Carbon Dioxide", correct: true },
    { text: "Hydrogen", correct: false },
  ],
},
{
  question: "Which continent is the Sahara Desert located on?",
  answers: [
    { text: "Asia", correct: false },
    { text: "Africa", correct: true },
    { text: "Australia", correct: false },
    { text: "South America", correct: false },
  ],
},
{
  question: "What is 5 × 6?",
  answers: [
    { text: "25", correct: false },
    { text: "30", correct: true },
    { text: "35", correct: false },
    { text: "40", correct: false },
  ],
},
{
  question: "Which organ pumps blood in the human body?",
  answers: [
    { text: "Lungs", correct: false },
    { text: "Brain", correct: false },
    { text: "Heart", correct: true },
    { text: "Kidney", correct: false },
  ],
},
{
  question: "Which language is used for styling web pages?",
  answers: [
    { text: "HTML", correct: false },
    { text: "CSS", correct: true },
    { text: "JavaScript", correct: false },
    { text: "Python", correct: false },
  ],
},
{
  question: "Which country is known as the Land of the Rising Sun?",
  answers: [
    { text: "China", correct: false },
    { text: "Japan", correct: true },
    { text: "Korea", correct: false },
    { text: "Thailand", correct: false },
  ],
},
{
  question: "How many continents are there on Earth?",
  answers: [
    { text: "5", correct: false },
    { text: "6", correct: false },
    { text: "7", correct: true },
    { text: "8", correct: false },
  ],
},
{
  question: "What is the boiling point of water (°C)?",
  answers: [
    { text: "90", correct: false },
    { text: "100", correct: true },
    { text: "110", correct: false },
    { text: "120", correct: false },
  ],
},
{
  question: "Which is the fastest land animal?",
  answers: [
    { text: "Lion", correct: false },
    { text: "Horse", correct: false },
    { text: "Cheetah", correct: true },
    { text: "Tiger", correct: false },
  ],
},
{
  question: "What does CPU stand for?",
  answers: [
    { text: "Central Processing Unit", correct: true },
    { text: "Computer Personal Unit", correct: false },
    { text: "Central Power Unit", correct: false },
    { text: "Control Processing Unit", correct: false },
  ],
},
{
  question: "Which planet is closest to the Sun?",
  answers: [
    { text: "Earth", correct: false },
    { text: "Venus", correct: false },
    { text: "Mercury", correct: true },
    { text: "Mars", correct: false },
  ],
},
{
  question: "Which shape has three sides?",
  answers: [
    { text: "Square", correct: false },
    { text: "Triangle", correct: true },
    { text: "Rectangle", correct: false },
    { text: "Circle", correct: false },
  ],
},
{
  question: "Which festival is known as the Festival of Lights?",
  answers: [
    { text: "Holi", correct: false },
    { text: "Diwali", correct: true },
    { text: "Eid", correct: false },
    { text: "Christmas", correct: false },
  ],
},
{
  question: "What is the freezing point of water (°C)?",
  answers: [
    { text: "0", correct: true },
    { text: "10", correct: false },
    { text: "32", correct: false },
    { text: "-10", correct: false },
  ],
},
{
  question: "Which device is used to input text?",
  answers: [
    { text: "Monitor", correct: false },
    { text: "Keyboard", correct: true },
    { text: "Printer", correct: false },
    { text: "Speaker", correct: false },
  ],
},
{
  question: "Which metal is liquid at room temperature?",
  answers: [
    { text: "Iron", correct: false },
    { text: "Mercury", correct: true },
    { text: "Aluminium", correct: false },
    { text: "Copper", correct: false },
  ],
},
{
  question: "How many hours are there in a day?",
  answers: [
    { text: "12", correct: false },
    { text: "18", correct: false },
    { text: "24", correct: true },
    { text: "36", correct: false },
  ],
},
{
  question: "Which part of the plant makes food?",
  answers: [
    { text: "Root", correct: false },
    { text: "Stem", correct: false },
    { text: "Leaf", correct: true },
    { text: "Flower", correct: false },
  ],
},
{
  question: "What does WWW stand for?",
  answers: [
    { text: "World Web Wide", correct: false },
    { text: "World Wide Web", correct: true },
    { text: "Wide World Web", correct: false },
    { text: "Web World Wide", correct: false },
  ],
},
{
  question: "Which instrument is used to measure temperature?",
  answers: [
    { text: "Barometer", correct: false },
    { text: "Thermometer", correct: true },
    { text: "Speedometer", correct: false },
    { text: "Hygrometer", correct: false },
  ],
}

];

let currentQuestionIndex = 0;
let score = 0;
let answerDisabled = false

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz(){
    // console.log("quiz started");
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
    
}

function showQuestion(){
    answerDisabled = false;

    const currentQuestion = quizQuestions[currentQuestionIndex]
    currentQuestionSpan.textContent = currentQuestionIndex + 1;

const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;

  answersContainer.innerHTML = "";

   currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    // what is dataset? it's a property of the button element that allows you to store custom data
    button.dataset.correct = answer.correct;
    button.addEventListener("click", selectAnswer);
    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  // optimization check
  if (answerDisabled) return;
  answerDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  // Here Array.from() is used to convert the NodeList returned by answersContainer.children into an array, this is because the NodeList is not an array and we need to use the forEach method
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;

  // check if there are more questions or if the quiz is over
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Perfect! You're a genius!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great job! You know your stuff!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! Try again to improve!";
  } else {
    resultMessage.textContent = "Keep studying! You'll get better!";
  }
}


function restartQuiz(){
    resultScreen.classList.remove("active");
    startQuiz();
    
}