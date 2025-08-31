import { app, BrowserWindow } from "electron";
import path from "path";

app.on("ready", () => {
    const mainWindow = new BrowserWindow({
        width: 650,
        height: 700,
        minWidth: 650,
        minHeight: 700,
        title: "SyncLists",
        fullscreen: false,
        autoHideMenuBar: true,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false,
        },
    });

    mainWindow.maximize();

    mainWindow.loadFile(path.join(app.getAppPath(), "dist-react/index.html"));
});