import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import NeuroTrackerApp from './Neurotrack.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NeuroTrackerApp />
  </StrictMode>
)
