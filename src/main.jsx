import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import CartCounter from './components/cartcounter.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <CartCounter>
    <App />
    </CartCounter>
    
  </StrictMode>
)
