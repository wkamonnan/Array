const channels = [
  { name: 'โทรหาเรา', href: 'tel:+66941268788', type: 'phone' },
  { name: 'LINE', href: 'https://www.google.com', type: 'line' },
]

function ChannelIcon({ type }) {
  if (type === 'line') {
    return <span className="floating-socials__line-mark" aria-hidden="true">LINE</span>
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7.1 3.8 9.7 3c.7-.2 1.4.1 1.7.8l1.2 2.8c.3.6.1 1.3-.4 1.8l-1.5 1.3a15 15 0 0 0 5.6 5.6l1.3-1.5c.5-.5 1.2-.7 1.8-.4l2.8 1.2c.7.3 1 1 .8 1.7l-.8 2.6c-.2.7-.9 1.2-1.6 1.2C10.9 20 4 13.1 4 4.9c0-.7.5-1.4 1.2-1.6Z" />
    </svg>
  )
}

export default function FloatingSocials() {
  return (
    <nav className="floating-socials" aria-label="ช่องทางติดต่อ">
      {channels.map(({ name, href, type }) => (
        <a
          className={`floating-socials__link floating-socials__link--${type}`}
          href={href}
          key={type}
          aria-label={name}
          title={name}
          target={type === 'phone' ? undefined : '_blank'}
          rel={type === 'phone' ? undefined : 'noreferrer'}
        >
          <ChannelIcon type={type} />
        </a>
      ))}
    </nav>
  )
}
