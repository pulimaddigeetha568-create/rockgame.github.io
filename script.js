let userScore = 0;
let computerScore = 0;

// Load sounds
const winSound = new Audio('sounds/win.mp3');       // 🎉
const loseSound = new Audio('sounds/lose.mp3');     // 😢
const drawSound = new Audio('sounds/draw.mp3');     // 😐

function playGame(userChoice) {
    const choices = ['rock', 'paper', 'scissors'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    document.getElementById("userChoice").innerText = "You chose: " + userChoice;
    document.getElementById("computerChoice").innerText = "Computer chose: " + computerChoice;

    let result = "";

    if (userChoice === computerChoice) {
        result = "It's a Draw 😐";
        drawSound.play();
    } else if (
        (userChoice === 'rock' && computerChoice === 'scissors') ||
        (userChoice === 'paper' && computerChoice === 'rock') ||
        (userChoice === 'scissors' && computerChoice === 'paper')
    ) {
        result = "You Win 🎉";
        userScore++;
        winSound.play();
    } else {
        result = "You Lose 😢";
        computerScore++;
        loseSound.play();
    }

    document.getElementById("winner").innerText = result;
    document.getElementById("userScore").innerText = userScore;
    document.getElementById("computerScore").innerText = computerScore;
}

