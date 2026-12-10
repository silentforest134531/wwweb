let board = [
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["","","","","","","",""]
];
let selected = null;
let hasSelection = false;
let turn = "w";
const backRank = ["R", "N", "B", "Q", "K", "B", "N", "R"];
board[0] = backRank.map(piece => "b" + piece);
board[7] = backRank.map(piece => "w" + piece);
board[1].fill("bP");
board[6].fill("wP");

const translation = {
  wK: "♔", wQ: "♕", wR: "♖", wB: "♗", wN: "♘", wP: "♙",
  bK: "♚", bQ: "♛", bR: "♜", bB: "♝", bN: "♞", bP: "♟",
  "": ""
};
function UpdateBoard() {
  const symbolBoard = board.map(row => row.map(cell => translation[cell] ?? "?"));
  const rows = document.querySelectorAll("table.chess tbody tr");
  symbolBoard.forEach((row, r) => {
    const cells = rows[r].querySelectorAll("td");
    row.forEach((cell, c) => {
      if (selected.keys(dict).length > 2) {
        selected = null;
        hasSelection = false;
        cells[c].classList.remove('selected')
      }
      cells[c].textContent = cell;
    });
  });
  if (selected) {
    hasSelection = true;
    const selectedSquare = rows[selected.row].querySelectorAll("td")[selected.column];
    selectedSquare.classList.add('selected');
  }
}
UpdateBoard()
const webBoard = document.querySelector("table.chess")
webBoard.addEventListener("click", (event) => {
  const cell = event.target.closest("td");
  const row = cell.parentElement.rowIndex;
  const shownRow = 8 - row;
  const column = cell.cellIndex;
  const shownColumn = 'abcdefgh'[column];
  const piece = board[row][column];
  selected = {row: row, column: column}
  UpdateBoard()
});
document.addEventListener("click", (event) => {
  if (!webBoard.contains(event.target)) {
    selected = null;
    hasSelection = false;
    UpdateBoard();
  }
});
