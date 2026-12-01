const questions = [
{
  text: "Which planet is closest to the Sun?",
  answers: ["Mercury", "Venus", "Earth", "Mars"],
  correct: 0
},
{
  text: "How many continents are there on Earth?",
  answers: ["5", "6", "7", "8"],
  correct: 2
},
{
  text: "Which is the largest hot desert in the world?",
  answers: ["Gobi", "Sahara", "Kalahari", "Thar"],
  correct: 1
},
{
  text: "Which is the highest mountain above sea level?",
  answers: ["K2", "Kangchenjunga", "Lhotse", "Mount Everest"],
  correct: 3
},
{
  text: "Which is the largest animal on Earth?",
  answers: ["African elephant", "Blue whale", "Giraffe", "Great white shark"],
  correct: 1
}
];


let currentIndex = 0; 
let score = 0;        
let answered = false; 


const questionEl = document.getElementById("question");
const buttons = document.querySelectorAll(".btn");
const nextBtn = document.getElementById("next-btn");

function showQuestion() {
  answered = false;
  nextBtn.style.display="none";
  const q = questions[currentIndex];
  questionEl.textContent = q.text;

  buttons.forEach((button, i) => {
    button.textContent = q.answers[i];
    button.style.background = ""; 
  });
}


function checkAnswer(i) {
  if (answered) return; 
  answered = true;

  const q = questions[currentIndex];

  if (i === q.correct) {
    buttons[i].style.background = "lightgreen";
    score++; 
  } else {
    buttons[i].style.background = "salmon";
    buttons[q.correct].style.background = "lightgreen";
  }
  nextBtn.style.display="block";
}
buttons.forEach((button, i) => {
  button.addEventListener("click", () => {
    checkAnswer(i);
  });
});


nextBtn.addEventListener("click", () => {
  currentIndex++; 

  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    questionEl.textContent = "Quiz finished! Score: " + score + " / " + questions.length;
    buttons.forEach((button) => {
      button.style.display = "none";
    });
    nextBtn.style.display = "none";
  }
});


showQuestion();
