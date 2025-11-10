const choices = document.querySelectorAll(".choice");
const game = document.getElementById("game");
const result = document.getElementById("result");
const finalScreen = document.getElementById("final");
const userScoreEl = document.getElementById("user-score");
const compScoreEl = document.getElementById("computer-score");
const userPickEl = document.getElementById("user-pick");
const compPickEl = document.getElementById("computer-pick");
const messageEl = document.getElementById("result-message");
const nextBtn = document.getElementById("next");

let userScore = 0;
let compScore = 0;


window.onload = function () {
  const savedUserScore = localStorage.getItem("userScore");
  const savedCompScore = localStorage.getItem("compScore");
  if (savedUserScore !== null) userScore = parseInt(savedUserScore);
  if (savedCompScore !== null) compScore = parseInt(savedCompScore);

  userScoreEl.textContent = userScore;
  compScoreEl.textContent = compScore;
  nextBtn.classList.add("hide");
};


choices.forEach(choice => {
  choice.addEventListener("click", () => {
    const userChoice = choice.dataset.choice;
    playRound(userChoice);
  });
});


function playRound(userChoice) {
  const options = ["rock", "paper", "scissors"];
  const compChoice = options[Math.floor(Math.random() * 3)];

  game.classList.add("hide");
  result.classList.remove("hide");

  const resultStatus = getWinner(userChoice, compChoice);
  displayChoices(userChoice, compChoice, resultStatus);

  if (resultStatus === "win") {
    userScore++;
    messageEl.textContent = "YOU WIN AGAINST PC!";
    showCelebration();
    nextBtn.classList.remove("hide");
  } else if (resultStatus === "lose") {
    compScore++;
    messageEl.textContent = "YOU LOST AGAINST PC!";
    nextBtn.classList.add("hide");
  } else {
    messageEl.textContent = "TIE UP!";
    nextBtn.classList.add("hide");
  }

  userScoreEl.textContent = userScore;
  compScoreEl.textContent = compScore;

  localStorage.setItem("userScore", userScore);
  localStorage.setItem("compScore", compScore);
}


function getWinner(u, c) {
  if (u === c) return "tie";
  if (
    (u === "rock" && c === "scissors") ||
    (u === "paper" && c === "rock") ||
    (u === "scissors" && c === "paper")
  )
    return "win";
  return "lose";
}


function displayChoices(userChoice, compChoice, resultStatus) {
  if (resultStatus === "win") {
    
    userPickEl.innerHTML = `
      <div class="ellipse-win">
        <div class="ellipse layer1"></div>
        <div class="ellipse layer2"></div>
        <div class="ellipse layer3"></div>
        <img class="icon" src="${userChoice}.png" alt="${userChoice}" />
      </div>`;
    compPickEl.innerHTML = `<img src="${compChoice}.png" alt="${compChoice}">`;
  } else if (resultStatus === "lose") {
    
    userPickEl.innerHTML = `<img src="${userChoice}.png" alt="${userChoice}">`;
    compPickEl.innerHTML = `
      <div class="ellipse-win">
        <div class="ellipse layer1"></div>
        <div class="ellipse layer2"></div>
        <div class="ellipse layer3"></div>
        <img class="icon" src="${compChoice}.png" alt="${compChoice}" />
      </div>`;
  } else {
    
    userPickEl.innerHTML = `<img src="${userChoice}.png" alt="${userChoice}">`;
    compPickEl.innerHTML = `<img src="${compChoice}.png" alt="${compChoice}">`;
  }
}

document.getElementById("play-again").onclick = () => {
  result.classList.add("hide");
  game.classList.remove("hide");
  nextBtn.classList.add("hide");
};


nextBtn.onclick = () => showFinal();

document.getElementById("play-again-final").onclick = () => {
  finalScreen.classList.add("hide");
  game.classList.remove("hide");
  document.querySelector(".header").classList.remove("hide");
  userScoreEl.textContent = userScore;
  compScoreEl.textContent = compScore;
  localStorage.setItem("userScore", userScore);
  localStorage.setItem("compScore", compScore);
};

function showFinal() {
  result.classList.add("hide");
  game.classList.add("hide");
  document.querySelector(".header").classList.add("hide");
  finalScreen.classList.remove("hide");
  nextBtn.classList.add("hide");
}


const rulesBox = document.getElementById("rules-box");
document.getElementById("open-rules").onclick = () =>
  rulesBox.classList.remove("hide");
document.getElementById("close-rules").onclick = () =>
  rulesBox.classList.add("hide");


function showCelebration() {
  const winEffect = document.createElement("div");
  winEffect.classList.add("win-celebration");
  document.body.appendChild(winEffect);
  setTimeout(() => winEffect.remove(), 2000);
}
