import Header from '../Header/Header'
import Board from '../Board/Board'
import './Game.css'

/**
 * This component is main game component 
 */

const Game = () => {

    return (
        <div className='tic-tac-toe-game'>
            <Header />
            <Board />
        </div>
    )
}

export default Game;