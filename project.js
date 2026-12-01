// 1. THE QUESTIONS (a list of objects)
const questions = [
  {
    text: "Which is the largest rainforest in the world?",
    answers: ["Congo", "Amazon", "Daintree", "Sumatra"],
    correct: 1
  },
  {
    text: "Which is the largest ocean?",
    answers: ["Atlantic", "Indian", "Pacific", "Arctic"],
    correct: 2
  }
];

// 2. VARIABLES THAT CHANGE (let)
let currentIndex = 0; // which question we are on
let score = 0;        // how many correct answers
let answered = false; // has the user already picked an answer?

// 3. FIND ELEMENTS ON THE PAGE
const questionEl = document.getElementById("question");
const buttons = document.querySelectorAll(".btn");
const nextBtn = document.getElementById("next-btn");

// 4. SHOW THE CURRENT QUESTION
function showQuestion() {
  answered = false;
  const q = questions[currentIndex];
  questionEl.textContent = q.text;

  buttons.forEach((button, i) => {
    button.textContent = q.answers[i];
    button.style.background = ""; // remove old colors
  });
}

// 5. CHECK THE CLICKED ANSWER
function checkAnswer(i) {
  if (answered) return; // ignore extra clicks
  answered = true;

  const q = questions[currentIndex];

  if (i === q.correct) {
    buttons[i].style.background = "lightgreen";
    score++; // add 1 to score
  } else {
    buttons[i].style.background = "salmon";
    buttons[q.correct].style.background = "lightgreen";
  }
}

// 6. MAKE EACH ANSWER BUTTON CLICKABLE
buttons.forEach((button, i) => {
  button.addEventListener("click", () => {
    checkAnswer(i);
  });
});

// 7. NEXT BUTTON
nextBtn.addEventListener("click", () => {
  currentIndex++; // go to next question

  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    questionEl.textContent = "Quiz finished! Score: " + score + " / " + questions.length;
    buttons.forEach((button) => {
      button.style.display = "none"; // hide answer buttons
    });
    nextBtn.style.display = "none";
  }
});

// 8. START THE QUIZ
showQuestion();