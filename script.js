function getComputerChoice () {
    let choice = Math.floor(Math.random() * 3) + 1;
    if (choice === 1) {
        choice = "rock";
    } else if (choice === 2) {
        choice = "paper";
    } else if (choice === 3) {
        choice = "scissors"
    }
    return choice;
}

console.log(getComputerChoice());



let humanScore = 0;
let computerScore = 0;

function playRound(human) {
    const bot = getComputerChoice();

    if (bot === human) {
        console.log("Tie!!");
        
    } else if (
        human === "paper" && bot === "rock" ||
        human === "rock" && bot === "scissors" ||
        human === "scissors" && bot === "paper"
    ) {
        console.log(`You Win!! ${human} beat ${bot}`);
        humanScore++
    }
    else {
        console.log(`Computer Wins: ${bot} beat ${human}`);
        computerScore++
    }
    updateScore()
    winner()
}

const rock = document.querySelector(".rock-btn")

rock.addEventListener("click", () => {
    playRound("rock")
    console.log(rock);
});

const paper = document.querySelector(".paper-btn");
paper.addEventListener("click", () => {
    playRound("paper")
});

const scissors = document.querySelector(".scissors-btn");
scissors.addEventListener("click", () => {
    playRound("scissors")
})

const body = document.querySelector("body")

const scores = document.createElement("div");
scores.classList.add("scores");

function updateScore () {
    scores.textContent = `Player: ${humanScore} Bot: ${computerScore}`;
};
updateScore();

function winner() {
    if (humanScore === 5) {
        alert(`Player Wins!!`)
    }else if (computerScore === 5) {
        alert(`You Lose Bot Wins.`)
    }
}

body.appendChild(scores);
