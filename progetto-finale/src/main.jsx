import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
// Importiamo il GlobalProvider per rendere disponibile il context globale
import GlobalProvider from './contexts/GlobalContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* BrowserRouter gestisce le rotte dell'applicazione */}
    <BrowserRouter>
      {/* GlobalProvider rende disponibile il context globale */}
      <GlobalProvider>
        <App />
      </GlobalProvider>
    </BrowserRouter>
  </StrictMode>,
)

