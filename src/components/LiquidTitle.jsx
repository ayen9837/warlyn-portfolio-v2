import React from 'react'
import { useEffect, useId, useRef } from 'react'
export default function LiquidTitle({ interactive }) {
  const id = useId().replace(/:/g, '')
  const noise = useRef(), map = useRef(), energy = useRef(0), frame = useRef(0)
  const tick = (t) => {
    energy.current *= 0.95
    const e = energy.current < 0.02 ? 0 : energy.current
    map.current.setAttribute('scale', e * 45)
    noise.current.setAttribute('baseFrequency', `${0.01 + Math.sin(t / 300) * 0.004} ${0.05 + Math.cos(t / 250) * 0.015}`)
    frame.current = e ? requestAnimationFrame(tick) : 0
  }
  const stir = () => { energy.current = 1; if (!frame.current) frame.current = requestAnimationFrame(tick) }
  useEffect(() => () => cancelAnimationFrame(frame.current), [])
  return <svg className="liquid" viewBox="0 0 1000 220" role="img" aria-label="WARLYN" onPointerMove={interactive ? stir : undefined}>
    {interactive && <filter id={id} x="-10%" y="-20%" width="120%" height="140%">
      <feTurbulence ref={noise} type="fractalNoise" baseFrequency="0.01 0.05" numOctaves="2" />
      <feDisplacementMap ref={map} in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G" />
    </filter>}
    <text x="500" y="196" textAnchor="middle" fontSize="262" textLength="980" lengthAdjust="spacingAndGlyphs" filter={interactive ? `url(#${id})` : undefined}>WARLYN</text>
  </svg>
}
