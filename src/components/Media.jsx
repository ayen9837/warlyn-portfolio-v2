import React from 'react'
export default function Media({ src, alt = '', ...video }) {
  const style = { width: '100%', height: '100%', objectFit: 'cover', display: 'block', background: '#d9d9d9' }
  if (!src) return <div style={style} />
  if (/\.(mp4|webm|mov)$/i.test(src)) return <video src={src} style={style} muted loop playsInline autoPlay {...video} />
  return <img src={src} alt={alt} style={style} loading="lazy" />
}
