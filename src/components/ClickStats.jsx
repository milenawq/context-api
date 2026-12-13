import { useContext } from "react";
import { ClickContext } from "../context/ClickContext";

function ClickStats() {
    const { clicks } = useContext(ClickContext);

    const lastClick = clicks[clicks.length - 1];

    return (
        <div className="stats">
            <h2>Click Statistics</h2>

            <p>Total clicks: {clicks.length}</p>

            {lastClick ? (
                <>
                    <p>X: {lastClick.x}</p>
                    <p>Y: {lastClick.y}</p>
                    <p>Last click: {lastClick.time}</p>
                </>
            ) : (
                <p>No clicks yet</p>
            )}
        </div>
    );
}

export default ClickStats;