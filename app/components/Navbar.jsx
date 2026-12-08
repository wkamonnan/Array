'use client'

import { useEffect, useState } from 'react'
import BrandMark from './BrandMark.jsx'

const links = [
  ['About us', '#about'],
  ['Services', '#services'],
  ['Design collection', '#design'],
  ['Our projects', '#projects'],
  ['Insights', '#insights'],
  ['Contact us', '#contact'],
]

export default function Navbar() {
  const [overHero, setOverHero] = useState(true)
  const [language, setLanguage] = useState('EN')

  useEffect(() => {
    const hero = document.getElementById('top')
    if (!hero) return

    const observer = new IntersectionObserver(
      ([entry]) => setOverHero(entry.isIntersecting),
      { threshold: 0.15 },
    )

    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  return (
    <header className={`site-header${overHero ? '' : ' site-header--solid'}`}>
      <BrandMark light={overHero} />
      <nav className="main-nav" aria-label="Main navigation">
        {links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
      </nav>
      <div className="language-switch" role="group" aria-label="Choose language">
        <button type="button" aria-pressed={language === 'TH'} onClick={() => setLanguage('TH')}>TH</button>
        <span aria-hidden="true">/</span>
        <button type="button" aria-pressed={language === 'EN'} onClick={() => setLanguage('EN')}>EN</button>
      </div>
    </header>
  )
}
