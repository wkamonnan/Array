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
  const languageRef = useRef(null)
  const menuButtonRef = useRef(null)
  const drawerCloseRef = useRef(null)

  useEffect(() => {
    const hero = document.getElementById('top')
    if (!hero) return

    function updateHeaderStyle() {
      const headerHeight = document.querySelector('[data-site-header]')?.getBoundingClientRect().height ?? 80
      setOverHero(hero.getBoundingClientRect().bottom > headerHeight)
    }

    const frame = window.requestAnimationFrame(updateHeaderStyle)
    window.addEventListener('scroll', updateHeaderStyle, { passive: true })
    window.addEventListener('resize', updateHeaderStyle)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateHeaderStyle)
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
      if (window.innerWidth > 640) {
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
      if (window.innerWidth <= 640) menuButton?.focus()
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
    <header data-site-header className={`fixed inset-x-0 top-0 z-50 flex h-20 items-center justify-between px-5 transition-colors duration-300 md:px-10 xl:px-[6vw] ${overHero ? 'bg-transparent text-white' : 'bg-white/95 text-array-navy shadow-sm backdrop-blur-md'}`}>
      <div className={mobileOpen ? 'invisible' : ''}><BrandMark light={overHero} href={homePage ? '/' : '#top'} /></div>
      <nav className={`hidden items-center gap-5 text-xs uppercase tracking-[0.12em] lg:flex xl:gap-8 xl:text-sm ${mobileOpen ? 'invisible' : ''}`} aria-label="Main navigation">
        {links.map(([label, href]) => <a className="transition-colors hover:text-array-gold" href={getLinkHref(href)} key={href}>{label}</a>)}
      </nav>
      <div className={`relative hidden lg:block ${mobileOpen ? 'invisible' : ''}`} ref={languageRef}>
        <button
          className="flex h-12 items-center gap-3 border border-current/50 bg-white/5 px-4 text-sm backdrop-blur-md transition-colors hover:bg-white/15"
          type="button"
          aria-label={`Language: ${language === 'EN' ? 'English' : 'Thai'}`}
          aria-expanded={languageOpen}
          aria-haspopup="true"
          onClick={() => setLanguageOpen((open) => !open)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current stroke-[1.5]">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
          </svg>
          <span>{language}</span>
          <svg viewBox="0 0 12 8" aria-hidden="true" className="h-2 w-3 fill-none stroke-current stroke-[1.5]">
            <path d="m1 1 5 5 5-5" />
          </svg>
        </button>
        {languageOpen && (
          <div className="absolute right-0 top-[calc(100%+0.75rem)] w-64 border border-white/40 bg-white/20 text-array-navy shadow-xl backdrop-blur-2xl" role="group" aria-label="Choose language">
            <button className={`flex w-full items-center justify-between px-6 py-5 text-left transition-colors hover:bg-white/15 ${language === 'EN' ? 'bg-array-gold text-white' : ''}`} type="button" aria-pressed={language === 'EN'} onClick={() => chooseLanguage('EN')}>
              <span>English</span><span className="text-sm opacity-70">EN</span>
            </button>
            <button className={`flex w-full items-center justify-between border-t border-white/30 px-6 py-5 text-left transition-colors hover:bg-white/15 ${language === 'TH' ? 'bg-array-navy text-white' : ''}`} type="button" aria-pressed={language === 'TH'} onClick={() => chooseLanguage('TH')}>
              <span>ไทย</span><span className="text-sm opacity-70">TH</span>
            </button>
          </div>
        )}
      </div>
      <button
        className={`flex h-12 w-12 items-center justify-center border border-current/50 bg-white/5 lg:hidden ${mobileOpen ? 'invisible' : ''}`}
        ref={menuButtonRef}
        type="button"
        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={mobileOpen}
        aria-haspopup="dialog"
        aria-controls="mobile-nav-panel"
        onClick={() => setMobileOpen((open) => !open)}
      >
        {mobileOpen ? (
          <svg className="h-6 w-6 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
        ) : (
          <svg className="h-6 w-6 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18" /></svg>
        )}
      </button>
      {mobileOpen && (
        <>
          <button className="fixed inset-0 z-[60] bg-array-navy/35 backdrop-blur-sm" type="button" aria-label="Close navigation menu" onClick={() => setMobileOpen(false)} />
          <aside className="fixed inset-y-0 right-0 z-[70] flex w-[min(88vw,30rem)] flex-col overflow-y-auto border-l border-white/25 bg-array-navy/80 p-6 text-white shadow-2xl backdrop-blur-2xl sm:p-8" id="mobile-nav-panel" role="dialog" aria-modal="true" aria-label="Navigation menu">
            <div className="flex items-center justify-between border-b border-white/20 pb-6">
              <BrandMark light />
              <button className="flex h-12 w-12 items-center justify-center border border-white/40" ref={drawerCloseRef} type="button" aria-label="Close navigation menu" onClick={() => setMobileOpen(false)}>
                <svg className="h-6 w-6 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
              </button>
            </div>
            <nav className="mt-8 flex flex-col" aria-label="Main navigation">
              {links.map(([label, href], index) => (
                <a className="flex items-center justify-between border-b border-white/20 py-4 text-lg uppercase tracking-wide" href={getLinkHref(href)} key={href} onClick={() => setMobileOpen(false)}>
                  <span>{label}</span><small className="text-xs text-white/60">0{index + 1}</small>
                </a>
              ))}
            </nav>
            <div className="mt-8 border-t border-white/20 pt-6">
              <div className="mb-4 flex items-center gap-3 text-sm uppercase tracking-widest">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current stroke-[1.5]">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                </svg>
                <span>Language</span>
              </div>
              <div className="grid grid-cols-2 gap-3" role="group" aria-label="Choose language">
                <button className={`flex justify-between border border-white/40 px-3 py-3 ${language === 'EN' ? 'bg-array-gold text-white' : ''}`} type="button" aria-pressed={language === 'EN'} onClick={() => chooseLanguage('EN')}>English <small>EN</small></button>
                <button className={`flex justify-between border border-white/40 px-3 py-3 ${language === 'TH' ? 'bg-array-navy-soft text-white' : ''}`} type="button" aria-pressed={language === 'TH'} onClick={() => chooseLanguage('TH')}>ไทย <small>TH</small></button>
              </div>
            </div>
          </aside>
        </>
      )}
    </header>
  )
}
