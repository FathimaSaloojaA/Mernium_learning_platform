import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast"; // <-- import Toaster
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
     <App />
     <Toaster
  position="top-right"
  reverseOrder={false}
  toastOptions={{
    duration: 4000,
    style: {
      background: "#111118",
      color: "#F97316",
      fontWeight: "bold",
    },
  }}
/>

    </BrowserRouter>
   
  </StrictMode>,
)
