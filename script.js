const choices = document.querySelectorAll('.choice');
const game = document.getElementById('game');
const result = document.getElementById('result');
const finalScreen = document.getElementById('final');
const userScoreEl = document.getElementById('user-score');
const compScoreEl = document.getElementById('computer-score');
const userPickEl = document.getElementById('user-pick');
const compPickEl = document.getElementById('computer-pick');
const messageEl = document.getElementById('result-message');

let userScore = 0, compScore = 0;

choices.forEach(c => {
  c.addEventListener('click', () => {
    const userChoice = c.dataset.choice;
    playRound(userChoice);
  });
});

function playRound(userChoice) {
  const options = ['rock', 'paper', 'scissors'];
  const compChoice = options[Math.floor(Math.random() * 3)];
  game.classList.add('hide');
  result.classList.remove('hide');
  displayChoices(userChoice, compChoice);
  const res = getWinner(userChoice, compChoice);
  if (res === 'win') {
    userScore++;
    messageEl.textContent = 'YOU WIN AGAINST PC';
    userPickEl.querySelector('img').classList.add('glow');
  } else if (res === 'lose') {
    compScore++;
    messageEl.textContent = 'YOU LOST AGAINST PC';
    compPickEl.querySelector('img').classList.add('glow');
  } else {
    messageEl.textContent = 'TIE UP';
  }
  userScoreEl.textContent = userScore;
  compScoreEl.textContent = compScore;
  if (userScore >= 15) { showFinal(); }
}

function getWinner(u, c) {
  if (u === c) return 'tie';
  if ((u === 'rock' && c === 'scissors') ||
      (u === 'paper' && c === 'rock') ||
      (u === 'scissors' && c === 'paper')) return 'win';
  return 'lose';
}

function displayChoices(u, c) {
  userPickEl.innerHTML = `<img src="${u}.png" alt="${u}">`;
  compPickEl.innerHTML = `<img src="${c}.png" alt="${c}">`;
}

document.getElementById('play-again').onclick = () => {
  result.classList.add('hide');
  game.classList.remove('hide');
  document.querySelectorAll('.glow').forEach(el => el.classList.remove('glow'));
};
document.getElementById('next').onclick = () => { showFinal(); };
document.getElementById('play-again-final').onclick = () => {
  finalScreen.classList.add('hide');
  game.classList.remove('hide');
  userScore = 0; compScore = 0;
  userScoreEl.textContent = 0; compScoreEl.textContent = 0;
};

function showFinal() {
  result.classList.add('hide');
  finalScreen.classList.remove('hide');
}

const rulesBox = document.getElementById('rules-box');
document.getElementById('open-rules').onclick = () => rulesBox.classList.remove('hide');
document.getElementById('close-rules').onclick = () => rulesBox.classList.add('hide');
