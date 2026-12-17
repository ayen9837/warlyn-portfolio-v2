import React from 'react'
import { useLocation } from 'react-router-dom'
import Icon from './Icon'
import LiquidTitle from './LiquidTitle'
import { footer } from '../data/projectsData'

export default function Footer() {
  const home = useLocation().pathname === '/'
  return (
    <footer className={home ? 'footer footer-home' : 'footer'}>
      <div className="cols">
        {Object.entries(footer).map(([head, links]) => (
          <div key={head}>
            <h4>{head}</h4>
            {Object.entries(links).map(([name, href]) => (
              <a key={name} href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer"><Icon name={name} />{name}</a>
            ))}
          </div>
        ))}
      </div>
      {home ? <div className="copy-bar">© 2027 Warlyn Bagongon. All rights reserved.</div> : (
        <>
          <div style={{ margin: '50px 0 30px' }}><LiquidTitle /></div>
          <p>© Warlyn Bagongon 2026 Inc. All rights reserved.</p>
        </>
      )}
    </footer>
  )
}