const cells = document.querySelectorAll('[data-cell]');
const board = document.getElementById('board');
const restartBtn = document.getElementById('restartBtn');
const statusText = document.getElementById('status');

let currentPlayer = 'X';
let gameActive = true;

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];


function startGame() {
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('taken', 'X', 'O');
        cell.addEventListener('click', handleClick, { once: true });
    });
    currentPlayer = 'X';
    gameActive = true;
    statusText.textContent = `Player ${currentPlayer}'s turn`;
}


function handleClick(e) {
    const cell = e.target;

    if (!gameActive || cell.classList.contains('taken')) return;


    cell.textContent = currentPlayer;
    cell.classList.add('taken', currentPlayer);

    if (checkWin(currentPlayer)) {
        statusText.textContent = `🎉 Player ${currentPlayer} Wins!`;
        gameActive = false;
    } else if ([...cells].every(c => c.classList.contains('taken'))) {
        statusText.textContent = "🤝 It's a Draw!";
        gameActive = false;
    } else {

        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        statusText.textContent = `Player ${currentPlayer}'s turn`;
    }
}


function checkWin(player) {
    return winningCombinations.some(combination => {
        return combination.every(index => cells[index].textContent === player);
    });
}


restartBtn.addEventListener('click', startGame);


startGame();