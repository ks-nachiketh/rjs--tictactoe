// react hooks
import { useState } from "react";

// models
import Container from "./Container";
import Players from "./Players";
import BoardContainer from "./BoardContainer";

// css
import "./css/Board.css";



/**
 * Game logic 
    
 * player 1, player 2 


 * Turn to vaidate whose turn
 
 
 *   three state variables
            1) Player State 
            2) Turn state
            3) Board State

 *  Default player : Player 1
 *   
 * 
 * handleClick Function
 *          1) When clicked, will recieve cell position index 
 *          
 *          2) will check board it already has value if no value then update else dont update
 *          3) newBoard = [...Board]
 *          5) newBoard [cell] = checkTurn ? 'X':'O'
 *          4) setBoard(newBoard)
 *          6) setTurn(false)
 * 
 

 * checkWinner 
 *      1) winnerPattern = [
 *                          # Horizontal match
 *                          [0,1,2], [3,4,5], [6,7,8],   
 *                          
 *                          #Verticle match
 *                          [0,3,6], [1,4,7], [2,5,8],
 * 
 *                          # Diagonal match
 *                          [0,4,8], [2,4,6]
 *                          ]
 *      2) for i in board:
 *              if i in winner pattern , send signal as winner 
 * 
 * 
 * 
 *  on click the cell => 
 *      1) check turn
 *      2) update board details
 *              1) Check if winner decided yet ( comparing with winner array)
 *              1) Get Cell index and update particular board index
 *              1) Get previous board data and update with new added data
 */

const Board = () => {

  // Player details
  const [player1, setPlayer1] = useState("Player 1");
  const [player2, setPlayer2] = useState("Player 2");

  // considering true as player 1 and false as player 2
  const [turn, setTurn] = useState(true);

  // elements array
  return (
    <Container Element="div" className="board-background">

      <Players
        player1={player1}
        setPlayer1={setPlayer1}
        player2={player2}
        setPlayer2={setPlayer2}
        turn={turn}
      />

      <BoardContainer
        turn={turn}
        setTurn={setTurn}
        player1={player1}
        player2={player2}
      />

    </Container>
  );
};

export default Board;
