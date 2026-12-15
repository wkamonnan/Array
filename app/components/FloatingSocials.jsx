'use client'

import { useState } from 'react'

const socialChannels = [
  { name: 'Facebook', href: 'https://www.facebook.com/Arrayconstructions', type: 'facebook' },
  { name: 'Instagram', href: 'https://www.instagram.com/arrayhomebuilder', type: 'instagram' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@arrayhomebuilder?_t=8hXj09BZzGs&_r=1', type: 'tiktok' },
]

function SocialIcon({ type }) {
  if (type === 'facebook') {
    return <span className="floating-socials__facebook-mark" aria-hidden="true">f</span>
  }

  if (type === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle className="floating-socials__instagram-dot" cx="17.6" cy="6.7" r="1" />
      </svg>
    )
  }

  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-tiktok" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3z" />
    </svg>
  )
}

export default function FloatingSocials() {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <nav className="floating-socials" aria-label="ช่องทางติดต่อ">
      <a className="floating-socials__link floating-socials__link--phone" href="tel:+66254151412" aria-label="โทรหาเรา" title="โทรหาเรา">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7.1 3.8 9.7 3c.7-.2 1.4.1 1.7.8l1.2 2.8c.3.6.1 1.3-.4 1.8l-1.5 1.3a15 15 0 0 0 5.6 5.6l1.3-1.5c.5-.5 1.2-.7 1.8-.4l2.8 1.2c.7.3 1 1 .8 1.7l-.8 2.6c-.2.7-.9 1.2-1.6 1.2C10.9 20 4 13.1 4 4.9c0-.7.5-1.4 1.2-1.6Z" />
        </svg>
      </a>

      <a className="floating-socials__link floating-socials__link--line" href="https://page.line.me/ywm6310z?oat_content=url&openQrModal=true" target="_blank" rel="noreferrer" aria-label="LINE" title="LINE">
        <span className="floating-socials__line-mark" aria-hidden="true">LINE</span>
      </a>

      <div className={`floating-socials__menu${isExpanded ? ' is-expanded' : ''}`} id="floating-social-links" aria-hidden={!isExpanded}>
        {socialChannels.map(({ name, href, type }) => (
          <a
            className={`floating-socials__link floating-socials__link--${type}`}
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
        className="floating-socials__link floating-socials__toggle"
        type="button"
        aria-label={isExpanded ? 'ซ่อนโซเชียลมีเดีย' : 'แสดงโซเชียลมีเดีย'}
        aria-expanded={isExpanded}
        aria-controls="floating-social-links"
        title={isExpanded ? 'ซ่อนโซเชียลมีเดีย' : 'โซเชียลมีเดีย'}
        onClick={() => setIsExpanded((expanded) => !expanded)}
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="5" cy="12" r="1.5" />
          <circle cx="12" cy="12" r="1.5" />
          <circle cx="19" cy="12" r="1.5" />
        </svg>
      </button>
    </nav>
  )
}
