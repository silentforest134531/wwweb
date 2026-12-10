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
      cells[c].textContent = cell;
    });
  });
}
UpdateBoard()
const webBoard = document.querySelector("table.chess")
webBoard.addEventListener("click", (event) => {
  const cell = event.target.closest("td")
  const row = cell.parentElement.rowIndex + 1
  const col = cell.cellIndex + 1
  const piece = board[row - 1][col - 1]
  const columns = ["a","b","c","d","e","f","g","h"]
  const letterCol = columns[col]
  const shownRow = 9 - row;
  alert(`Clicked ${piece} at ${letterCol}${shownRow}`)
});
