import { useState } from "react";
import Card from "../Card/Card";
import "./Grid.css";

function Grid({ numbrerOfGrids }) {
  function isWinner(board, symbol) {
    if (board[0] == board[1] && board[1] == board[2] && board[2] == symbol)
      return symbol;
    if (board[3] == board[4] && board[4] == board[5] && board[5] == symbol)
      return symbol;
    if (board[6] == board[7] && board[7] == board[8] && board[8] == symbol)
      return symbol;

    if (board[0] == board[3] && board[3] == board[6] && board[3] == symbol)
      return symbol;
    if (board[1] == board[4] && board[4] == board[7] && board[4] == symbol)
      return symbol;
    if (board[2] == board[5] && board[5] == board[8] && board[5] == symbol)
      return symbol;

    if (board[0] == board[4] && board[8] == board[8] && board[4] == symbol)
      return symbol;
    if (board[2] == board[4] && board[6] == board[8] && board[4] == symbol)
      return symbol;

    return false;
  }

  const [turn, setTurn] = useState(true);
  const [board, setBoard] = useState(Array(numbrerOfGrids).fill(""));
  const [winner, setWinner] = useState(null);
  function play(index) {
    console.log("Moved Play", index);
    if (turn == true) {
      board[index] = "O";
    } else board[index] = "X";

    const Wineer = isWinner(board, turn ? "O" : "X");
    if (Wineer) {
      setWinner(Wineer);
    }
    setBoard([...board]);
    setTurn(!turn);
  }
  function reset() {
    setBoard(Array(numbrerOfGrids).fill(""));
    setWinner(null);
    setTurn(true);
  }

  return (
    <>
      {winner && (
        <>
          <h1 className="turn-up">Winner is {winner}</h1>
          <button className="reset" onClick={reset}>
            Restart
          </button>
        </>
      )}
      <h1 className="turn-highlight">Current Turn: {turn ? "O" : "X"}</h1>
      <div className="grid">
        {board.map((value, idx) => {
          return <Card onPlay={play} player={value} key={idx} index={idx} />;
        })}
      </div>
    </>
  );
}

export default Grid;
