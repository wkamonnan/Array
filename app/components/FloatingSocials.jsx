'use client'

import { useState } from 'react'

const socialChannels = [
  { name: 'Facebook', href: 'https://www.facebook.com/Arrayconstructions', type: 'facebook' },
  { name: 'Instagram', href: 'https://www.instagram.com/arrayhomebuilder', type: 'instagram' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@arrayhomebuilder?_t=8hXj09BZzGs&_r=1', type: 'tiktok' },
]

function SocialIcon({ type }) {
  if (type === 'facebook') {
    return <span className="font-sans text-lg font-semibold" aria-hidden="true">f</span>
  }

  if (type === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.6" cy="6.7" r="1" />
      </svg>
    )
  }

  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 fill-current" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3z" />
    </svg>
  )
}

export default function FloatingSocials() {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <nav className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-2 sm:bottom-7 sm:right-7" aria-label="ช่องทางติดต่อ">
      <a className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-array-navy/55 text-white shadow-lg backdrop-blur-xl transition-colors hover:bg-array-gold sm:h-11 sm:w-11" href="tel:+66254151412" aria-label="โทรหาเรา" title="โทรหาเรา">
        <svg className="h-5 w-5 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7.1 3.8 9.7 3c.7-.2 1.4.1 1.7.8l1.2 2.8c.3.6.1 1.3-.4 1.8l-1.5 1.3a15 15 0 0 0 5.6 5.6l1.3-1.5c.5-.5 1.2-.7 1.8-.4l2.8 1.2c.7.3 1 1 .8 1.7l-.8 2.6c-.2.7-.9 1.2-1.6 1.2C10.9 20 4 13.1 4 4.9c0-.7.5-1.4 1.2-1.6Z" />
        </svg>
      </a>

      <a className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-array-navy/55 text-[10px] font-semibold text-white shadow-lg backdrop-blur-xl transition-colors hover:bg-array-gold sm:h-11 sm:w-11" href="https://page.line.me/ywm6310z?oat_content=url&openQrModal=true" target="_blank" rel="noreferrer" aria-label="LINE" title="LINE">
        <span aria-hidden="true">LINE</span>
      </a>

      <div className={`flex flex-col items-center gap-2 overflow-hidden transition-all duration-300 ${isExpanded ? 'mb-0 max-h-40 opacity-100' : '-mb-[3.25rem] max-h-0 opacity-0'}`} id="floating-social-links" aria-hidden={!isExpanded}>
        {socialChannels.map(({ name, href, type }) => (
          <a
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-array-navy/55 text-white shadow-lg backdrop-blur-xl transition-colors hover:bg-array-gold sm:h-11 sm:w-11"
            href={href}
            key={type}
            aria-label={name}
            title={name}
            tabIndex={isExpanded ? 0 : -1}
            target="_blank"
            rel="noreferrer"
          >
            <SocialIcon type={type} />
          </a>
        ))}
      </div>

      <button
        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-array-navy/55 text-white shadow-lg backdrop-blur-xl transition-colors hover:bg-array-gold sm:h-11 sm:w-11"
        type="button"
        aria-label={isExpanded ? 'ซ่อนโซเชียลมีเดีย' : 'แสดงโซเชียลมีเดีย'}
        aria-expanded={isExpanded}
        aria-controls="floating-social-links"
        title={isExpanded ? 'ซ่อนโซเชียลมีเดีย' : 'โซเชียลมีเดีย'}
        onClick={() => setIsExpanded((expanded) => !expanded)}
      >
        <svg className="h-5 w-5 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="5" cy="12" r="1.5" />
          <circle cx="12" cy="12" r="1.5" />
          <circle cx="19" cy="12" r="1.5" />
        </svg>
      </button>
    </nav>
  )
}
