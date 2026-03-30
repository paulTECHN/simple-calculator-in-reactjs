import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'          // Important to load styles
import App from './App.jsx'   // Make sure the filename and path are correct

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)