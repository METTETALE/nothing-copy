import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import Index from './pages/index.jsx'
import Header from './components/layout/header.jsx'
import Products from './pages/products.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header />
    {window.location.pathname.includes('/products/') ? (
      <Products />
    ) : (
      <Index />
    )}
  </StrictMode>,
)