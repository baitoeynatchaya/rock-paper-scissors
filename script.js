
function getComputerChoice() {
    let computerChoiceNumber = Math.floor(Math.random() * 3);
    console.log(computerChoiceNumber);

    if (computerChoiceNumber === 0) {
        return "Rock";
    }
    else if (computerChoiceNumber === 1) {
        return "Paper";
    }
    else {
        return "Scissors";
    }
}

function getHumanChoice() {
    let humanChoiceInput = prompt("Pleas choice the option you want:Rock,Paper or Scissors.");
    return humanChoiceInput;
}


function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    function playRound(computerChoice, humanChoice) {
        let lowerComputerChoice = computerChoice.toLowerCase();
        let lowerHumanChoice = humanChoice.toLowerCase();

        if (lowerComputerChoice === "scissors" && lowerHumanChoice === "paper") {
            computerScore++;
            console.log(`computer Win! ${computerChoice} win ${humanChoice}`)
        }
        else if (lowerComputerChoice === "rock" && lowerHumanChoice === "scissors") {
            computerScore++;
            console.log(`computer Win! ${computerChoice} win ${humanChoice}`)
        }
        else if (lowerComputerChoice === "paper" && lowerHumanChoice === "rock") {
            computerScore++;
            console.log(`computer Win! ${computerChoice} win ${humanChoice}`)
        }
        else if (lowerHumanChoice === "scissors" && lowerComputerChoice === "paper") {
            humanScore++;
            console.log(`human Win! ${humanChoice} win ${computerChoice}`)
        }
        else if (lowerHumanChoice === "rock" && lowerComputerChoice === "scissors") {
            humanScore++;
            console.log(`human Win! ${humanChoice} win ${computerChoice}`)
        }
        else if (lowerHumanChoice === "paper" && lowerComputerChoice === "rock") {
            humanScore++;
            console.log(`human Win! ${humanChoice} win ${computerChoice}`)
        }
        else if (lowerHumanChoice === lowerComputerChoice) {
            console.log(`draw! ${humanChoice} draw ${computerChoice}`)
        }
    }


    for (let i = 0; i < 5; i++) {
        let humanInput = getHumanChoice();
        let computerInput = getComputerChoice();
        playRound(computerInput, humanInput);
    }
    console.log("test");
    if (humanScore > computerScore) {
        console.log(`Human Win! ${humanScore} win ${computerScore}`)
    }
    else if (computerScore > humanScore) {
        console.log(`Computer Win! ${computerScore} win ${humanScore}`)
    }
    else {
        console.log(`Draw! ${computerScore} win ${humanScore}`)
    }

}
playGame();




