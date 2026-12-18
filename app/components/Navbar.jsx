'use client'

import { useEffect, useRef, useState } from 'react'
import BrandMark from './BrandMark.jsx'

const links = [
  ['About us', '/about'],
  ['Services', '#services'],
  ['Design collection', '#design'],
  ['Our projects', '#projects'],
  ['Insights', '#insights'],
  ['Contact us', '#contact'],
]

export default function Navbar({ homePage = false }) {
  const [overHero, setOverHero] = useState(true)
  const [language, setLanguage] = useState('EN')
  const [languageOpen, setLanguageOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const headerRef = useRef(null)
  const languageRef = useRef(null)
  const menuButtonRef = useRef(null)
  const drawerCloseRef = useRef(null)

  useEffect(() => {
    const hero = document.getElementById('top')
    if (!hero) return

    function updateHeaderStyle() {
      const headerBottom = headerRef.current?.getBoundingClientRect().bottom ?? 80
      setOverHero(hero.getBoundingClientRect().bottom > headerBottom)
    }

    let frame = 0
    function scheduleHeaderStyleUpdate() {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(updateHeaderStyle)
    }

    updateHeaderStyle()
    window.addEventListener('scroll', scheduleHeaderStyleUpdate, { passive: true, capture: true })
    window.addEventListener('resize', updateHeaderStyle)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleHeaderStyleUpdate, true)
      window.removeEventListener('resize', updateHeaderStyle)
    }
  }, [])

  useEffect(() => {
    function closeOnOutsideClick(event) {
      if (!languageRef.current?.contains(event.target)) setLanguageOpen(false)
    }

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setLanguageOpen(false)
        setMobileOpen(false)
      }
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [])

  useEffect(() => {
    function closeMenusOnDesktopResize() {
      if (window.innerWidth > 1024) {
        setMobileOpen(false)
        setLanguageOpen(false)
      }
    }

    window.addEventListener('resize', closeMenusOnDesktopResize)
    return () => window.removeEventListener('resize', closeMenusOnDesktopResize)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return

    const menuButton = menuButtonRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    drawerCloseRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      if (window.innerWidth <= 1024) menuButton?.focus()
    }
  }, [mobileOpen])

  function chooseLanguage(nextLanguage) {
    setLanguage(nextLanguage)
    setLanguageOpen(false)
  }

  function getLinkHref(href) {
    if (href.startsWith('/')) return href
    return homePage ? `/${href}` : href
  }

  return (
    <header ref={headerRef} className={`site-header${overHero ? '' : ' site-header--solid'}${mobileOpen ? ' site-header--menu-open' : ''}`}>
      <BrandMark light={overHero} href={homePage ? '/' : '#top'} />
      <nav className="main-nav" aria-label="Main navigation">
        {links.map(([label, href]) => <a href={getLinkHref(href)} key={href}>{label}</a>)}
      </nav>
      <div className="language-control desktop-language" ref={languageRef}>
        <button
          className="language-trigger"
          type="button"
          aria-label={`Language: ${language === 'EN' ? 'English' : 'Thai'}`}
          aria-expanded={languageOpen}
          aria-haspopup="true"
          onClick={() => setLanguageOpen((open) => !open)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="language-globe">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
          </svg>
          <span>{language}</span>
          <svg viewBox="0 0 12 8" aria-hidden="true" className="language-chevron">
            <path d="m1 1 5 5 5-5" />
          </svg>
        </button>
        {languageOpen && (
          <div className="language-menu" role="group" aria-label="Choose language">
            <button type="button" aria-pressed={language === 'EN'} onClick={() => chooseLanguage('EN')}>
              <span>English</span><span className="language-code">EN</span>
            </button>
            <button type="button" aria-pressed={language === 'TH'} onClick={() => chooseLanguage('TH')}>
              <span>ไทย</span><span className="language-code">TH</span>
            </button>
          </div>
        )}
      </div>
      <button
        className="menu-toggle"
        ref={menuButtonRef}
        type="button"
        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={mobileOpen}
        aria-haspopup="dialog"
        aria-controls="mobile-nav-panel"
        onClick={() => setMobileOpen((open) => !open)}
      >
        {mobileOpen ? (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18" /></svg>
        )}
      </button>
      {mobileOpen && (
        <>
          <button className="mobile-nav-backdrop" type="button" aria-label="Close navigation menu" onClick={() => setMobileOpen(false)} />
          <aside className="mobile-nav-panel" id="mobile-nav-panel" role="dialog" aria-modal="true" aria-label="Navigation menu">
            <div className="drawer-header">
              <BrandMark light />
              <button className="drawer-close" ref={drawerCloseRef} type="button" aria-label="Close navigation menu" onClick={() => setMobileOpen(false)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
              </button>
            </div>
            <nav className="drawer-nav" aria-label="Main navigation">
              {links.map(([label, href], index) => (
                <a href={getLinkHref(href)} key={href} onClick={() => setMobileOpen(false)}>
                  <span>{label}</span><small>0{index + 1}</small>
                </a>
              ))}
            </nav>
            <div className="drawer-language">
              <div className="drawer-language-label">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="language-globe">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                </svg>
                <span>Language</span>
              </div>
              <div className="drawer-language-options" role="group" aria-label="Choose language">
                <button type="button" aria-pressed={language === 'EN'} onClick={() => chooseLanguage('EN')}>English <small>EN</small></button>
                <button type="button" aria-pressed={language === 'TH'} onClick={() => chooseLanguage('TH')}>ไทย <small>TH</small></button>
              </div>
            </div>
          </aside>
        </>
      )}
    </header>
  )
}
