import React, { useEffect, useRef, useState } from 'react'
import Media from '../components/Media'
import { interiors } from '../data/projectsData'

function Project({ name, images, link }) {
  const [active, setActive] = useState(0)
  const [hold, setHold] = useState(false)
  const strip = useRef()
  // at least 6 photos, then doubled so the loop has no visible end
  const base = Array.from({ length: Math.ceil(6 / images.length) }, () => images).flat()
  const loop = [...base, ...base]

  const slide = (dir) => {
    const el = strip.current
    const step = el.children[1].offsetLeft - el.children[0].offsetLeft
    const half = step * base.length
    if (dir > 0 && el.scrollLeft >= half - 2) el.scrollLeft -= half
    if (dir < 0 && el.scrollLeft <= 2) el.scrollLeft += half
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  useEffect(() => {
    if (hold) return
    const timer = setInterval(() => {
      setActive((i) => (i + 1) % images.length)
      slide(1)
    }, 3000)
    return () => clearInterval(timer)
  }, [hold, images.length])

  const mouse = (e, value) => e.pointerType === 'mouse' && setHold(value)

  return (
    <section className="project">
      <h2>{name}</h2>
      <div className="stage">
        {images.map((src, i) => (
          <div key={src} style={{ opacity: i === active ? 1 : 0 }}><Media src={src} alt={`${name} view ${i + 1}`} /></div>
        ))}
      </div>
      <div className="carousel">
        <button className="arrow" aria-label="Previous" onClick={() => slide(-1)}>‹</button>
        <div className="thumbs" ref={strip} onTouchStart={() => setHold(true)} onTouchEnd={() => setHold(false)} onTouchCancel={() => setHold(false)}>
          {loop.map((src, i) => (
            <button key={i} className={src === images[active] ? 'on' : ''} aria-label="Show this photo"
              onPointerEnter={(e) => { mouse(e, true); if (e.pointerType === 'mouse') setActive(images.indexOf(src)) }}
              onPointerLeave={(e) => mouse(e, false)}
              onClick={() => setActive(images.indexOf(src))}>
              <Media src={src} />
            </button>
          ))}
        </div>
        <button className="arrow" aria-label="Next" onClick={() => slide(1)}>›</button>
      </div>
      <div className="bar">
        <p>Graphic Design • Layout &amp; Visual Systems</p>
        <a className="pill" href={link} target="_blank" rel="noopener noreferrer">Link Here</a>
      </div>
    </section>
  )
}

export default function Interior() {
  return (
    <>
      <h1 className="title">Interior Designs</h1>
      {interiors.map((p) => <Project key={p.name} {...p} />)}
    </>
  )
}