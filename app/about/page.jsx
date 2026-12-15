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
    <main className="bg-white">
      <section className="relative h-[100svh] min-h-[620px] overflow-hidden bg-array-navy" id="top" aria-label="About Array">
        <AboutHeroCarousel />
      </section>
      <Navbar homePage />

      <section className="px-6 py-16 text-center md:px-12 md:py-24">
        <p className="mx-auto max-w-5xl font-display text-3xl leading-tight text-array-navy md:text-5xl">A home is a reflection of who you are<br className="hidden md:block" /> shaped by your individuality, aspirations, and the way you live.</p>
      </section>

      <section className="grid gap-4 px-4 md:grid-cols-2 md:px-8" id="about">
        <div className="h-[65vh] min-h-[430px] md:h-[calc(100svh-2rem)]">
          <img className="h-full w-full object-cover" src="/about-who-main.jpg" alt="Sculptural staircase and warm contemporary living space" />
        </div>
        <div className="flex min-h-[65vh] flex-col justify-between md:min-h-0 md:h-[calc(100svh-2rem)]">
          <div className="grid h-[30vh] min-h-[180px] grid-cols-2 gap-2 md:h-[38%]">
            <img className="h-full w-full object-cover" src="/about-who-detail-1.jpg" alt="Sunlit modern minimalist lobby" />
            <img className="h-full w-full object-cover" src="/about-who-detail-2.jpg" alt="Warm wood-panelled interior corridor" />
          </div>
          <div className="ml-auto flex w-full max-w-2xl flex-1 flex-col justify-center py-8 text-left md:w-[88%] md:py-4">
            <span className="text-sm uppercase tracking-[0.2em] text-array-gold">Who we are</span>
            <h1 className="mt-3 text-3xl uppercase leading-tight text-array-navy md:text-5xl">Array Construction Co., Ltd.</h1>
            <p className="mt-4 text-justify text-base leading-7 text-slate-600 md:text-lg md:leading-8">A residential design and construction company specializing in bespoke homes. We bring architectural design, interior design, and construction together to deliver complete residential solutions.</p>
          </div>
        </div>
      </section>

      <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden bg-[url('/home-exterior.png')] bg-cover bg-center px-6 text-white">
        <div className="absolute inset-0 bg-array-navy/40" />
        <p className="relative font-display text-4xl md:text-7xl">Since March 18, 2004</p>
      </section>

      <section className="grid gap-8 px-6 py-16 md:grid-cols-2 md:items-center md:px-12 md:py-24">
        <div>
          <h2 className="text-4xl uppercase text-array-navy md:text-6xl">Our <span className="text-array-gold">philosophy</span></h2>
          <img className="mt-8 h-[220px] w-full object-cover md:h-[300px]" src="/philosophy1.jpg" alt="A selection of interior materials and finishes" />
          <p className="mt-6 max-w-xl leading-7 text-slate-600">Rooted in the idea of art for living, we believe every home should reflect the individuality and lifestyle of its owner. Through bespoke architecture and integrated interior design, we create spaces that bring each person’s vision to life.</p>
        </div>
        <img className="h-[50vh] min-h-[360px] w-full object-cover md:h-[75vh]" src="/philosophy2.jpg" alt="Warm contemporary living space" />
      </section>

      <section className="grid bg-array-navy text-white lg:grid-cols-[1.5fr_1fr]">
        <div className="grid min-h-[60vh] grid-cols-3">
          {[["/design1.jpg", "Modern architectural facade", "Design with purpose"], ["/design2.jpg", "Architectural concept and residence", "One vision, complete house"], ["/design3.jpg", "Construction project detail", "Personalized living"]].map(([src, alt, label]) => <figure key={src} className="relative min-w-0"><img className="h-full w-full object-cover grayscale" src={src} alt={alt} /><figcaption className="absolute inset-x-0 bottom-6 px-2 text-center text-xs italic text-white md:text-sm">{label}</figcaption></figure>)}
        </div>
        <div className="flex flex-col justify-center px-8 py-14 text-center md:px-16">
          <h2 className="text-4xl uppercase leading-tight md:text-6xl">Expertise in<br />every detail</h2>
          <p className="mx-auto mt-8 max-w-lg text-base leading-7 text-white/75 md:text-lg md:leading-8">From the first architectural concept to the final construction, Array brings together design expertise and construction knowledge to deliver a seamless home-building experience.</p>
        </div>
      </section>

      <section className="flex flex-col items-center bg-[#f4f1ec] px-6 py-20 text-center text-array-navy">
        <span className="text-sm uppercase tracking-[0.2em] text-array-gold">The Array approach</span>
        <strong className="mt-4 font-display text-5xl uppercase leading-none md:text-8xl">Up to 10<br />houses a year</strong>
        <p className="mt-6">Every home deserves close attention.</p>
      </section>

      <video className="block h-[70vh] min-h-[380px] w-full object-cover md:h-screen" aria-label="A considered design process" autoPlay loop muted playsInline aria-hidden="true">
        <source src="/interior.mp4" type="video/mp4" />
      </video>

      <section className="px-6 py-16 md:px-12 md:py-24">
        <header className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-3xl uppercase text-array-navy md:text-5xl">Our <span className="text-array-gold">standards</span> &amp; <span className="text-array-gold">team</span></h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">We take on a limited number of homes each year, allowing our team to stay closely involved in every project and give each home the attention it deserves.</p>
        </header>
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-[1.5fr_0.6fr] md:items-center">
          <img className="h-[55vh] min-h-[380px] w-full object-cover md:h-[70vh]" src="/founder.webp" alt="Array founder Prinya Thanathirakul" />
          <div className="px-2 py-5 md:px-8">
            <h3 className="text-3xl text-array-gold md:text-5xl">Prinya Thanathirakul</h3>
            <span className="mt-3 block text-xs uppercase tracking-[0.16em] text-array-gold">Architect &amp; Founder</span>
            <p className="mt-5 text-sm leading-7 text-slate-600 md:text-base">With over 20 years of experience in residential architecture and construction, our founder established Array Construction in 2004. Guided by architectural expertise, he leads the company’s approach to creating homes that balance aesthetics, functionality, budget, and construction quality.</p>
          </div>
        </div>
        <div className="mx-auto mt-8 grid max-w-6xl gap-2 sm:grid-cols-3">
          {teamGroups.map((team) => (
            <figure key={team.title}>
              <img className="h-[260px] w-full object-cover sm:h-[300px]" src={team.image} alt={team.alt} />
              <figcaption className="pt-2 text-xs uppercase text-array-navy">{team.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="grid md:min-h-[70vh] md:grid-cols-2" id="about-contact">
        <div className="min-h-[320px] bg-[url('/about-hero-3.jpg')] bg-cover bg-center" />
        <div className="flex flex-col justify-center bg-array-navy px-8 py-14 text-white md:px-16">
          <h2 className="text-4xl uppercase leading-tight md:text-6xl">Let’s create a home that<br />reflects you</h2>
          <p className="mt-6 text-white/75">Every home tells a different story.</p>
          <p className="mt-2 max-w-lg leading-7 text-white/75">Let Array help bring your vision to life through thoughtful architectural design.</p>
          <a className="mt-8 inline-flex w-fit items-center gap-5 border border-white/60 px-5 py-4 text-sm uppercase tracking-widest transition-colors hover:bg-array-gold" href="/#contact">Contact our team <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <Footer homePage />
    </main>
  )
}
