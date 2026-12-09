import { Routes, Route } from "react-router";
import './style.css'
import Index from './pages/index.jsx'
import Header from './components/layout/header.jsx'
import Products from './pages/products.jsx'

function Main() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/products/:category" element={<Products />} />
        <Route path="/" element={<Index />} />
      </Routes>
    </>
  );
}

export default Main;