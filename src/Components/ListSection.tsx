import ListsOverview from "./ListsOverview.tsx";
import ListDetails from "./ListDetails.tsx";
import {Box} from "@mui/material";
import {useState} from "react";
import type {JSX} from "react";
import type {List} from "../Interfaces/List.ts";


const ListSection= () : JSX.Element =>{
    const [selectedList, setSelectedList]= useState<List | null>(null);

    return (
        <Box sx={{width:"100%", height:"100%", display:"flex", justifyContent:"center", alignItems:"center"}}>
            {selectedList !== null ? (
                <ListDetails
                    selectedList={selectedList}
                    setSelectedList={setSelectedList}
                />
            ) : (
                <ListsOverview
                    setSelectedList={setSelectedList}
                />
            )}
        </Box>
    );
}

export default ListSection;
