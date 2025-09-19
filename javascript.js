const cells = document.querySelectorAll('[data-cell]');
const board = document.getElementById('board');
const statusText = document.getElementById('status');
const restartBtn = document.getElementById('restart');
const startBtn = document.getElementById('start');
const closeBtn = document.getElementById('close');

let currentPlayer = 'X';
let gameActive = false;

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

function handleClick(e) {
  if (!gameActive) return;

  const cell = e.target;
  if (cell.classList.contains('taken')) return;

  cell.textContent = currentPlayer;
  cell.classList.add('taken');

  if (checkWin(currentPlayer)) {
    statusText.textContent = `Player ${currentPlayer} Wins! 🎉`;
    gameActive = false;
    return;
  }

  if ([...cells].every(c => c.classList.contains('taken'))) {
    statusText.textContent = "It's a Draw! 🤝";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWin(player) {
  return winPatterns.some(pattern => {
    return pattern.every(index => cells[index].textContent === player);
  });
}

function restartGame() {
  cells.forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('taken');
  });
  currentPlayer = 'X';
  gameActive = true;
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function startGame() {
  board.style.display = 'grid';
  statusText.style.display = 'block';
  restartBtn.style.display = 'inline-block';
  startBtn.style.display = 'none';
  gameActive = true;
  restartGame();
}

function closeGame() {
  board.style.display = 'none';
  statusText.style.display = 'none';
  restartBtn.style.display = 'none';
  startBtn.style.display = 'inline-block';
  gameActive = false;
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
restartBtn.addEventListener('click', restartGame);
startBtn.addEventListener('click', startGame);
closeBtn.addEventListener('click', closeGame);
