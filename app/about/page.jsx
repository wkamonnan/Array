import './about.css'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import AboutHeroCarousel from '../components/AboutHeroCarousel.jsx'

export const metadata = {
  title: 'About Array | Array Home Builder',
  description: 'Learn about Array’s design-build approach, philosophy, and team.',
}

const teamGroups = [
  { title: 'Sales & Design Team', image: '/home-interior.png', alt: 'Interior materials and finishes' },
  { title: 'Construction Management Team', image: '/333.png', alt: 'Residential construction in progress' },
  { title: 'Administration Team', image: '/pics2.png', alt: 'Contemporary residential project' },
]

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-hero" id="top" aria-label="About Array">
        <AboutHeroCarousel />
      </section>
      <Navbar homePage />

      <section className="about-statement">
        <p>A home is a reflection of who you are<br />shaped by your individuality, aspirations, and the way you live.</p>
      </section>

      <section className="about-company" id="about">
        <div className="about-company-gallery">
          <img className="about-company-main" src="/about-who-main.jpg" alt="Sculptural staircase and warm contemporary living space" />
        </div>
        <div className="about-company-side">
          <div className="about-company-details">
            <img src="/about-who-detail-1.jpg" alt="Sunlit modern minimalist lobby" />
            <img src="/about-who-detail-2.jpg" alt="Warm wood-panelled interior corridor" />
          </div>
          <div className="about-company-copy">
            <h1>Array Construction Co., Ltd.</h1>
            <p>A residential design and construction company specializing in bespoke homes. We bring architectural design, interior design, and construction together to deliver complete residential solutions.</p>
          </div>
        </div>
      </section>

      <section className="about-since">
        <div className="about-since-image" />
        <p>Since March 18, 2004</p>
      </section>

      <section className="about-philosophy">
        <div className="about-philosophy-copy">
          <h2>Our <span>philosophy</span></h2>
          <img src="/philosophy1.jpg" alt="A selection of interior materials and finishes" />
          <p>Rooted in the idea of art for living, we believe every home should reflect the individuality and lifestyle of its owner. Through bespoke architecture and integrated interior design, we create spaces that bring each person’s vision to life.</p>
        </div>
        <img className="about-philosophy-main" src="/philosophy2.jpg" alt="Warm contemporary living space" />
      </section>

      <section className="about-expertise">
        <div className="about-expertise-gallery">
          <figure><img src="/design1.jpg" alt="Modern architectural facade" /><figcaption>Design with purpose</figcaption></figure>
          <figure><img src="/design2.jpg" alt="Architectural concept and residence" /><figcaption>One vision, <br /> complete house</figcaption></figure>
          <figure><img src="/design3.jpg" alt="Construction project detail" /><figcaption>Personalized living</figcaption></figure>
        </div>
        <div className="about-expertise-copy">
          <h2>Expertise in<br />every detail</h2>
          <p>From the first architectural concept to the final construction, Array brings together design expertise and construction knowledge to deliver a seamless home-building experience.</p>
        </div>
      </section>

      <section className="about-capacity">
        <span>The Array approach</span>
        <strong>Up to 10<br />houses a year</strong>
        <p>Every home deserves close attention.</p>
      </section>

      <video className="about-materials" aria-label="A considered design process"  autoPlay loop muted playsInline aria-hidden="true">
        <source src="/interior.mp4" alt="Interior finishes considered for a residential project" />
      </video>

      <section className="about-team">
        <header className="about-team-heading">
          <h2>Our <span>standards</span> &amp; <span>team</span></h2>
          <p>We take on a limited number of homes each year, allowing our team to stay closely involved in every project and give each home the attention it deserves.</p>
        </header>
        <div className="about-founder">
          <img src="/founder.webp" alt="Array founder Prinya Thanathirakul" />
          <div className="about-founder-bio">
            <div className="about-founder-heading">
              <h3>Prinya Thanathirakul</h3>
              <span className="about-eyebrow">Architect &amp; Founder</span>
            </div>
            <p>With over 20 years of experience in residential architecture and construction, our founder established Array Construction in 2004. Guided by architectural expertise, he leads the company’s approach to creating homes that balance aesthetics, functionality, budget, and construction quality.</p>
          </div>
        </div>
        <div className="about-team-grid">
          {teamGroups.map((team) => (
            <figure key={team.title}>
              <img src={team.image} alt={team.alt} />
              <figcaption>{team.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="about-contact-cta" id="about-contact">
        <div className="about-contact-image" />
        <div className="about-contact-panel">
          <h2>Let’s create a home that<br />reflects you</h2>
          <p>Every home tells a different story.</p>
          <p>Let Array help bring your vision to life through thoughtful architectural design.</p>
          <a className="outline-link" href="/#contact">Contact our team <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <Footer homePage />
    </main>
  )
}
