import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CursorProvider } from './context/CursorContext'
import './index.css'
import App from './App.tsx'
import { WizzTechProtectionProvider } from '@wizztech/protection'
import "@wizztech/protection/dist/style.css"

console.log("Platform URL:", import.meta.env.VITE_WIZZTECH_PLATFORM_URL);
console.log(import.meta.env);
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <WizzTechProtectionProvider platformUrl="https://wizztech-demo-website-platform.netlify.app">
        <CursorProvider>
        <App />
        </CursorProvider> 
    </WizzTechProtectionProvider>
  </StrictMode>
)
