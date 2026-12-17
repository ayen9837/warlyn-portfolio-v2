import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const links = [['About me', 'about'], ['Tools', 'tools'], ['Projects', 'projects'], ['Contact', 'contact']]

export default function Navbar({ color }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onResize = () => window.innerWidth > 1024 && setOpen(false)
    window.addEventListener('resize', onResize)
    return () => { document.body.style.overflow = ''; window.removeEventListener('resize', onResize) }
  }, [open])
  return (
    <header className="wrap nav" style={{ color }}>
      <Link to="/" className="logo" onClick={() => setOpen(false)}>WYN</Link>
      <button className={open ? 'menu-btn show' : 'menu-btn'} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      <nav className={open ? 'show' : ''}>
        {links.map(([label, id]) => <Link key={id} to={`/#${id}`} onClick={() => setOpen(false)}>{label}</Link>)}
      </nav>
    </header>
  )
}