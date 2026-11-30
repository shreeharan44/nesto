'use client'

import Image from 'next/image'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'

export function Hero() {
  const reduce = useReducedMotion()
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="eyebrow">MEN&apos;S PG <i /> ANNA NAGAR WEST</p>
        <motion.h1 initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>A Better<br />Place to Stay<span>.</span></motion.h1>
        <div className="headline-rule" />
        <p className="hero-location">A thoughtful place to call home in Chennai.</p>
        <div className="price-label">Beds start from</div>
        <p className="price"><strong>₹4,000</strong> <span>/ month</span></p>
        <div className="hero-actions"><a className="button button-rose" href="#contact">Enquire Now <ArrowUpRight size={16} /></a><a className="button button-outline" href="https://wa.me/918525996605" target="_blank" rel="noreferrer"><MessageCircle size={17} /> Chat on WhatsApp</a></div>
      </div>
      <div className="hero-art" aria-label="Illustrated bunk bed, personal locker and study desk">
        <div className="hero-object hero-bunk"><Image src="/bunk-bed.png" alt="Illustrated metal bunk bed with bedding and backpack" fill priority sizes="(max-width: 760px) 100vw, 48vw" /></div>
        <span className="art-note">A little more room to be you.</span>
      </div>
      <div className="hero-bottom"><span>01 / 06</span><span>GOOD SPACE. GOOD DAYS.</span><a href="#amenities">SCROLL TO EXPLORE ↓</a></div>
    </section>
  )
}
