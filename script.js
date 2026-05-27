function playGame(userChoice) {
  const choices = ["rock", "paper", "scissors"];

  const randomNumber = Math.floor(Math.random() * 3);
  const computerChoice = choices[randomNumber];

  let result = "";

  if (userChoice === computerChoice) {
    result = "It's a tie!";
  } 
  else if (
    userChoice === "rock" && computerChoice === "scissors" ||
    userChoice === "paper" && computerChoice === "rock" ||
    userChoice === "scissors" && computerChoice === "paper"
  ) {
    result = "You win!";
  } 
  else {
    result = "Computer wins!";
  }

  document.getElementById("result").innerText = result;
  document.getElementById("choices").innerText =
    "You chose " + userChoice + " | Computer chose " + computerChoice;
}