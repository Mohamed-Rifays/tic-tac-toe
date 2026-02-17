import { useState } from "react"

// const initialGameboard = [
//     [null, null, null],
//     [null, null, null],
//     [null, null, null]
// ]

export default function GameBoard({ gameboard, onCellClick }) {
    
    // const [gameboard, setGameboard] = useState(initialGameboard);
    

    // function handleCellClick(rowIndex, cellIndex) {
        
    //     setGameboard(prevGameboard => {
    //         console.log([...prevGameboard]);
            
    //         const newGameboard = [...prevGameboard.map(row => [...row])];
    //         console.log(newGameboard);
          
    //         newGameboard[rowIndex][cellIndex] = currentPlayer;
    //         return newGameboard;
    //     });
    //     onPlayerChange();
    // }

    return (
        <ol id="game-board">
            {gameboard.map((row, rowIndex) => (
                <li key={rowIndex} >
                    <ol>
                    {row.map((playerSymbol, cellIndex) => (
                        <li key={cellIndex} className="game-cell">
                        <button key={cellIndex} className="game-cell" onClick={() => onCellClick(rowIndex, cellIndex)}>
                            {playerSymbol}
                        </button>
                        </li>
                       
                    ))}
                    </ol> 
                </li>
            ))}
        </ol>
    )
}




