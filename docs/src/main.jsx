import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'merch-designer-components/styles.css'
import './docs.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
