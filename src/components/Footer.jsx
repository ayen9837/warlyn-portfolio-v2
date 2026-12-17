import React from 'react'
import Icon from './Icon'
import { footer } from '../data/projectsData'
import LiquidTitle from './LiquidTitle'
export default function Footer() {
  return <footer className="footer">
    <div className="cols">{Object.entries(footer).map(([head, links]) => <div key={head}><h4>{head}</h4>
      {Object.entries(links).map(([name, href]) => <a key={name} href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer"><Icon name={name} />{name}</a>)}</div>)}</div>
    <div style={{ margin: '50px 0 30px' }}><LiquidTitle /></div>
    <p>© Warlyn Bagongon 2026 Inc. All rights reserved.</p>
  </footer>
}
