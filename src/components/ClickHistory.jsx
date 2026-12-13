import { useContext } from "react";
import { ClickContext } from "../context/ClickContext";

function ClickHistory() {
    const { clicks } = useContext(ClickContext);

    return (
        <div className="history">
            <h2>Click History</h2>

            {clicks.length === 0 ? (
                <p>History is empty</p>
            ) : (
                clicks.map(click => (
                    <div className="click-item" key={click.id}>
                        <p>ID: {click.id}</p>
                        <p>Coordinates: X: {click.x}, Y: {click.y}</p>
                        <p>Time: {click.time}</p>
                    </div>
                ))
            )}
        </div>
    );
}

export default ClickHistory;