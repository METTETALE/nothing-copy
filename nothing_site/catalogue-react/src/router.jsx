import { BrowserRouter, Routes, Route } from "react-router";
import { StrictMode } from "react";
import { createRoot } from 'react-dom/client';

import Header from './components/layout/header.jsx';
import Products from './pages/products.jsx';
import Index from './pages/index.jsx';
import NotFound from './pages/404.jsx';
import icon from "../../resources/ico/favicon.ico"

import './style.css';

document.documentElement.lang = "fr"
const lang = document.documentElement.lang.toUpperCase();

createRoot(document.getElementById('root')).render(
    < StrictMode >
        <title>{`NOTHING | ${lang}`}</title>
        <link rel="icon" href={icon} />
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/products/:category" element={<Products />} />
                <Route path="/" element={<Index />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    </ StrictMode >
);