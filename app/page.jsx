function BrandMark({ light = false }) {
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

function SectionEyebrow({ children }) {
  return <span className="eyebrow">{children}</span>
}

export default function HomePage() {
  return (
    <main>
      <section className="hero" id="top">
        <div className="hero-backdrop" />
        <header className="site-header">
          <BrandMark light />
          <nav className="main-nav" aria-label="Main navigation">
            <a href="#about">About us</a>
            <a href="#services">Services</a>
            <a href="#design">Design collection</a>
            <a href="#projects">Our projects</a>
            <a href="#insights">Insights</a>
            <a href="#contact">Contact us</a>
          </nav>
          <a className="language-link" href="#contact" aria-label="Language: English">◎</a>
        </header>
        <div className="hero-copy">
          <p className="hero-brand">ARRAY</p>
          <p className="hero-tagline">Luxury home builder</p>
        </div>
        <a className="outline-link hero-cta" href="#contact">Book a consultation <span>⟶</span></a>
        <a className="scroll-cue" href="#about" aria-label="Scroll to about section">↓</a>
      </section>

      <section className="intro" id="about">
        <div className="intro-story">
          <div className="intro-image" />
          <div className="intro-copy">
            <h1>Architect-led<br />luxury home<br />builder</h1>
            <p>A personalized design-build approach for<br className="desktop-break" /> exceptional living.</p>
          </div>
        </div>
        <div className="stats-panel" aria-label="Array at a glance">
          <div className="stat"><strong>20<span>+</span></strong><small>Years of experience</small></div>
          <div className="stat"><strong>60<span>+</span></strong><small>Home designs</small></div>
          <div className="stat"><strong>10</strong><small>Homes / year</small></div>
          <div className="stat"><strong className="stat-range">500–800</strong><small>Typical project scale (sq.m.)</small></div>
        </div>
      </section>

      <section className="design-section" id="design">
        <div className="design-strip" aria-hidden="true"><img src="/home-exterior.png" alt="" /></div>
        <div className="design-content">
          <div className="design-heading">
            <h2>Modern<br />luxury</h2>
            <p>ความโมเดิร์น<br />ที่ผสานความหรูหรา</p>
          </div>
          <a className="design-feature" href="#projects" aria-label="Explore modern luxury home projects">
            <img src="/home-exterior.png" alt="Modern luxury home surrounded by tropical landscaping" />
            <span>Explore this collection <b>⟶</b></span>
          </a>
          <ul className="style-list" aria-label="Design styles">
            <li className="selected">Modern luxury style</li>
            <li>Modern style</li><li>Classic style</li><li>Modern classic</li>
            <li>Minimal style</li><li>Nordic style</li><li>Thai style</li><li>Toscana style</li>
          </ul>
        </div>
        <div className="design-strip design-strip-bottom" aria-hidden="true"><img src="/home-hero.png" alt="" /></div>
      </section>

      <div className="full-image house-banner" role="img" aria-label="Contemporary luxury residence with a landscaped garden" />

      <section className="services section-pad" id="services">
        <div className="section-intro">
          <SectionEyebrow>Our</SectionEyebrow>
          <h2>Service</h2>
          <p>We bring thoughtful design and architectural expertise together to create homes that reflect individual lifestyles. From the first concept to the finest details, every space is shaped with purpose and precision.</p>
        </div>
        <div className="service-gallery">
          <figure className="service-card service-card-tall">
            <img src="/home-exterior.png" alt="Architectural planning for a custom residence" />
            <figcaption>Architectural design</figcaption>
          </figure>
          <figure className="service-card service-card-mid">
            <img src="/home-interior.png" alt="Warm contemporary interior with a floating staircase" />
            <figcaption>Design &amp; build</figcaption>
          </figure>
          <figure className="service-card service-card-tall">
            <img src="/home-hero.png" alt="A modern home set within a lush garden" />
            <figcaption>Interior design &amp; construction</figcaption>
          </figure>
        </div>
        <div className="service-footer">
          <p>At Array, we bring architecture, interior design, and construction together to create thoughtfully designed homes. Every project is tailored to your vision, with a focus on individuality, functionality, and timeless design.</p>
          <a className="outline-link dark-link" href="#contact">Explore our service <span>⟶</span></a>
        </div>
      </section>

      <section className="projects section-pad" id="projects">
        <div className="projects-heading">
          <div><SectionEyebrow>Our</SectionEyebrow><h2>Project</h2></div>
          <a className="outline-link" href="#contact">Explore our project <span>⟶</span></a>
        </div>
        <div className="project-grid">
          <a className="project-card project-wide" href="#contact"><img src="/home-hero.png" alt="Contemporary U-Lux Haven home with swimming pool" /><span>U-Lux Haven</span></a>
          <a className="project-card project-small" href="#contact"><img src="/home-exterior.png" alt="Modern residence in Sawasdee 43" /><span>สวัสดี 43</span></a>
          <a className="project-card project-small project-mobile-card" href="#contact"><img src="/home-exterior.png" alt="Modern family home in Bang Yai" /><span>บางใหญ่</span></a>
          <a className="project-card project-wide project-low" href="#contact"><img src="/home-night.png" alt="Illuminated home in Lat Phrao 80" /><span>ลาดพร้าว 80</span></a>
        </div>
      </section>

      <section className="manifesto" id="insights">
        <SectionEyebrow>The art of living</SectionEyebrow>
        <h2>Beyond <span>the design</span></h2>
      </section>

      <section className="architecture-feature">
        <div className="architecture-image" role="img" aria-label="Architectural elevation of a contemporary home" />
        <p>A home is more than architecture. It is a reflection of the people who live in it. From carefully selected materials to thoughtful interiors and considered innovations, every detail is shaped around the way you live.</p>
      </section>

      <section className="living-grid section-pad">
        <figure className="living-item living-materials"><img src="/home-exterior.png" alt="Natural stone and timber materials in a residence" /><figcaption>Thoughtful materials</figcaption></figure>
        <figure className="living-item living-smart"><img src="/home-hero.png" alt="A connected luxury home with integrated lighting" /><figcaption>Smart innovation</figcaption></figure>
        <figure className="living-item living-built"><img src="/home-interior.png" alt="Bespoke timber cabinetry and interior finishes" /><figcaption>Bespoke built-in</figcaption></figure>
        <figure className="living-item living-interior"><img src="/home-interior.png" alt="Quiet, tailored living room interior" /><figcaption>Interior &amp; furniture</figcaption></figure>
      </section>

      <section className="process">
        <div className="process-background" />
        <div className="process-title"><SectionEyebrow>Working process</SectionEyebrow><h2>From vision to handover</h2></div>
        <div className="process-steps">
          <article><small>01</small><h3>Consult</h3><p>Design brief &amp; site assessment</p></article>
          <article><small>02</small><h3>Design</h3><p>Concept, plans &amp; cost proposal</p></article>
          <article><small>03</small><h3>Build</h3><p>Project plan &amp; progress updates</p></article>
          <article><small>04</small><h3>Handover</h3><p>Handover &amp; Array care</p></article>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-background" />
        <div className="contact-copy">
          <SectionEyebrow>Start a conversation</SectionEyebrow>
          <h2>Let’s shape<br />what comes next.</h2>
          <p>Every home has its own story. Tell us a little about your plans, and our team will be in touch to understand your needs and explore the next steps together.</p>
        </div>
        <form className="contact-form">
          <label>Contact name<input type="text" name="name" /></label>
          <label>Phone number<input type="tel" name="phone" /></label>
          <label className="form-wide">Estimated construction budget<select name="budget" defaultValue=""><option value="" disabled>Select a budget range</option><option>฿10–20 million</option><option>฿20–40 million</option><option>฿40 million+</option></select></label>
          <label className="form-wide">Construction location<select name="location" defaultValue=""><option value="" disabled>Select a location</option><option>Bangkok</option><option>Greater Bangkok</option><option>Other</option></select></label>
          <label className="form-wide">Expected project start date<select name="startDate" defaultValue=""><option value="" disabled>Select a timeframe</option><option>Within 6 months</option><option>Within 12 months</option><option>More than 12 months</option></select></label>
          <button className="form-submit" type="button">Request a consultation <span>⟶</span></button>
          <p className="privacy-note">Your information will be used to follow up about your project, in accordance with our privacy policy.</p>
        </form>
      </section>

      <footer className="site-footer">
        <div className="footer-callout"><h2>Let’s bring your vision to life</h2><a href="#contact">Request a consultation ↗</a></div>
        <div className="footer-main">
          <div className="footer-brand"><BrandMark light /><p>Bespoke homes designed<br />around the way you live.</p></div>
          <div className="footer-column"><h3>Explore Array</h3><a href="#top">Home</a><a href="#about">About us</a><a href="#design">Design collection</a><a href="#projects">Our projects</a><a href="#insights">Insights</a><a href="#contact">Contact us</a></div>
          <div className="footer-column"><h3>Our services</h3><a href="#services">Architectural design</a><a href="#services">Design &amp; build</a><a href="#services">Interior design</a><a href="#services">Interior &amp; construction</a></div>
          <div className="footer-column footer-contact"><h3>Contact</h3><a href="tel:+66941268788">094-612-8788</a><a href="tel:+662541541">02-541-541</a><p>410/46–50 Soi Ratchadaphisek 24,<br />Sam Sen Nok, Huai Khwang,<br />Bangkok 10310, Thailand</p><p>Monday–Saturday, 09:00–17:00</p></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Array Home Builder</span><div><a href="#contact">Privacy policy</a><a href="#top" aria-label="Instagram">Instagram ↗</a><a href="#top" aria-label="Facebook">Facebook ↗</a></div></div>
      </footer>
    </main>
  )
}
