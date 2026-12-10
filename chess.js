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
  symbolBoard = board.map(row => row.map(cell => translation[cell] ?? "?"));

  const rows = document.querySelectorAll("table.chess tbody tr");
  symbolBoard.forEach((row, r) => {
    const cells = rows[r].querySelectorAll("td");
    row.forEach((cell, c) => {
      cells[c].textContent = cell;
    });
  });
}
UpdateBoard()
