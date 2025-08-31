export interface WSContextType {
    ws: WebSocket | null;
    sendChangeList: (listId: number) => void;
}