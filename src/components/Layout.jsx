import React from 'react'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
const c = { bg: '#F8F9FA', card: '#F1F3F5', ink: '#18191B', muted: '#6C757D', mauve: '#9D8189' }
const { ink, mauve, card, muted, bg } = c
// [color, left %, top %, size vw, opacity]
const grey = [bg, [[muted, 5, 10, 55, .9], [ink, 25, 40, 35, .3], [muted, 90, 68, 55, .6], [ink, 35, 80, 35, .25]]]
const themes = {
  '/kinetic-typography': [mauve, [[ink, 12, 8, 70], [ink, 85, 30, 55], [card, -5, 30, 30, .5], [mauve, 90, 0, 40]]],
  '/motion-graphics': [mauve, [[ink, 75, 12, 70], [ink, 55, 42, 60], [card, -5, 22, 30, .6]]],
  '/graphic-designs': grey, '/interior-designs': grey,
  '/websites': [mauve, [[card, 0, 18, 45], [card, 30, 88, 65], [card, 95, 8, 30, .4]]],
}
export default function Layout({ children }) {
  const { pathname, hash, key } = useLocation()
  useEffect(() => { hash ? document.querySelector(hash)?.scrollIntoView() : window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname, hash, key])
  const [base, orbs] = themes[pathname] || [card, []]
  const light = pathname === '/kinetic-typography' || pathname === '/motion-graphics'
  return <div className="page" style={{ background: base, isolation: 'isolate' }}>
    <div className="orbs" aria-hidden="true">{orbs.map(([background, x, y, w, opacity = 1], i) =>
      <i key={i} style={{ background, left: x + '%', top: y + '%', width: w + 'vw', height: w + 'vw', opacity }} />)}</div>
    <Navbar color={pathname === '/' ? muted : light ? bg : ink} />
    <main style={{ color: light ? bg : ink }}>{children}</main>
    <Footer />
  </div>
}
