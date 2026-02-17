import { useState } from "react"
import Player from "./components/Player"
import GameBoard from "./components/GameBoard"
import Log from "./components/Log"

const initialGameboard = [
    [null, null, null],
    [null, null, null],
    [null, null, null]
]

function App() {
    const [currentPlayer, setCurrentPlayer] = useState("X");
    const [playerName, setPlayerName] = useState({
        X: "Player 1",
        O: "Player 2"
    });
    const [gameboard, setGameboard] = useState(initialGameboard);
    const [log, setLog] = useState([]);

    function handleNameChange(playerSymbol, newName) {
        setPlayerName(prevNames => ({
            ...prevNames,
            [playerSymbol]: newName
        }));
    }
    
     
    function handleCellClick(rowIndex, cellIndex) {
        if(gameboard[rowIndex][cellIndex] !== null) return;
        
        setGameboard(prevGameboard => {
            
            const newGameboard = [...prevGameboard.map(row => [...row])];
          
            newGameboard[rowIndex][cellIndex] = currentPlayer;
            return newGameboard;
        });
        setLog(prevLog => [...prevLog, `${playerName[currentPlayer]} ${currentPlayer} has made a move`]);
        setCurrentPlayer(prevPlayer => prevPlayer === "X" ? "O" : "X");
    }

 
    return (
        <main>
            <div id="game-container">
                <ol id="players" className="highlight-player">
                    <Player name={playerName.X} symbol="X" isActive={currentPlayer === "X"} onNameChange={handleNameChange}/>
                    <Player name={playerName.O} symbol="O" isActive={currentPlayer === "O"} onNameChange={handleNameChange}/>
                </ol>
                <GameBoard gameboard={gameboard} onCellClick={handleCellClick} />
            </div>
                <Log log={log} />

        </main>
    )
}

export default App
