

const choices = ["rock", "paper", "scissors"];

let userScore = 0;
let computerScore = 0;

const userScoreElement =
    document.getElementById("user-score");

const computerScoreElement =
    document.getElementById("computer-score");

const userChoiceElement =
    document.getElementById("user-choice");

const computerChoiceElement =
    document.getElementById("computer-choice");

const resultElement =
    document.getElementById("result");

const buttons =
    document.querySelectorAll(".choice");

const resetButton =
    document.getElementById("reset-button");


// Computer randomly selects a choice
function getComputerChoice() {

    const randomIndex =
        Math.floor(Math.random() * choices.length);

    return choices[randomIndex];
}


// Decide winner
function getWinner(user, computer) {

    if (user === computer) {
        return "draw";
    }

    if (
        (user === "rock" && computer === "scissors") ||
        (user === "paper" && computer === "rock") ||
        (user === "scissors" && computer === "paper")
    ) {
        return "win";
    }

    return "lose";
}


// Play game
function playGame(userChoice) {

    const computerChoice = getComputerChoice();

    const result = getWinner(
        userChoice,
        computerChoice
    );

    userChoiceElement.textContent = userChoice;
    computerChoiceElement.textContent = computerChoice;

    if (result === "win") {

        userScore++;

        resultElement.textContent = "🎉 You Win!";

    }

    else if (result === "lose") {

        computerScore++;

        resultElement.textContent = "😔 You Lose!";

    }

    else {

        resultElement.textContent = "🤝 It's a Draw!";

    }

    updateScore();
}


// Update scoreboard
function updateScore() {

    userScoreElement.textContent = userScore;

    computerScoreElement.textContent = computerScore;

}


// Choice buttons
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const userChoice = button.dataset.choice;

        playGame(userChoice);

    });

});


// Reset game
resetButton.addEventListener("click", () => {

    userScore = 0;
    computerScore = 0;

    updateScore();

    userChoiceElement.textContent = "-";

    computerChoiceElement.textContent = "-";

    resultElement.textContent = "Game Reset! Play Again!";

});



const tests = [
    ["rock", "rock", "draw"],
    ["rock", "paper", "lose"],
    ["rock", "scissors", "win"],
    ["paper", "rock", "win"],
    ["paper", "paper", "draw"],
    ["paper", "scissors", "lose"],
    ["scissors", "rock", "lose"],
    ["scissors", "paper", "win"],
    ["scissors", "scissors", "draw"]
];

tests.forEach(([user, computer, expected]) => {
    const actual = getWinner(user, computer);

    console.assert(
        actual === expected,
        `${user} vs ${computer}: expected ${expected}, got ${actual}`
    );
});

console.log("All 9 combinations checked!");

