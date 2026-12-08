export default function BrandMark({ light = false }) {
  return (
    <a className={`brand${light ? ' brand-light' : ''}`} href="#top" aria-label="Array home">
      <svg viewBox="0 0 58 43" aria-hidden="true" className="brand-symbol">
        <path d="M18 2 3 14l15 12 15-12L18 2Z" />
        <path d="m29 2-15 12 15 12 15-12L29 2Z" />
        <path d="m40 2-15 12 15 12 15-12L40 2Z" />
        <path d="M15 17v13l14 11V28M26 17v13l14 11V28M37 17v13l14 11V28" />
      </svg>
      <span className="brand-word">ARRAY</span>
      <span className="brand-caption">HOME BUILDER</span>
    </a>
  )
}
