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
let destination = null;
let turn = "w";
let skipped = null;
let prevskip = null;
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
function block(delta, from, to) {
  const step = {row: Math.sign(delta.row), column: Math.sign(delta.column)}
  let cur = {row: from.row + step.row, column: from.column + step.column}
  while (cur.row !== to.row || cur.column !== to.column) {
    if (board[cur.row][cur.column] != "") return false;
    cur.row += step.row
    cur.column += step.column
  }
  return true;
}
function validMove(from, to) {
  const delta = {row: to.row - from.row, column: to.column - from.column}
  const dabs = {row: Math.abs(delta.row), column: Math.abs(delta.column)}
  const piece = board[from.row][from.column][1]
  if (delta.row === 0 && delta.column === 0) return false;
  switch(piece) {
    case "R":
      return (delta.row === 0 || delta.column === 0) && block(delta, from, to)
    case "B":
      return (dabs.row === dabs.column) && block(delta, from, to)
    case "N":
      return dabs.row * dabs.column === 2
    case "K":
      return Math.max(dabs.row, dabs.column) === 1
    case "Q":
      return ((delta.row === 0 || delta.column === 0) || (dabs.row === dabs.column)) && block(delta, from, to)
    case "P": {
      const direction = turn === "w" ? -1 : 1
      return (delta.column === 0 && board[to.row][to.column] === "" && block(delta, from, to) && (delta.row === direction || (delta.row === 2 * direction && from.row === (direction === -1 ? 6 : 1)))) || (dabs.row === dabs.column && delta.row === direction && (board[to.row][to.column] !== "" || (skipped && to.row === skipped.row && to.column === skipped.column)))
    }
  }
}
function UpdateBoard() {
  const symbolBoard = board.map(row => row.map(cell => translation[cell] ?? "?"));
  const rows = document.querySelectorAll("table.chess tbody tr");
  symbolBoard.forEach((row, r) => {
    const cells = rows[r].querySelectorAll("td");
    row.forEach((cell, c) => {
      cells[c].classList.remove('selected') 
      cells[c].textContent = cell;
    });
  });
  if (selected) {
    const selectedSquare = rows[selected.row].querySelectorAll("td")[selected.column];
    selectedSquare.classList.add('selected');
  }
}
UpdateBoard()
const webBoard = document.querySelector("table.chess")
webBoard.addEventListener("click", (event) => {
  const cell = event.target.closest("td");
  if (!cell) return;
  const row = cell.parentElement.rowIndex;
  const shownRow = 8 - row;
  const column = cell.cellIndex;
  const shownColumn = 'abcdefgh'[column];
  const piece = board[row][column];
  if (!selected) {
    if (!piece || piece[0] !== turn) return;
    selected = {row: row, column: column};
  } else if (!destination) {
    destination = {row: row, column: column};
    if (board[destination.row][destination.column][0] !== turn) {
      if (validMove(selected, destination)) {
        if (piece[1] === "P" && Math.abs(destination.row - selected.row) === 2) {
          skipped = {row: (selected.row + destination.row) / 2, column: destination.column}
        }
        if (skipped) {
          if (destination.row === skipped.row && destination.column === skipped.column) {
            board[2 * skipped.row - selected.row][skipped.column] = ""
          }
        }
        prevskip = skipped
        skipped = null
        board[destination.row][destination.column] = board[selected.row][selected.column]
        board[selected.row][selected.column] = ""
        selected = null;
        destination = null;
        turn = turn == "w" ? "b" : "w"
      } else {
        selected = null
        destination = null
      }
    } else {
      selected = destination
      destination = null
    }
  } else {
    selected = null;
    destination = null;
  }
  UpdateBoard()
});
document.addEventListener("click", (event) => {
  if (!webBoard.contains(event.target)) {
    selected = null;
    destination = null;
    UpdateBoard();
  }
});
