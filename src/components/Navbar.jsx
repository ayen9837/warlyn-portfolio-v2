import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const links = [['About me', 'about'], ['Skills', 'skills'], ['Projects', 'projects'], ['Contact', 'contact']]

export default function Navbar({ color }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="wrap nav" style={{ color }}>
      <Link to="/" className="logo" onClick={() => setOpen(false)}>WYN</Link>
      <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? '✕' : '☰'}
      </button>
      <nav className={open ? 'show' : ''}>
        {links.map(([label, id]) => (
          <Link key={id} to={`/#${id}`} onClick={() => setOpen(false)}>{label}</Link>
        ))}
      </nav>
    </header>
  )
}