import {useEffect, useState} from "react";
import type {JSX} from "react";
import AddListForm from "./AddListForm";
import type {List} from "../Interfaces/List.ts";
import {Box, List as MUIList, ListItem, ListItemText, Typography} from "@mui/material";
import {useWS} from "../Contexts/WSContext";
import ListIcon from '@mui/icons-material/List';
import * as ListsService from "../Services/ListService.ts";
import type {ListsOverviewProps} from "../Interfaces/ListsOverviewProps.ts";


const ListsOverview = ({setSelectedList}: ListsOverviewProps): JSX.Element => {
    const {ws, sendChangeList} = useWS();
    const [lists, setLists] = useState<List[]>([]);

    const selectList = (list: List) => {
        setSelectedList(list);
        sendChangeList(list.id);
    };

    const getLists = async () => {
        const data = await ListsService.getAllLists();
        setLists(data);
    };

    useEffect(() => {
        if (!ws) return;
        ws.onmessage = (event) => {
            try {
                const message = JSON.parse(event.data);
                if (message.type === "lists_updated") {
                    setLists(message.data);
                }
            } catch {
                console.log("Non-JSON message:", event.data);
            }
        };
    }, [ws]);

    useEffect(() => {
        getLists();
    }, []);

    return (
        <Box height="90%" sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            gap:2,
        }}>

            <Typography variant="h4" sx={{color: "white"}}>
                Lists
            </Typography>

            <Box sx={{
                width: "50%",
                height: "70vh",
                p: 2,
                gap: 2,
                backgroundColor: "#474545",
                borderRadius: 2,
                display: "flex",
                flexDirection: "column"
            }}>
                <Box sx={{flex: 1, overflowY: "auto",  display: "flex", justifyContent:"center"}}>
                    {lists.length === 0 ? (
                        <Box sx={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center",
                            color: "#b2b2b2"
                        }}>
                            <ListIcon sx={{fontSize: 100, mb: 2}}/>
                            <Typography variant="h6">No lists available</Typography>
                        </Box>
                    ) : (
                        <MUIList sx={{
                            width: "98%", display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                        }}>
                            {lists.map(list => (
                                <ListItem
                                    key={list.id}
                                    component="button"
                                    onClick={() => selectList(list)}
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
                                    <ListItemText primary={list.name}/>
                                </ListItem>
                            ))}
                        </MUIList>
                    )}
                </Box>
                <AddListForm/>

            </Box>
        </Box>

    );

}

export default ListsOverview;
