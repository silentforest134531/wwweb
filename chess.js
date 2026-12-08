let board = [
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["","","","","","","",""]
]
const backRank = ["R", "N", "B", "Q", "K", "B", "N", "R"]
board[0] = backRank.map(piece => "b" + piece)
board[7] = backRank.map(piece => "w" + piece)
board[1].fill("bP")
board[6].fill("wP")
document.querySelector("table.chess tbody tr");
board.forEach((row, r) => {
  row.forEach((cell, c) => {
    console.log(`${r}, ${c}: ${cell}`)
  });
});
    
