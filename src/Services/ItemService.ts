import type { Item } from "../Interfaces/Item.ts";

export const getAllItemsFromList = async (listId: number): Promise<Item[]> => {
    const res = await fetch(`http://165.232.113.6:8080/lists/${listId}/items`);
    return res.json();
};

export const addItem = async (name: string, listId: number) => {
    if (!name.trim()) throw new Error("Name cannot be empty");

    const response = await fetch("http://165.232.113.6:8080/items", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({Name: name, ListId: listId}),
    });

    if (!response.ok) {
        throw new Error("Failed to add item");
    }

    return response.json();
};


export const updateItem = async (item: Item) => {
    const res = await fetch(`http://165.232.113.6:8080/items/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
    });

    if (!res.ok) throw new Error("Failed to update item");

    return item;
};

export const deleteItems = async (listId: number, action: string) => {
    await fetch(`http://165.232.113.6:8080/lists/${listId}/items`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ Action: action }),
    });
};
