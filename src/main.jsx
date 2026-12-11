import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css' // your Tailwind import lives here
import './palette.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
