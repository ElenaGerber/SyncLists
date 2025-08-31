import { createContext, useContext, useEffect, useState } from "react";
import type {WSContextType} from "../Interfaces/WSContextType.ts";



const WSContext = createContext<WSContextType>({
    ws: null,
    sendChangeList: () => {},
});

export function WSProvider({ children }: { children: React.ReactNode }) {
    const [ws, setWs] = useState<WebSocket | null>(null);

    useEffect(() => {
        if (ws) return;

        const socket = new WebSocket("ws://165.232.113.6:8080/ws");

        socket.onopen = () => console.log("Connected to WebSocket");
        socket.onclose = () => console.log("WebSocket closed");
        socket.onerror = (err) => console.error("WebSocket error:", err);

        setWs(socket);

        return () => socket.close();
    }, []);

    const sendChangeList = (ListId: number) => {
        if (!ws || ws.readyState !== WebSocket.OPEN) {
            console.warn("WebSocket not open yet");
            return;
        }
        ws.send(JSON.stringify({ Type: "change_list", ListId }));
    };

    return (
        <WSContext.Provider value={{ ws, sendChangeList: sendChangeList }}>
            {children}
        </WSContext.Provider>
    );
}

export const useWS = () => useContext(WSContext);
