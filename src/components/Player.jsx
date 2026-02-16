import { useState } from "react";

export default function Player({ name, symbol, isActive }) {
    const [isEditing, setIsEditing] = useState(false);
    
    const [playerName, setPlayerName] = useState(name);

    function handleEditClick() {
        setIsEditing(editing => !editing);
    }

    // function handleSaveClick() {
    //     setIsEditing(false);
    // }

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
           <button onClick={handleEditClick}>{isEditing ? "save" : "Edit"}</button>
        </li>


    )
}   