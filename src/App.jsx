import { ClickProvider } from "./context/ClickContext";
import ClickStats from "./components/ClickStats";
import ClickHistory from "./components/ClickHistory";

function App() {
    return (
        <ClickProvider>
            <div className="container">
                <h1>Click Tracker</h1>

                <ClickStats />

                <ClickHistory />
            </div>
        </ClickProvider>
    );
}

export default App;