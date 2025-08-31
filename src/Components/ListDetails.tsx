import {useEffect, useState} from "react";
import type {JSX} from "react";
import type {Item} from "../Interfaces/Item.ts";
import AddItemForm from "./AddItemForm";
import {Button, Checkbox, FormControlLabel, List, ListItem, IconButton, Box, Typography} from "@mui/material";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import {useWS} from "../Contexts/WSContext";
import * as ListsService from "../Services/ListService.ts";
import * as ItemsService from "../Services/ItemService.ts";
import DeleteIcon from '@mui/icons-material/Delete';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import type { ListDetailsProps } from "../Interfaces/ListDetailsProps.ts";


const ListDetails = ({selectedList, setSelectedList}: ListDetailsProps): JSX.Element => {
    const {ws, sendChangeList} = useWS();
    const [items, setItems] = useState<Item[]>([]);

    const goBack = () => {
        setSelectedList(null);
        sendChangeList(0);
    };

    const getItems = async () => {
        if (!selectedList) return;
        const data = await ItemsService.getAllItemsFromList(selectedList.id);
        setItems(data);
    };

    const deleteList = async () => {
        if (!window.confirm("Are you sure you want to delete this list?")) return;
        if (!selectedList) return;
        await ListsService.deleteList(selectedList.id);
        setSelectedList(null);
        sendChangeList(0);
    };

    const deleteCheckedItems = async () => {
        if (!selectedList) return;
        await ItemsService.deleteItems(selectedList.id, "DeleteCheckedItems");
    };

    const toggleChecked = async (item: Item) => {
        const updatedItem = {...item, isChecked: !item.isChecked};
        await ItemsService.updateItem(updatedItem);
    };

    const moveItem = async (index: number, direction: -1 | 1) => {
        const newIndex = index + direction;
        if (newIndex < 0 || newIndex >= items.length) return;

        const newItems = [...items].sort((a, b) => a.order - b.order);

        const updatedItemA = {...newItems[index], order: newItems[newIndex].order};
        const updatedItemB = {...newItems[newIndex], order: newItems[index].order};

        await ItemsService.updateItem(updatedItemA);
        await ItemsService.updateItem(updatedItemB);
    };

    useEffect(() => {
        if (!ws) return;
        ws.onmessage = (event) => {
            try {
                const message = JSON.parse(event.data);
                if (message.type === "items_updated") {
                    setItems(message.data);
                }
            } catch {
                console.log("Non-JSON message:", event.data);
            }
        };
    }, [ws]);

    useEffect(() => {
        getItems();
    }, [selectedList?.id]);

    return (
        <Box height="80%"
            sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                gap: 2,
            }}
        >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Typography variant="h4" sx={{ color: "white" }}>
                    {selectedList!.name}
                </Typography>
                <IconButton color="error" onClick={deleteList}>
                    <DeleteIcon />
                </IconButton>
            </Box>

            <Box sx={{ display: "flex", justifyContent: "space-between", width: "50%", }}>
                <Button variant="contained" onClick={goBack}>← Back</Button>
                <Button variant="contained" color="error" onClick={deleteCheckedItems}>
                    Delete checked items
                </Button>
            </Box>

            <Box sx={{
                width: "50%",
                height: "65vh",
                p: 2,
                gap: 2,
                backgroundColor: "#474545",
                borderRadius: 2,
                display: "flex",
                flexDirection: "column"
            }}>
                <Box sx={{ flex: 1, overflowY: "auto", display: "flex", justifyContent: "center" }}>
                    {items.length === 0 ? (
                        <Box sx={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center",
                            color: "#b2b2b2"
                        }}>
                            <CheckBoxIcon sx={{ fontSize: 80, mb: 2 }} />
                            <Typography variant="h6">List is empty</Typography>
                        </Box>
                    ) : (
                        <List sx={{
                            width: "98%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                        }}>
                            {items.sort((a, b) => a.order - b.order).map((item, idx) => (
                                <ListItem
                                    key={item.id}
                                    sx={{
                                        mb: 1,
                                        p: 1.5,
                                        backgroundColor: "#393939",
                                        color: "white",
                                        borderRadius: 2,
                                        cursor: "pointer",
                                        border: "none",
                                        transition: "all 0.2s ease",
                                        "&:hover": {backgroundColor: "#505050", transform: "scale(1.02)"},
                                    }}
                                >
                                    <FormControlLabel
                                        control={
                                            <Checkbox
                                                checked={item.isChecked}
                                                onChange={() => toggleChecked(item)}
                                                sx={{ color: "white", "&.Mui-checked": { color: "#1976d2" } }}
                                            />
                                        }
                                        label={item.name}
                                        sx={{ flex: 1, color: "white" }}
                                    />

                                    <Box>
                                        <IconButton size="small" onClick={() => moveItem(idx, -1)} disabled={idx === 0} sx={{ color: "white" }}>
                                            <ArrowUpwardIcon fontSize="small" />
                                        </IconButton>
                                        <IconButton size="small" onClick={() => moveItem(idx, 1)} disabled={idx === items.length - 1} sx={{ color: "white" }}>
                                            <ArrowDownwardIcon fontSize="small" />
                                        </IconButton>
                                    </Box>
                                </ListItem>
                            ))}
                        </List>
                    )}
                </Box>


                <AddItemForm listId={selectedList!.id} />

            </Box>
        </Box>
    );

}
export default ListDetails;