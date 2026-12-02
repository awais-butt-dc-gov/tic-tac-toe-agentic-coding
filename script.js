const cells = Array.from(document.querySelectorAll(".board__cell"));
const status = document.querySelector("#game-status");
const restartButton = document.querySelector("#restart");
const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let board = Array(9).fill("");
let currentPlayer = "X";
let gameOver = false;

function finishGame(message) {
  gameOver = true;
  status.textContent = message;
  cells.forEach((cell) => {
    cell.disabled = true;
  });
  restartButton.focus();
}

function handleCellClick(event) {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);

  if (gameOver || board[index] || !Number.isInteger(index)) {
    return;
  }

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.dataset.mark = currentPlayer;
  const row = Math.floor(index / 3) + 1;
  const column = (index % 3) + 1;
  cell.setAttribute("aria-label", `Row ${row}, column ${column}, ${currentPlayer}`);
  cell.disabled = true;

  const hasWon = winningCombinations.some(([first, second, third]) =>
    board[first] === currentPlayer &&
    board[second] === currentPlayer &&
    board[third] === currentPlayer
  );

  if (hasWon) {
    finishGame(`${currentPlayer} wins!`);
    return;
  }

  if (board.every(Boolean)) {
    finishGame("It's a draw!");
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  status.textContent = `${currentPlayer}'s turn`;
}

function restartGame() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameOver = false;
  status.textContent = "X's turn";

  cells.forEach((cell, index) => {
    const row = Math.floor(index / 3) + 1;
    const column = (index % 3) + 1;
    cell.textContent = "";
    delete cell.dataset.mark;
    cell.setAttribute("aria-label", `Row ${row}, column ${column}, empty`);
    cell.disabled = false;
  });
}

cells.forEach((cell) => {
  cell.addEventListener("click", handleCellClick);
});
restartButton.addEventListener("click", restartGame);
