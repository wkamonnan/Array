'use client'

import { useState } from 'react'

const socialChannels = [
  { name: 'Facebook', href: 'https://www.google.com', type: 'facebook' },
  { name: 'Instagram', href: 'https://www.google.com', type: 'instagram' },
  { name: 'TikTok', href: 'https://www.google.com', type: 'tiktok' },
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

  return <span className="floating-socials__tiktok-mark" aria-hidden="true">♪</span>
}

export default function FloatingSocials() {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <nav className="floating-socials" aria-label="ช่องทางติดต่อ">
      <a className="floating-socials__link floating-socials__link--phone" href="tel:+66941268788" aria-label="โทรหาเรา" title="โทรหาเรา">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7.1 3.8 9.7 3c.7-.2 1.4.1 1.7.8l1.2 2.8c.3.6.1 1.3-.4 1.8l-1.5 1.3a15 15 0 0 0 5.6 5.6l1.3-1.5c.5-.5 1.2-.7 1.8-.4l2.8 1.2c.7.3 1 1 .8 1.7l-.8 2.6c-.2.7-.9 1.2-1.6 1.2C10.9 20 4 13.1 4 4.9c0-.7.5-1.4 1.2-1.6Z" />
        </svg>
      </a>

      <a className="floating-socials__link floating-socials__link--line" href="https://www.google.com" target="_blank" rel="noreferrer" aria-label="LINE" title="LINE">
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
