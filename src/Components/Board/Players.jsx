import {useState} from 'react'

/**
 * This component adds Players to the visible board
 *
 * @returns
 */
const Players = ({ player1, setPlayer1, player2, setPlayer2, turn }) => {

  return (
    <div className="players-container">
      {/* Player 1 */}
      <Player
        player={player1}
        symbol={"x"}
        setPlayer={setPlayer1}
        className={turn ? "player-selected" : "player"}
      />

      {/* Player 2 */}
      <Player
        player={player2}
        symbol={"o"}
        setPlayer={setPlayer2}
        className={!turn ? "player-selected" : "player"}
      />
    </div>
  );
};

export default Players;

/**
 * This compoonent adds player element
 *
 * @param {*} player
 * @param {*} setPlayer
 * @param {*} symbol
 * @param {*} className
 * @returns
 */
const Player = ({ player, setPlayer, symbol, className }) => {

    // If mode is read only then just read name as it is else change it 
  const [readOnly, setReadOnly] = useState(true);

  return (

    <div className={className}>

        {/* Edit save option to edit name */}
      <EditSave readOnly={readOnly} setReadOnly={setReadOnly} />

        {/* Input Name */}
      <input
        // ClassName
        className="player-name"
        // input type text
        type="text"
        // value
        value={player}
        // Mode
        readOnly={readOnly}
        // Update value
        onChange={(e) => setPlayer(e.target.value)}
      />


        {/* Symbol : default */}
      <label className="symbol">{symbol}</label>


    </div>
  );
};

/**
 * This component adds Edit/Save button option
 *
 * @param {*} readOnly
 * @param {*} setReadOnly
 * @returns
 */
const EditSave = ({ readOnly, setReadOnly }) => {
  return (
    <button
      className={readOnly ? "button-edit" : "button-save"}
      onClick={() => setReadOnly(!readOnly)}
    >
      {!readOnly ? "save" : "edit"}
    </button>
  );
};
