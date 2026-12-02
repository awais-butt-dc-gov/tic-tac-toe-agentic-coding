# Tic-Tac-Toe Requirements

## Goal

Provide a simple, responsive Tic-Tac-Toe game playable in a web browser without installing dependencies.

## Functional requirements

- Display a 3-by-3 board with nine playable cells.
- Start with X and alternate turns between X and O after each valid move.
- Ignore attempts to play in an occupied cell.
- Detect wins across all three rows, all three columns, and both diagonals.
- Detect a draw when all cells are filled and neither player has won.
- Show the current turn and the final win or draw result.
- Prevent further moves after a game ends. Restart clears the board and starts a new game with X.

## Interface requirements

- Use semantic, keyboard-operable controls and announce status changes to assistive technology.
- Keep the layout clear and usable on narrow and wide viewports.
- Use only HTML, CSS, and vanilla JavaScript; opening `index.html` should start the game.
