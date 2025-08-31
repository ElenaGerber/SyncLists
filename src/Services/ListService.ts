import type {List} from "../Interfaces/List.ts";

export const getAllLists = async (): Promise<List[]> => {
    const res = await fetch(`http://165.232.113.6:8080/lists`);
    return res.json();
};

export const addList = async (name: string) => {
    if (!name.trim()) throw new Error("Name cannot be empty");

    const response = await fetch("http://165.232.113.6:8080/lists", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({Name: name}),
    });

    if (!response.ok) {
        throw new Error("Failed to add list");
    }

    return response.json();
};

export const deleteList = async (listId: number) => {
    await fetch(`http://165.232.113.6:8080/lists/${listId}`, { method: "DELETE" });
};
