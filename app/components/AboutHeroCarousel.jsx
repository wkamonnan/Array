'use client'

import { useEffect, useState } from 'react'

const slides = [
  '/about-hero-1.jpg',
  '/about-hero-2.jpg',
  '/about-hero-3.jpg',
  '/about-hero-4.jpg',
]

export default function AboutHeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <>
      <div className="absolute inset-0" aria-hidden="true">
        {slides.map((src, index) => (
          <img
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 motion-reduce:transition-none ${activeSlide === index ? 'opacity-100' : 'opacity-0'}`}
            src={src}
            alt=""
            key={src}
          />
        ))}
      </div>
      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2" role="group" aria-label="Choose hero image">
        {slides.map((src, index) => (
          <button
            className={`h-2 w-2 rounded-full border border-white transition-colors ${activeSlide === index ? 'bg-white' : 'bg-white/30'}`}
            type="button"
            aria-label={`Show hero image ${index + 1}`}
            aria-pressed={activeSlide === index}
            onClick={() => setActiveSlide(index)}
            key={src}
          />
        ))}
      </div>
    </>
  )
}
