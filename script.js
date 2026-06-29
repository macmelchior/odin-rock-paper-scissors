/*
Rock, Paper, Scissors algorithm:
1. GET user choice and store it in variable playerChoice
2. GENERATE computer's choice and store it in variable computerChoice
3. CREATE an object called winConditions with 3 key: value pairs describing win conditions
4. IF both inputs equal -> draw
5. ELSE IF winConditions[playerChoice] === computerChoice -> player wins
6. ELSE -> computer wins
7. DISPLAY who wins and DISPLAY current scores
*/

const winConditions = { 'rock': 'scissors', 'paper': 'rock', 'scissors': 'paper' }
const inputField = document.querySelector('select');
let playerScore = 0;
let computerScore = 0;

let playerChoice = '';

inputField.addEventListener('change', () => {
    const playerChoice = inputField.value.toLowerCase();
    const computerChoice = Object.keys(winConditions)[Math.floor(Math.random() * 3)];
    const result = getResult(playerChoice, computerChoice);
    addParagraphs(playerChoice, computerChoice, result);
    inputField.selectedIndex = 0;
})

function addParagraphs(player, computer, result) {
    const body = document.body;
    const playerPara = document.createElement('p');
    const computerPara = document.createElement('p');
    const resultPara = document.createElement('p');
    const scorePara = document.createElement('p');
    const divider = document.createElement('p');

    playerPara.textContent = `You chose: ${player}.`
    computerPara.textContent = `Computer chose: ${computer}.`
    resultPara.textContent = result;
    scorePara.textContent = `Player: ${playerScore}\nComputer: ${computerScore}`
    divider.textContent = '====================================================================='
    
    body.appendChild(playerPara);
    body.appendChild(computerPara);
    body.appendChild(resultPara);
    body.appendChild(scorePara);
    body.appendChild(divider);
}

function getResult(player, computer) {
    const result = ''
    if (player === computer) {
        return 'It is a draw.';
    }
    else if (winConditions[player] === computer) {
        playerScore++;
        return 'Player wins the round.';
    } else {
        computerScore++;
        return 'Computer wins the round.';
    }
}