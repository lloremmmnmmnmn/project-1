import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Road from './components/road/Road.jsx'

const isRoadPreview = window.location.pathname.replace(/\/$/, '') === '/road'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {isRoadPreview ? <Road className="block w-full h-screen" /> : <App />}
  </StrictMode>,
)
