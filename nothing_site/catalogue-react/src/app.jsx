import { BrowserRouter } from "react-router";
import { createRoot } from 'react-dom/client';
import Main from './main.jsx';
import { StrictMode } from "react";
import icon from "../../resources/ico/favicon.ico"

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <head>
            <link rel="icon" href={icon} />
        </head>
        <BrowserRouter>
            <Main />
        </BrowserRouter>
    </StrictMode>
);