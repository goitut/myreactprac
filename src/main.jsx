import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Catch from './components/Catch.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Catch />
  </StrictMode>,
)
