import { Box, Typography } from "@mui/material";
import type {JSX} from "react";


const Navbar = () : JSX.Element =>{

    return (
        <Box
            sx={{
                height: "50px",
                width: "100%",
                boxSizing: "border-box",
                backgroundColor: "#222222",
                color: "white",
                display: "flex",
                alignItems:"center"
            }}
        >
            <Typography variant="h6" sx={{ ml:2}}>
                SyncLists
            </Typography>
        </Box>
    );
}

export default Navbar;
