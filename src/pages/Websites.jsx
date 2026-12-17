import React from 'react'
import { Link } from 'react-router-dom'
import Media from '../components/Media'
import { websites } from '../data/projectsData'
export default function Websites() {
  return <>
    <h1 className="title">Websites</h1>
    <div className="sites">{websites.map((w) => <a key={w.title} href={w.url} target="_blank" rel="noopener noreferrer">
      <div className="shot"><Media src={w.preview} /></div><h3>{w.title}</h3><p>{w.info}</p></a>)}</div>
    <div className="center"><Link to="/interior-designs" className="pill">Interior Designs</Link></div>
  </>
}
