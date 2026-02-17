import { useState } from "react";

export default function Player({ name, symbol, isActive, onNameChange }) {
    const [isEditing, setIsEditing] = useState(false);
    
    const [playerName, setPlayerName] = useState(name);

    function handleEditClick() {
        setIsEditing(prev => !prev);
    }

    function handleSaveClick() {
        setIsEditing(false);
        onNameChange(symbol, playerName);
    }

        
    

    function handleNameChange(event) {
        setPlayerName(event.target.value);
    }
    return (
        <li className={`player ${isActive ? "active" : ""}`}>
            <span className="player-info">
                {!isEditing && <span className="player-name">{playerName}</span>}
                {isEditing && (
                    <input
                        type="text"
                        defaultValue={playerName} 
                        required
                        onChange={handleNameChange}
                    />)}<span className="player-symbol">{symbol}</span>
            </span>
          <button onClick={handleEditClick}>{isEditing ? "Cancel" : "Edit"}</button>
           <button onClick={handleSaveClick}>{isEditing ? "Save" : ""}</button>
        </li>


    )
}   