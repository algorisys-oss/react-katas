import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { applyInitialKata, startBridge } from './skillzengine/bridge'
import './index.css'

// SkillzEngine embedded mode (no-op when the site is opened directly): open the
// requested lesson before the first render, then start the postMessage bridge.
applyInitialKata()
startBridge()

// React 19 createRoot API - ensures concurrent features are enabled
createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <App />
    </StrictMode>,
)
