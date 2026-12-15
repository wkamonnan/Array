export default function BrandMark({ light = false, href = '#top' }) {
  return (
    <a className="block w-20 shrink-0 md:w-24" href={href} aria-label="Array home">
      <img
        className={`h-auto w-full object-contain ${light ? '' : '[filter:brightness(0)_saturate(100%)_invert(7%)_sepia(34%)_saturate(1665%)_hue-rotate(190deg)_brightness(89%)_contrast(99%)]'}`}
        src="/array-logo-white.png"
        alt="Array Home Builder"
      />
    </a>
  )
}
