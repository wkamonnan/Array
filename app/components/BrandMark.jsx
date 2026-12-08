export default function BrandMark({ light = false }) {
  return (
    <a className={`brand${light ? ' brand-light' : ''}`} href="#top" aria-label="Array home">
      <img
        className={`brand-image${light ? ' brand-image--light' : ''}`}
        src="/array-logo-white.png"
        alt="Array Home Builder"
      />
    </a>
  )
}
