import BrandMark from './BrandMark.jsx'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-callout">
        <h2>Let’s bring your vision to life</h2>
        <a href="#contact">
          Request a consultation
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="arrow-icon" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
          </svg>
        </a>
      </div>
      <div className="footer-main">
        <div className="footer-brand"><BrandMark light /><p>Bespoke homes designed<br />around the way you live.</p></div>
        <div className="footer-column"><h3>Explore Array</h3><a href="#top">Home</a><a href="#about">About us</a><a href="#design">Design collection</a><a href="#projects">Our projects</a><a href="#insights">Insights</a><a href="#contact">Contact us</a></div>
        <div className="footer-column"><h3>Our services</h3><a href="#services">Architectural design</a><a href="#services">Design &amp; build</a><a href="#services">Interior design</a><a href="#services">Interior &amp; construction</a></div>
        <div className="footer-column footer-contact"><h3>Contact</h3><a href="tel:+66941268788">094-612-8788</a><a href="tel:+662541541">02-541-541</a><p>410/46–50 Soi Ratchadaphisek 24,<br />Sam Sen Nok, Huai Khwang,<br />Bangkok 10310, Thailand</p><p>Monday–Saturday, 09:00–17:00</p></div>
      </div>
      <div className="footer-bottom"><span>© 2026 Array Home Builder</span><div><a href="#contact">Privacy policy</a><a href="#top" aria-label="Instagram">Instagram ↗</a><a href="#top" aria-label="Facebook">Facebook ↗</a></div></div>
    </footer>
  )
}
