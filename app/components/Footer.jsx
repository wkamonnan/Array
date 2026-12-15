import BrandMark from './BrandMark.jsx'

export default function Footer({ homePage = false }) {
  const sectionLink = (section) => homePage ? `/#${section}` : `#${section}`

  return (
    <footer className="bg-array-navy px-6 text-white md:px-10 xl:px-[7vw]">
      <div className="flex flex-col justify-between gap-6 border-b border-white/25 py-12 md:flex-row md:items-center md:py-16">
        <h2 className="max-w-2xl text-4xl md:text-6xl">Let’s bring your vision to life</h2>
        <a className="inline-flex items-center gap-6 border border-white/50 px-6 py-4 uppercase tracking-widest transition-colors hover:bg-array-gold" href={sectionLink('contact')}>
          Request a consultation
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
          </svg>
        </a>
      </div>
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-4 md:py-16">
        <div className="col-span-2 md:col-span-1"><BrandMark light href={homePage ? '/' : '#top'} /><p className="mt-5 text-sm leading-6 text-white/70">Bespoke homes designed<br />around the way you live.</p></div>
        <div className="flex flex-col gap-3 text-sm text-white/75"><h3 className="mb-2 text-base uppercase tracking-widest text-white">Explore Array</h3><a href={homePage ? '/' : '#top'}>Home</a><a href="/about">About us</a><a href={sectionLink('design')}>Design collection</a><a href={sectionLink('projects')}>Our projects</a><a href={sectionLink('insights')}>Insights</a><a href={sectionLink('contact')}>Contact us</a></div>
        <div className="flex flex-col gap-3 text-sm text-white/75"><h3 className="mb-2 text-base uppercase tracking-widest text-white">Our services</h3><a href={sectionLink('services')}>Architectural design</a><a href={sectionLink('services')}>Design &amp; build</a><a href={sectionLink('services')}>Interior design</a><a href={sectionLink('services')}>Interior &amp; construction</a></div>
        <div className="col-span-2 flex flex-col gap-3 text-sm leading-6 text-white/75 md:col-span-1"><h3 className="mb-2 text-base uppercase tracking-widest text-white">Contact</h3><a href="tel:+66941268788">094-612-8788</a><a href="tel:+6625415412">02-541-5141-2</a><p>410/46–47 Soi Ratchadaphisek 24,<br />Sam Sen Nok, Huai Khwang,<br />Bangkok 10310, Thailand</p><p>Monday–Saturday, 09:00–17:00</p></div>
      </div>
      <div className="flex flex-col gap-3 border-t border-white/25 py-5 text-xs text-white/60 sm:flex-row sm:justify-between"><span>© 2026 Array Home Builder</span><div><a href={sectionLink('contact')}>Privacy policy</a></div></div>
    </footer>
  )
}
