import React from 'react'
import './styles/styles.css'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
createRoot(document.getElementById('root')).render(<BrowserRouter><App /></BrowserRouter>)
;['contextmenu', 'dragstart'].forEach((type) =>
  document.addEventListener(type, (e) => e.target.closest?.('img, video') && e.preventDefault()))