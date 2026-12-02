# Tic-Tac-Toe Design

## Structure

- `index.html` provides the page heading, live game status, 3-by-3 button grid, and Restart button.
- `styles.css` centers the game, styles the square board and cells, and adapts spacing and sizing for small screens.
- `script.js` owns the board state, current player, win/draw detection, and restart behavior.

## Interaction

- Each cell is a button with a row/column label. Empty cells can be activated by pointer or keyboard.
- A valid move writes the current player's mark and disables that cell.
- After each move, check the eight winning combinations. If none matches, check whether the board is full; otherwise switch turns.
- On a win or draw, announce the result in a polite live status region and disable all cells.
- Restart clears every mark, re-enables all cells, and restores X as the starting player.

## Accessibility and responsive layout

- Use a labeled board and descriptive cell names, visible keyboard focus, and sufficient contrast.
- Use a live status region for turn and result announcements.
- Build the board with CSS Grid and a responsive square sizing constraint so cells remain aligned on small screens.
