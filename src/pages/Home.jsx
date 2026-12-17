import React from 'react'
import { Link } from 'react-router-dom'
import LiquidTitle from '../components/LiquidTitle'
import Media from '../components/Media'
import { categories, tools, contact, heroImage } from '../data/projectsData'
import Icon from '../components/Icon'
export default function Home() {
  const send = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(f.subject || 'Portfolio inquiry')}&body=${encodeURIComponent(`${f.message}\n\n${f.name} (${f.email})`)}`
  }
  return <>
    <div style={{ padding: '0 2%' }}><h1><LiquidTitle interactive /></h1></div>
    <div className="flanks"><p>Designer, Editor, Based in the Philippines, Working Worldwide.</p><p>I design clean digital experiences that turn <em>ideas</em> into impactful <em>Brands</em></p></div>
    <div className="hero"><Media src={heroImage} alt="Featured work" /></div>
    <section id="about" className="wrap about"><h2>About me</h2>
      <p>I'm Warlyn, a 22 years old motion designer and TikTok content creator with 19K followers, specializing in high-end edits with a modern, high-impact aesthetic. I am also a programmer with basic IT skills, combining creativity with technical knowledge.</p></section>
    <section id="projects" className="wrap">
      <div className="head"><h2>Selected Works</h2><Link to="/kinetic-typography" className="pill" style={{ background: '#9D8189' }}>View All</Link></div>
      <div className="grid2">{categories.map((p, i) => <Link key={p.path} to={p.path} className={`work ${i === 4 ? 'wide' : ''}`}><Media src={p.preview} /><span>{p.title}</span></Link>)}</div>
    </section>
    <section id="tools" className="tools"><h2>TOOLS</h2>
      {tools.length === 0 && <p className="hint">Add PNG logos to src/assets/logos/tools</p>}
      <ul>{tools.map(({ name, icon }, i) => <li key={icon} title={name} className="tool" style={{ animationDelay: `-${(i * 7) % 13 * 0.3}s` }}><img src={icon} alt={name} /></li>)}</ul></section>
    <section id="contact" className="wrap"><h2 style={{ textAlign: 'center' }}>GET IN TOUCH</h2>
      <div className="contact">
        <dl>{Object.entries(contact).map(([k, v]) => <div key={k}><dt><Icon name={k[0].toUpperCase() + k.slice(1)} />{k.toUpperCase()}</dt><dd>{v}</dd></div>)}</dl>
        <form onSubmit={send}>
        <label>NAME<input name="name" placeholder="ex: Joe Doe" required /></label>
        <label>EMAIL<input name="email" type="email" placeholder="email@example.com" required /></label>
        <label>SUBJECT<input name="subject" placeholder="What is this about?" /></label>
        <label>MESSAGE<textarea name="message" rows="4" placeholder="Write your message here..." required /></label>
        <button className="pill">Send message</button>
        </form>
      </div></section>
  </>
}
