import {useState} from "react";
import type {JSX} from "react";
import {Box, Button, TextField} from "@mui/material";
import { addItem } from "../Services/ItemService.ts";
import type {AddItemFormProps} from "../Interfaces/AddItemFormProps.ts";



const AddItemForm = ({listId}: AddItemFormProps) : JSX.Element =>{

    const [name, setName] = useState("");
    const [error, setError] = useState(false);


    const handleAdd = async () => {
        if (!name.trim()) {
            setError(true);
            return;
        }

        setError(false);

        try {
            await addItem(name, listId);
            setName("");
        } catch (error) {
            console.error(error);
            alert(error instanceof Error ? error.message : "Error adding item");
        }
    };

    return (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1, width: "100%" }}>
            <TextField
                fullWidth
                label="New Item"
                variant="filled"
                size="small"
                value={name}
                onChange={(e) => {
                    setName(e.target.value);
                    if (error && e.target.value.trim() !== "") setError(false);
                }}
                error={error}
                helperText={error ? "Bitte einen Namen eingeben" : ""}
                sx={{
                    "& .MuiFilledInput-root": {
                        backgroundColor: "#ffffff",
                        "&:hover": {
                            backgroundColor: "#dadae0"
                        },
                        "&.Mui-focused": {
                            backgroundColor: "#ffffff",
                        },
                    },
                }}
            />
            <Button
                variant="contained"
                color="primary"
                onClick={handleAdd}
                fullWidth
                >
                Add Item
            </Button>
        </Box>
    );
}

export default AddItemForm;
