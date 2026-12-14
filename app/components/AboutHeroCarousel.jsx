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
      <div className="about-hero-slides" aria-hidden="true">
        {slides.map((src, index) => (
          <img
            className={`about-hero-slide${activeSlide === index ? ' is-active' : ''}`}
            src={src}
            alt=""
            key={src}
          />
        ))}
      </div>
      <div className="about-hero-dots" role="group" aria-label="Choose hero image">
        {slides.map((src, index) => (
          <button
            className={activeSlide === index ? 'is-active' : ''}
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
