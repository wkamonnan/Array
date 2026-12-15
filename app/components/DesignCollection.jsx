'use client'

import { useDesignSelection } from '../hooks/useDesignSelection.js'

export default function DesignCollection() {
  const { styles, activeIndex, activeStyle, getSlidePosition, selectStyle } = useDesignSelection()

  return (
    <section className="relative min-h-[780px] overflow-hidden bg-array-navy px-6 py-20 text-white md:min-h-[850px] md:px-12" id="design">
      <div className="relative mx-auto min-h-[680px] max-w-[1500px]">
        <div className="relative z-20 max-w-xl" aria-live="polite">
          <span className="text-sm tracking-widest text-array-gold">{activeStyle.number}</span>
          <h2 className="mt-4 text-5xl uppercase leading-none md:text-7xl" key={`${activeStyle.id}-title`}>{activeStyle.title}</h2>
          <h3 className="mt-3 text-xl uppercase tracking-widest text-white/70" key={`${activeStyle.id}-subtitle`}>{activeStyle.subtitle}</h3>
          <p className="mt-5 max-w-md text-sm leading-6 text-white/70 md:text-base" key={`${activeStyle.id}-description`}>{activeStyle.description}</p>
        </div>

        <div className="absolute inset-x-0 top-[260px] h-[330px] md:top-[290px] md:h-[390px]" role="group" aria-label="Architectural styles">
          {styles.map((style, index) => {
            const position = getSlidePosition(index)
            const isActive = index === activeIndex

            return (
              <button
                className={`absolute top-0 h-full overflow-hidden border border-white/20 transition-all duration-700 ${position === 'active' ? 'left-[18%] z-10 w-[64%] md:left-[25%] md:w-[50%]' : position === 'previous' ? 'left-0 z-0 w-[25%] opacity-60' : position === 'next' ? 'right-0 z-0 w-[25%] opacity-60' : 'left-1/2 w-0 opacity-0'}`}
                key={style.id}
                type="button"
                aria-label={`View ${style.navLabel}`}
                aria-pressed={isActive}
                onClick={() => selectStyle(index)}
              >
                <img className="h-full w-full object-cover" src={style.image} alt="" />
                <span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white/15 backdrop-blur-lg" aria-hidden="true">
                  <svg className="h-5 w-5 fill-none stroke-white stroke-[1.5]" viewBox="0 0 24 24" fill="none">
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </span>
              </button>
            )
          })}
        </div>

        <nav
          className="absolute bottom-0 left-0 z-20 flex w-full flex-wrap gap-2 border-t border-white/25 pt-5 md:gap-6"
          aria-label="Choose an architectural style"
        >
          {styles.map((style, index) => (
            <button
              key={style.id}
              className={`px-2 py-2 text-xs uppercase tracking-widest transition-colors md:text-sm ${index === activeIndex ? 'text-array-gold' : 'text-white/60 hover:text-white'}`}
              type="button"
              aria-pressed={index === activeIndex}
              onClick={() => selectStyle(index)}
            >
              {style.navLabel}
            </button>
          ))}
        </nav>
      </div>

    </section>
  )
}
