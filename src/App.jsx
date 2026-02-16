import { useState } from "react"
import Player from "./components/Player"
import GameBoard from "./components/GameBoard"
function App() {
    const [currentPlayer, setCurrentPlayer] = useState("X");

    function handlePlayerChange() {
        //if a state update depends on the previous state, we should use the callback form of the state setter function to ensure that we are working with the most up-to-date state value.
        setCurrentPlayer(prevPlayer => prevPlayer === "X" ? "O" : "X");
    }

    return (
        <main>
            <div id="game-container">
                <ol id="players" className="highlight-player">
                    <Player name="Player 1" symbol="X" isActive={currentPlayer === "X"} />
                    <Player name="Player 2" symbol="O" isActive={currentPlayer === "O"} />
                </ol>
                <GameBoard onPlayerChange={handlePlayerChange} currentPlayer={currentPlayer} />

            </div>
        </main>
    )
}

export default App
