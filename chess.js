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
console.log(board)
document.querySelector(".chess");
