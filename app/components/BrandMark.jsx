export default function BrandMark({ light = false, href = '#top' }) {
  return (
    <a className={`brand${light ? ' brand-light' : ''}`} href={href} aria-label="Array home">
      <img
        className={`brand-image${light ? ' brand-image--light' : ''}`}
        src="/array-logo-white.png"
        alt="Array Home Builder"
      />
    </a>
  )
}
