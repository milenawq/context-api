import { createContext, useState, useEffect } from "react";

export const ClickContext = createContext();

export function ClickProvider({ children }) {
    const [clicks, setClicks] = useState(() => {
        const savedClicks = localStorage.getItem("clicks");
        return savedClicks ? JSON.parse(savedClicks) : [];
    });

    useEffect(() => {
        function handleClick(event) {
            const newClick = {
                id: Date.now() + Math.random(),
                x: event.clientX,
                y: event.clientY,
                time: new Date().toLocaleTimeString()
            };

            setClicks(prev => [...prev, newClick]);
        }

        document.addEventListener("click", handleClick);

        return () => {
            document.removeEventListener("click", handleClick);
        };
    }, []);

    useEffect(() => {
        localStorage.setItem("clicks", JSON.stringify(clicks));
    }, [clicks]);

    useEffect(() => {
        if (clicks.length === 0) return;

        const timer = setTimeout(() => {
            setClicks([]);
        }, 30000);

        return () => clearTimeout(timer);
    }, [clicks]);

    return (
        <ClickContext.Provider value={{ clicks }}>
            {children}
        </ClickContext.Provider>
    );
}
