const socket = io();

const statusText = document.getElementById("status");
const resultText = document.getElementById("result");
const choicesText = document.getElementById("choices");
const scoreText = document.getElementById("score");

function sendChoice(choice) {
  socket.emit("choice", choice);
  statusText.innerText = "You chose " + choice + ". Waiting for other player...";
}

socket.on("players", (players) => {
  const count = Object.keys(players).length;

  if (count === 1) {
    statusText.innerText = "You are Player 1. Waiting for Player 2...";
  } else if (count === 2) {
    statusText.innerText = "Two players connected. Choose rock, paper, or scissors!";
  }

  let scores = Object.values(players)
    .map((p, index) => `Player ${index + 1}: ${p.score}`)
    .join(" | ");

  scoreText.innerText = scores;
});

socket.on("result", (data) => {
  resultText.innerText = data.result;

  const choices = Object.values(data.choices);
  choicesText.innerText = `Player 1 chose ${choices[0]} | Player 2 chose ${choices[1]}`;

  let scores = Object.values(data.players)
    .map((p, index) => `Player ${index + 1}: ${p.score}`)
    .join(" | ");

  scoreText.innerText = scores;
  statusText.innerText = "Choose again for next round!";
});

socket.on("message", (msg) => {
  statusText.innerText = msg;
});

socket.on("full", () => {
  statusText.innerText = "Game is full. Only 2 players allowed.";
});