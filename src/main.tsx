import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import {WSProvider} from "./Contexts/WSContext";

const root = ReactDOM.createRoot(
    document.getElementById('root') as HTMLElement
);
root.render(
    <React.StrictMode>
            <WSProvider>
                <App/>
            </WSProvider>
    </React.StrictMode>
);