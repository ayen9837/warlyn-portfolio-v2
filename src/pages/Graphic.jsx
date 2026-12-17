import React from 'react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Media from '../components/Media'
import { graphics } from '../data/projectsData'
export default function Graphic() {
  const [img, setImg] = useState(''), [open, setOpen] = useState(false)
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { window.removeEventListener('keydown', esc); document.body.style.overflow = '' }
  }, [open])
  return <>
    <h1 className="title">Graphic Designs</h1>
    <div className="mosaic">{graphics.map((g, i) => <button key={g} onClick={() => { setImg(g); setOpen(true) }}><Media src={g} alt={`Design ${i + 1}`} /></button>)}</div>
    <div className="wrap"><p className="caption">Graphic Design • Layout &amp; Visual Systems</p></div>
    <div className="center"><Link to="/websites" className="pill">Websites &amp; Game</Link></div>
    <div className={`modal ${open ? 'open' : ''}`} onClick={() => setOpen(false)} role="dialog" aria-hidden={!open}>{img && <img src={img} alt="Full design" />}</div>
  </>
}
