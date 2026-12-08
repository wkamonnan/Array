'use client'

import { useDesignSelection } from '../hooks/useDesignSelection.js'

export default function DesignCollection() {
  const { styles, activeIndex, activeStyle, getSlidePosition, selectStyle } = useDesignSelection()

  return (
    <section className="design-section" id="design">
      <div className="design-content">
        <div className="design-heading" aria-live="polite">
          <span className="design-number">{activeStyle.number}</span>
          <h2 key={`${activeStyle.id}-title`}>{activeStyle.title}</h2>
          <h3 key={`${activeStyle.id}-subtitle`}>{activeStyle.subtitle}</h3>
          <p key={`${activeStyle.id}-description`}>{activeStyle.description}</p>
        </div>

        <div className="design-carousel" role="group" aria-label="Architectural styles">
          {styles.map((style, index) => {
            const position = getSlidePosition(index)
            const isActive = index === activeIndex

            return (
              <figure
                className={`design-slide design-slide-${position}`}
                key={style.id}
                aria-hidden={!isActive}
              >
                <img src={style.image} alt={isActive ? style.alt : ''} />
                {isActive && <figcaption>{style.title}</figcaption>}
              </figure>
            )
          })}
        </div>

        <nav className="style-list" aria-label="Choose an architectural style">
          {styles.map((style, index) => (
            <button
              key={style.id}
              className={index === activeIndex ? 'selected' : ''}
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
