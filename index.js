const rock = document.getElementById("rock");
const paper = document.getElementById("paper");
const scissors = document.getElementById("scissors");
const result = document.getElementById("result");
const scoreText = document.getElementById("score-text");
const computerScore = document.getElementById("comp-score-text");
const computerChoiceText = document.getElementById("computer-choice");
const userChoiceText = document.getElementById("user-choice");

const choices = ["rock", "paper", "scissors"];
let userPoints = 0;
let computerPoints = 0;

function play(userChoice) {
    result.classList.remove("greenText", "redText");
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    if (userChoice == computerChoice) {
        result.textContent = "It's a tie!";
    } else {
        switch (computerChoice) {
            case "rock": {
                result.textContent = userChoice === "paper" ? "You win!" : "Computer wins!";
                break;
            }
            case "paper": {
                result.textContent = userChoice === "scissors" ? "You win!" : "Computer wins!";
                break;
            }
            case "scissors": {
                result.textContent = userChoice === "rock" ? "You win!" : "Computer wins!";
                break;
            }
        }
    }
    computerChoiceText.textContent = computerChoice;
    userChoiceText.textContent = userChoice;

    if (result.textContent === "You win!") {
        userPoints++;
        scoreText.textContent = userPoints;
        result.classList.add("greenText");
    } else if (result.textContent === "Computer wins!") {
        computerPoints++;
        computerScore.textContent = computerPoints;
        result.classList.add("redText");
    }
}