import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { GlobalContext, GlobalProvider } from './context/Globalcontext.jsx'
import { ToastContainer } from "react-toastify"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GlobalProvider>
       <ToastContainer position="top-center" />
      <App />
    </GlobalProvider>
  </StrictMode>,
)
