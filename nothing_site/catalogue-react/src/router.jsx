import { BrowserRouter, Routes, Route } from "react-router";
import { createRoot } from 'react-dom/client';
import { StrictMode } from "react";

import Header from './components/layout/header.jsx';
import Products from './pages/products.jsx';
import Index from './pages/index.jsx';
import icon from "../../resources/ico/favicon.ico"

import './style.css';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <link rel="icon" href={icon} />
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/products/:category" element={<Products />} />
                <Route path="/" element={<Index />} />
            </Routes>
        </BrowserRouter>
    </StrictMode>
);