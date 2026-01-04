// DOM MANUPULATION

// Selecting our DOM Elements by using querySelector
const againBtn = document.querySelector('.again');
const checkBtn = document.querySelector('.check');
const messageEl = document.querySelector('.message');
const scoreEl = document.querySelector('.score');
const highScore = document.querySelector('.highscore');

// console.log(againBtn, checkBtn, messageEl, scoreEl, highScore);
// let secretNumber = Math.trunc(Math.random() * 20) + 1;

// Setp 1: Generat a new secret number
let secreNumber = Math.trunc(Math.random() * 20) + 1;
console.log(secreNumber);

checkBtn.addEventListener('click', onCheckList);

function onCheckList() {
  // Get the user guess number
  const guess = document.querySelector('.guess');
  const guessValue = +guess.value;
  console.log(typeof secreNumber, typeof guessValue);
  console.log(guessValue, secreNumber);

  if (guessValue != secreNumber) {
    scoreEl.textContent = scoreEl.textContent - 1;
  }
}
