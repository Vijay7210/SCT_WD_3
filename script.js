let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = false;
let mode = "";

const statusText = document.getElementById("status");
const cells = document.querySelectorAll(".cell");

const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
];

function setMode(selectedMode) {
    mode = selectedMode;
    resetGame();
    gameActive = true;
    statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function makeMove(index) {
    if (!gameActive || board[index] !== "") return;

    board[index] = currentPlayer;
    cells[index].textContent = currentPlayer;

    if (checkWin()) {
    statusText.textContent = `🎉 Player ${currentPlayer} wins! 🎉`;
    gameActive = false;
    celebrate();   // 🎊 PARTY EFFECT
    return;
    }

    if (board.every(cell => cell !== "")) {
        statusText.textContent = "It's a Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s turn`;

    if (mode === "cpu" && currentPlayer === "O") {
        setTimeout(computerMove, 500);
    }
}

function computerMove() {
    let emptyCells = board
        .map((val, idx) => val === "" ? idx : null)
        .filter(val => val !== null);

    let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    makeMove(randomIndex);
}

function checkWin() {
    return winPatterns.some(pattern =>
        pattern.every(index => board[index] === currentPlayer)
    );
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = mode !== "";
    cells.forEach(cell => cell.textContent = "");
    statusText.textContent = mode ? "Player X's turn" : "Choose a mode to start";
}
function celebrate() {
    const container = document.getElementById("confetti-container");
    container.innerHTML = "";

    const colors = ["#ff0", "#0f0", "#0ff", "#f0f", "#ff5722", "#2196f3"];

    for (let i = 0; i < 120; i++) {
        const confetti = document.createElement("div");
        confetti.classList.add("confetti");

        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.animationDuration = (Math.random() * 2 + 2) + "s";
        confetti.style.width = Math.random() * 6 + 6 + "px";
        confetti.style.height = Math.random() * 10 + 8 + "px";

        container.appendChild(confetti);
    }

    // Remove confetti after 4 seconds
    setTimeout(() => {
        container.innerHTML = "";
    }, 4000);
}
