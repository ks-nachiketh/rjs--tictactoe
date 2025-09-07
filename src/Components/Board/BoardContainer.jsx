import { useState } from "react";

const BoardContainer = ({ turn, setTurn, player1, player2 }) => {
  //  Board state
  const [board, setBoard] = useState([
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
  ]);

//   Get winner status
  const winStatus = winner(board);

  return (
    <div className="game-board-container">
      {winStatus == null ? (
        <GameBoard
          board={board}
          setBoard={setBoard}
          turn={turn}
          setTurn={setTurn}
        />
      ) : winStatus != "Draw" ? (
        <WinBoard
          board={board}
          setBoard={setBoard}
          player1={player1}
          player2={player2}
        />
      ) : (
        <DrawBoard setBoard={setBoard} />
      )}
    </div>
  );
};

export default BoardContainer;

/**
 * This component renders game board for win/ draw coditions
 *
 * @param {*} param0
 * @returns
 */
const GameBoard = ({ board, setBoard, turn, setTurn }) => {
  return (
    <>
      {/* Complete board */}
      {board.map((row, index) => {
        return (
          // Each row
          <BoardRow
            key={index}
            board={board}
            setBoard={setBoard}
            turn={turn}
            setTurn={setTurn}
            index={index}
            row={row}
          />
        );
      })}
    </>
  );
};

const WinBoard = ({ board, setBoard, player1, player2 }) => {
  return (
    <div className="winner-message-container">
      {/* Winner congragulations message */}
      <div className="winner-message">
        <label> Congratulations,</label>
      </div>

      {/* WInner name declarations */}
      <label className="winner">
        {winner(board) == "X" ? player1 : player2}
      </label>

      <ButtonReset setBoard={setBoard} />
    </div>
  );
};

/**
 * This Component adds Draw UI to the board
 *
 * @returns
 */
const DrawBoard = ({ setBoard }) => {
  return (
    <div className="winner-message-container">
      {/* Draw label */}
      <label className="winner-message ">DRAW</label>

      {/* Button to reset board */}
      <ButtonReset setBoard={setBoard} />
    </div>
  );
};

/**
 * This component adds Board row to the boaord
 *
 * @param {*} param0
 * @returns
 */
const BoardRow = ({ board, setBoard, turn, setTurn, row, index }) => {

  return (
    // Cell row
    <div key={index} className="cell-row">

      {/* Add a button for each element of the row */}
      {row.map((cell, idx) => {
        return (

          // Cells
          <button
            key={idx}
            className="cell"
            onClick={() =>
              handleCellClick(board, setBoard, turn, setTurn, index, idx)
            }
          >
            {cell}
          </button>
        );
      })}
    </div>
  );
};

/**
 * This function handles cell click
 *
 * @param {*} board
 * @param {*} setBoard
 * @param {*} turn
 * @param {*} setTurn
 * @param {*} row
 * @param {*} cell
 */
const handleCellClick = (board, setBoard, turn, setTurn, row, cell) => {
  // copy elements from prev board to new
  const newBoard = [...board];

  //   check for board condition and render x or o
  if (newBoard[row][cell] == "") {
    newBoard[row][cell] = turn ? "X" : "O";
    setBoard(newBoard);
    setTurn(!turn);
  }
};

/**
 * This component adds resetButton to the UI
 *
 * @returns
 */
const ButtonReset = ({ setBoard }) => {
  return (

    <button
      className="restart-game"
      onClick={() =>
        setBoard([
          ["", "", ""],
          ["", "", ""],
          ["", "", ""],
        ])
      }
    >
      Restart
    </button>
  );
};

/**
 * This function checks criteria for winner and returns X, O, Draw or null
 *
 * @param {*} board
 * @returns
 */
const winner = (board) => {
  let winner = null;

  // Rows
  for (let i = 0; i < 3; i++) {
    if (
      board[i][0] &&
      board[i][0] === board[i][1] &&
      board[i][1] === board[i][2]
    ) {
      winner = board[i][0];
    }
  }

  // Columns
  for (let i = 0; i < 3; i++) {
    if (
      board[0][i] &&
      board[0][i] === board[1][i] &&
      board[1][i] === board[2][i]
    ) {
      winner = board[0][i];
    }
  }

  // Diagonals
  if (
    board[0][0] &&
    board[0][0] === board[1][1] &&
    board[1][1] === board[2][2]
  ) {
    winner = board[0][0];
  }

  if (
    board[0][2] &&
    board[0][2] === board[1][1] &&
    board[1][1] === board[2][0]
  ) {
    winner = board[0][2];
  }

  // Draw check → only if no winner yet
  if (!winner) {
    const isDraw = board.every((row) => row.every((cell) => cell !== ""));
    if (isDraw) {
      winner = "Draw";
    }
  }

  return winner;
};
