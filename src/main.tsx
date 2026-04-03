import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { StyledComponentsRegistry } from './styles/StyledComponentsRegistry.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StyledComponentsRegistry>
      <App />
    </StyledComponentsRegistry>
  </StrictMode>,
)
