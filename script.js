function getComputerChoice () {
    return Math.floor(Math.random() * 3) + 1;
}


function getHumanChoice () {
    const choice = prompt("Type rock, paper, or scissor: ").toLowerCase();
    let humanMove = 0;
    if (choice == "rock") {
        humanMove = 1;
    } else if (choice == "paper") {
        humanMove = 2;
    } else if (choice == "scissor" || choice == "scissors") {
        humanMove = 3
    } 
    return humanMove
}


let humanScore = 0;
let computerScore = 0;

function playRound(getComputerChoice, getHumanChoice) {
    const bot = getComputerChoice();
    const human = getHumanChoice();

    const rock = 1;
    const paper = 2;
    const scissor = 3;

    if (bot === human) {
        alert("Tie!!");
        
    } else if (
    (human === rock && bot === scissor) ||
    (human === paper && bot === rock) ||
    (human === scissor && bot === paper)
    ) {
        alert("You Win!!")
        humanScore++
    }
    else {
        alert(`Computer Wins: `);
        computerScore++
    }
}

console.log(playRound(getComputerChoice, getHumanChoice))