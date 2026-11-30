'use client'

import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const links = [ ['Home', '#home'], ['Amenities', '#amenities'], ['Rooms', '#rooms'], ['Location', '#location'], ['Contact', '#contact'] ]

export function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="NESTO home"><span>NESTO</span><small>The Signature Homestay</small></a>
      <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav className={open ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Enquire Now <ArrowUpRight size={15} /></a>
      </nav>
    </header>
  )
}
