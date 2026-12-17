import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Media from '../components/Media'
import Marquee from '../components/Marquee'
import { showcases } from '../data/projectsData'
export default function Showcase({ id }) {
  const d = showcases[id]
  const [main, setMain] = useState(d.featured)
  return <>
    <h1 className="title">{d.title}</h1>
    <div className="wrap"><div className="featured"><Media key={main} src={main} controls /></div><p className="caption">{d.caption}</p></div>
    <Marquee items={d.row1} onPick={setMain} />
    <Marquee items={d.row2} onPick={setMain} reverse />
    <div className="center"><Link to={d.next[1]} className="pill">{d.next[0]}</Link></div>
  </>
}
