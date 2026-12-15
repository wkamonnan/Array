import DesignCollection from './components/DesignCollection.jsx'
import Navbar from './components/Navbar.jsx'
import ProcessSteps from './components/ProcessSteps.jsx'
import Footer from './components/Footer.jsx'

function SectionEyebrow({ children }) {
  return <span className="block text-xs uppercase tracking-[0.2em] text-array-gold md:text-sm">{children}</span>
}

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <section className="relative flex h-[100svh] min-h-[620px] items-end overflow-hidden bg-array-navy px-6 pb-24 text-white md:px-12 md:pb-20" id="top">
        <video className="absolute inset-0 h-full w-full object-cover" autoPlay loop muted playsInline preload="auto" poster="/home-hero.png" aria-hidden="true">
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="relative z-10">
          <p className="font-display text-[clamp(1.5rem,9vw,2.75rem)] leading-[0.8] md:text-[clamp(4rem,10vw,10rem)]">ARRAY</p>
          <p className="mt-5 text-xl uppercase tracking-[0.16em] md:text-4xl">Luxury home builder</p>
        </div>
        <a className="absolute bottom-24 right-6 z-10 hidden items-center gap-6 border border-white/70 bg-white/5 px-5 py-4 text-sm uppercase tracking-widest backdrop-blur-md transition-colors hover:bg-array-gold md:inline-flex md:right-12" href="#contact">
          Book a consultation
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
          </svg>
        </a>
        <a className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-2xl" href="#about" aria-label="Scroll to about section">↓</a>
      </section>

      <section className="grid md:grid-cols-2" id="about">
        <div className="relative min-h-[420px] bg-[url('/home-interior.png')] bg-cover bg-center md:min-h-[620px]" />
        <div className="flex flex-col justify-center bg-array-navy px-7 py-14 text-white md:px-[8vw]">
            <h1 className="text-4xl leading-tight md:text-6xl">Architect-led luxury home builder</h1>
            <p className="mt-6 text-lg leading-8 text-white/70 md:text-xl">A personalized design-build approach for exceptional living.</p>
        </div>
        <div className="col-span-full grid grid-cols-2 gap-6 bg-array-navy px-6 py-8 text-white md:grid-cols-4 md:px-12" aria-label="Array at a glance">
          {[['20+', 'Years of experience'], ['60+', 'Home designs'], ['10', 'Homes / year'], ['500–800', 'Typical project scale (sq.m.)']].map(([value, label]) => <div className="border-l border-white/30 pl-4" key={label}><strong className="block font-display text-4xl md:text-5xl">{value}</strong><small className="text-xs text-white/70 md:text-sm">{label}</small></div>)}
        </div>
      </section>

      <DesignCollection />

      <div className="h-[45vh] min-h-[300px] bg-[url('/home-hero.png')] bg-cover bg-center" role="img" aria-label="Contemporary luxury residence with a landscaped garden" />

      <section className="px-6 py-20 md:px-12 md:py-28" id="services">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <SectionEyebrow>Our</SectionEyebrow>
          <h2 className="mt-2 text-[clamp(1.5rem,5vw,2.75rem)] uppercase md:text-7xl">Service</h2>
          <p className="max-w-2xl text-base leading-7 text-slate-600 md:text-lg">We bring thoughtful design and architectural expertise together to create homes that reflect individual lifestyles. From the first concept to the finest details, every space is shaped with purpose and precision.</p>
        </div>
        <svg className="absolute h-0 w-0" aria-hidden="true">
          <defs>
            <filter id="service-sketch" colorInterpolationFilters="sRGB">
              <feColorMatrix type="saturate" values="0" result="gray" />
              <feGaussianBlur in="gray" stdDeviation="0.55" result="soft" />
              <feConvolveMatrix
                in="soft"
                order="3"
                kernelMatrix="0 -1 0 -1 4 -1 0 -1 0"
                preserveAlpha="true"
                result="edges"
              />
              <feComponentTransfer in="edges">
                <feFuncR type="table" tableValues="1 0.25 0" />
                <feFuncG type="table" tableValues="1 0.25 0" />
                <feFuncB type="table" tableValues="1 0.25 0" />
              </feComponentTransfer>
            </filter>
          </defs>
        </svg>
        <div className="mx-auto mt-12 grid max-w-6xl items-center gap-4 md:grid-cols-3">
          <figure className="relative h-[380px] overflow-hidden md:h-[520px]">
            <img className="h-full w-full object-cover" src="/111.png" alt="Architectural planning for a custom residence" />
            <img className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity hover:opacity-70" style={{ filter: 'url(#service-sketch)' }} src="/11.png" alt="" aria-hidden="true" />
          </figure>
          <figure className="relative h-[320px] overflow-hidden md:h-[420px]">
            <img className="h-full w-full object-cover" src="/222.png" alt="Warm contemporary interior with a floating staircase" />
            <img className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity hover:opacity-70" style={{ filter: 'url(#service-sketch)' }} src="/22.png" alt="" aria-hidden="true" />
          </figure>
          <figure className="relative h-[380px] overflow-hidden md:h-[520px]">
            <img className="h-full w-full object-cover" src="/333.png" alt="A modern home set within a lush garden" />
            <img className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity hover:opacity-70" style={{ filter: 'url(#service-sketch)' }} src="/33.png" alt="" aria-hidden="true" />
          </figure>
        </div>
        <div className="mx-auto mt-10 flex max-w-6xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <p className="max-w-2xl leading-7 text-slate-600">At Array, we bring architecture, interior design, and construction together to create thoughtfully designed homes. Every project is tailored to your vision, with a focus on individuality, functionality, and timeless design.</p>
          <a className="inline-flex items-center gap-5 border border-array-navy px-5 py-4 text-sm uppercase tracking-widest transition-colors hover:bg-array-gold hover:text-white" href="#contact">
            Explore our service
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </section>

      <section className="px-6 py-20 md:px-12 md:py-28" id="projects">
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-6">
          <div><SectionEyebrow>Our</SectionEyebrow><h2 className="mt-2 text-[clamp(1.5rem,5vw,2.75rem)] uppercase md:text-7xl">Project</h2></div>
          <a className="hidden items-center gap-4 border border-array-navy px-5 py-4 text-xs uppercase tracking-widest md:inline-flex" href="#contact">Explore our project <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg></a>
        </div>
        <div className="mx-auto mt-10 grid max-w-6xl gap-4 sm:grid-cols-2">
          <a className="group relative h-[300px] overflow-hidden md:col-span-2 md:h-[480px]" href="#contact"><img className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" src="/u-lux.png" alt="Contemporary U-Lux Haven home with swimming pool" /><span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-2xl text-white">U-Lux Haven</span></a>
          <a className="group relative h-[300px] overflow-hidden" href="#contact"><img className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" src="/สุขสวัสดิ์.png" alt="Modern residence in Sawasdee 43" /><span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-xl text-white">สุขสวัสดิ์ 43</span></a>
          <a className="group relative h-[300px] overflow-hidden" href="#contact"><img className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" src="/บางใหญ่.png" alt="Modern family home in Bang Yai" /><span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-xl text-white">บางใหญ่</span></a>
          <a className="group relative h-[300px] overflow-hidden md:col-span-2 md:h-[420px]" href="#contact"><img className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" src="/home-night.png" alt="Illuminated home in Lat Phrao 80" /><span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-2xl text-white">ลาดพร้าว 80</span></a>
        </div>
        <a className="mt-8 inline-flex items-center gap-4 border border-array-navy px-5 py-4 text-xs uppercase tracking-widest md:hidden" href="#contact">Explore our project <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
          </svg></a>
      </section>

      <section className="flex min-h-[55vh] flex-col justify-center bg-array-navy px-6 py-20 text-white md:min-h-[70vh] md:px-12" id="insights">
        <SectionEyebrow>The art of living</SectionEyebrow>
        <h2 className="mt-5 text-[clamp(1rem,4vw,1.5rem)] uppercase leading-[0.95] md:text-[clamp(2.75rem,8vw,7rem)]">Beyond <span className="text-array-gold">the design</span></h2>
      </section>

      <section className="grid md:grid-cols-2">
        <div className="min-h-[420px] bg-[url('/design1.jpg')] bg-cover bg-center md:min-h-[620px]" role="img" aria-label="Architectural elevation of a contemporary home" />
        <p className="flex items-center bg-[#f4f1ec] px-7 py-14 text-lg leading-8 text-array-navy md:px-[8vw] md:text-2xl">A home is more than architecture. It is a reflection of the people who live in it. From carefully selected materials to thoughtful interiors and considered innovations, every detail is shaped around the way you live.</p>
      </section>

      <section className="grid gap-4 px-6 py-16 sm:grid-cols-2 md:px-12 md:py-24">
        {[["/1.png", "Natural stone and timber materials in a residence", "Thoughtful materials"], ["/2.png", "A connected luxury home with integrated lighting", "Smart innovation"], ["/3.png", "Bespoke timber cabinetry and interior finishes", "Bespoke built-in"], ["/4.png", "Quiet, tailored living room interior", "Interior & furniture"]].map(([src, alt, label]) => <figure className="group relative h-[300px] overflow-hidden md:h-[430px]" key={src}><img className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" src={src} alt={alt} /><figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 text-lg text-white">{label}</figcaption></figure>)}
      </section>

      <section className="relative overflow-hidden bg-array-navy px-0 py-16 text-white md:py-24">
        <video className="absolute inset-0 h-full w-full object-cover opacity-30" autoPlay loop muted playsInline aria-hidden="true">
          <source src="/video-footer.mp4" type="video/mp4" />
        </video>
        <div className="relative z-10 mx-auto mb-10 max-w-6xl px-6 md:px-12"><SectionEyebrow>Working process</SectionEyebrow><h2 className="mt-3 text-4xl uppercase md:text-6xl">From vision to handover</h2></div>
        <ProcessSteps />
      </section>

      <section className="relative grid gap-10 overflow-hidden bg-array-navy px-6 py-16 text-white md:grid-cols-2 md:px-12 md:py-24" id="contact">
        <div className="absolute inset-0 bg-[url('/home-hero.png')] bg-cover bg-center opacity-20" />
        <div className="relative">
          <h2 className="text-4xl uppercase leading-tight md:text-6xl">Let’s shape<br />what comes next.</h2>
          <p className="mt-6 max-w-xl leading-7 text-white/75">Every home has its own story. Tell us a little about your plans, and our team will be in touch to understand your needs and explore the next steps together.</p>
        </div>
        <form className="relative grid grid-cols-2 gap-x-5 gap-y-7">
          <label className="flex flex-col gap-3 text-xs uppercase tracking-wide">Contact name<input className="border-b border-white/60 bg-transparent py-3 outline-none focus:border-array-gold" type="text" name="name" /></label>
          <label className="flex flex-col gap-3 text-xs uppercase tracking-wide">Phone number<input className="border-b border-white/60 bg-transparent py-3 outline-none focus:border-array-gold" type="tel" name="phone" /></label>
          <label className="col-span-2 flex flex-col gap-3 text-xs uppercase tracking-wide">Estimated construction budget<select className="border-b border-white/60 bg-transparent py-3 text-sm normal-case outline-none focus:border-array-gold" name="budget" defaultValue=""><option value="" disabled>Select a budget range</option><option>฿10–20 million</option><option>฿20–40 million</option><option>฿40 million+</option></select></label>
          <label className="col-span-2 flex flex-col gap-3 text-xs uppercase tracking-wide">Construction location<select className="border-b border-white/60 bg-transparent py-3 text-sm normal-case outline-none focus:border-array-gold" name="location" defaultValue=""><option value="" disabled>Select a location</option><option>Bangkok</option><option>Greater Bangkok</option><option>Other</option></select></label>
          <label className="col-span-2 flex flex-col gap-3 text-xs uppercase tracking-wide">Expected project start date<select className="border-b border-white/60 bg-transparent py-3 text-sm normal-case outline-none focus:border-array-gold" name="startDate" defaultValue=""><option value="" disabled>Select a timeframe</option><option>Within 6 months</option><option>Within 12 months</option><option>More than 12 months</option></select></label>
          <button className="col-span-2 border border-white/60 bg-array-gold px-5 py-4 text-xs uppercase tracking-widest md:bg-transparent md:hover:bg-array-gold" type="button">
            Request a consultation
          </button>
          <p className="col-span-2 text-center text-xs leading-5 text-white/70">Your information will be used to follow up about your project, in accordance with our privacy policy.</p>
        </form>
      </section>

      <Footer />
    </main>
  )
}
