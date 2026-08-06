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



function getHumanChoice () {
    const choice = prompt("Type rock, paper, or scissors: ").toLowerCase();
    return choice
}


let humanScore = 0;
let computerScore = 0;

function playRound(getComputerChoice, getHumanChoice) {
    const bot = getComputerChoice();
    const human = getHumanChoice();

    if (bot === human) {
        alert("Tie!!");
        
    } else if (
        human === "paper" && bot === "rock" ||
        human === "rock" && bot === "scissors" ||
        human === "scissors" && bot === "paper"
    ) {
        alert(`You Win!! ${human} beat ${bot}`)
        humanScore++
    }
    else {
        alert(`Computer Wins: ${bot} beat ${human}`);
        computerScore++
    }
}
playRound(getComputerChoice, getHumanChoice)
alert(`Computer: ${computerScore}  You: ${humanScore}`);

playRound(getComputerChoice, getHumanChoice)
alert(`Computer: ${computerScore}  You: ${humanScore}`);

playRound(getComputerChoice, getHumanChoice)
alert(`Computer: ${computerScore}  You: ${humanScore}`);

playRound(getComputerChoice, getHumanChoice)
alert(`Computer: ${computerScore}  You: ${humanScore}`);

playRound(getComputerChoice, getHumanChoice)
alert(`Computer: ${computerScore}  You: ${humanScore}`);
