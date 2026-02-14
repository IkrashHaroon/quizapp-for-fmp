// script.js
import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-auth.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";

// DOM Elements
const startBtn = document.querySelector('.start-btn');
const popupInfo = document.querySelector('.popup-info');
const exitBtn = document.querySelector('.exit-btn');
const continueBtn = document.querySelector('.continue-btn');
const main = document.querySelector('.main');
const quizSection = document.querySelector('.quiz-section');
const quizBox = document.querySelector('.quiz-box');
const nextBtn = document.querySelector('.next-btn');
const optionList = document.querySelector('.option-list');
const questionText = document.querySelector('.question-text');
const resultBox = document.querySelector('.result-box');
const tryAgainBtn = document.querySelector('.tryAgain-btn');
const goHomeBtn = document.querySelector('.goHome-btn');

let questionCount = 0;
let questionNumb = 1;
let userScore = 0;

// 🔐 PROTECT PAGE
onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "login.html";
  }
});

// START QUIZ
startBtn.onclick = () => {
  const user = auth.currentUser;
  if (!user) {
      alert("Please Login First!");
      window.location.href = "login.html";
      return;
  }
  popupInfo.classList.add('active');
  main.classList.add('active');
};

// EXIT
exitBtn.onclick = () => {
  popupInfo.classList.remove('active');
  main.classList.remove('active');
};

// CONTINUE
continueBtn.onclick = () => {
  popupInfo.classList.remove('active');
  main.classList.remove('active');
  quizSection.classList.add('active');
  quizBox.classList.add('active');

  questionCount = 0;
  questionNumb = 1;
  userScore = 0;

  showQuestions(questionCount);
  questionCounter(questionNumb);
  headerScore();
};

// TRY AGAIN
tryAgainBtn.onclick = () => {
  quizBox.classList.add('active');
  nextBtn.classList.add('active');
  resultBox.classList.remove('active');

  questionCount = 0;
  questionNumb = 1;
  userScore = 0;

  showQuestions(questionCount);
  questionCounter(questionNumb);
  headerScore();
};

// GO HOME
goHomeBtn.onclick = () => {
  quizSection.classList.remove('active');
  nextBtn.classList.remove('active');
  resultBox.classList.remove('active');

  questionCount = 0;
  questionNumb = 1;
  userScore = 0;

  showQuestions(questionCount);
  questionCounter(questionNumb);
  headerScore();
};

// NEXT QUESTION
nextBtn.onclick = () => {
    if (questionCount < questions.length - 1) {
        questionCount++;
        showQuestions(questionCount);

        questionNumb++;
        questionCounter(questionNumb);
        nextBtn.classList.remove('active');
    }
    else {
        showResultBox();
    }
};

// SHOW QUESTIONS
function showQuestions(index) {
  questionText.textContent =
    `${questions[index].numb}. ${questions[index].question}`;

  optionList.innerHTML = '';

  questions[index].options.forEach(optionText => {
    const option = document.createElement('div');
    option.className = 'option';
    option.innerHTML = `<span>${optionText}</span>`;
    optionList.appendChild(option);

    // ✅ Add event listener instead of onclick attribute
    option.addEventListener('click', () => optionSelected(option));
  });
}

// OPTION SELECTED
function optionSelected(answer) {
   let userAnswer = answer.textContent;
   let correctAnswer = questions[questionCount].answer; 
   let allOptions = optionList.children.length;

   if (userAnswer == correctAnswer) {
      answer.classList.add('correct');
      userScore += 1;
      headerScore();
   }
   else {
      answer.classList.add('incorrect');
      for (let i = 0; i < allOptions; i++) {
        if(optionList.children[i].textContent == correctAnswer) {
          optionList.children[i].classList.add('correct');
        }
      }
   }

   for (let i = 0; i < allOptions; i++) {
      optionList.children[i].classList.add('disabled');
   }

   nextBtn.classList.add('active');
}

// QUESTION COUNTER
function questionCounter(index) {
    const questionTotal = document.querySelector('.question-total');
    questionTotal.textContent = `${index} of ${questions.length} Questions`;
}

// HEADER SCORE
function headerScore() {
  const headerScoreText = document.querySelector('.header-score');
  headerScoreText.textContent = `Score: ${userScore} / ${questions.length}`;
}

// RESULT BOX
function showResultBox() {

  quizBox.classList.remove('active');
  resultBox.classList.add('active');

  const scoreText = document.querySelector('.score-text');
  scoreText.textContent = `Your Score ${userScore} out of ${questions.length}`;

  const circularProgress = document.querySelector('.circular-progress');
  const progressValue = document.querySelector('.progress-value');

  let progressStartValue = -1;
  let progressEndValue = (userScore / questions.length) * 100;
  let speed = 20;

  let progress = setInterval(() => {
    progressStartValue++;
    progressValue.textContent = `${progressStartValue}%`;
    circularProgress.style.background =
    `conic-gradient(#c40094 ${progressStartValue * 3.6}deg, rgba(255,255,255,.1)0deg)`;
    if (progressStartValue == progressEndValue) {
      clearInterval(progress);
    }
  }, speed);

  // 🔥 SAVE SCORE TO FIRESTORE
  const user = auth.currentUser;
  if (user) {
    addDoc(collection(db, "scores"), {
      uid: user.uid,
      email: user.email,
      score: userScore,
      total: questions.length,
      createdAt: serverTimestamp()
    });
  }
}
