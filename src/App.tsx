import Navbar from "./Components/Navbar";
import ListSection from "./Components/ListSection.tsx";
import { Box } from "@mui/material";

function App() {
    return (
        <Box sx={{ display: "flex", flexDirection: "column", bgcolor: "#262626", height: "100vh", width: "100%" }}>
            <Navbar />
            <Box
                sx={{
                    flex:1,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "stretch",
                    width: "100%",
                }}
            >
                <ListSection />
            </Box>
        </Box>
    );
}


export default App;