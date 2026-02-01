import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { ThemeProvider } from "./context/ThemeContext" // Import providernya

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider> {/* Bungkus App di sini */}
      <App />
    </ThemeProvider>
  </React.StrictMode>,
)