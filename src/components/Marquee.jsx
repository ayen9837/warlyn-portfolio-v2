import React from 'react'
import Media from './Media'
export default function Marquee({ items, reverse, onPick }) {
  if (!items.length) return null
  const base = Array.from({ length: Math.ceil(4 / items.length) }, () => items).flat()
  return <div className="marquee">
    <div className="track" style={{ animationDuration: `${base.length * 8}s`, animationDirection: reverse ? 'reverse' : 'normal' }}>
      {[...base, ...base].map((v, i) => <button key={i} className="slide" aria-label="Play in main player" onClick={() => v.src && onPick(v.src)}><Media src={v.src} /></button>)}
    </div>
  </div>
}
