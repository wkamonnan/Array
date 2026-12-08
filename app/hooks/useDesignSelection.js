'use client'

import { useState } from 'react'
import { designStyles } from '../data/designStyles.js'

export function useDesignSelection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const getSlidePosition = (index) => {
    const total = designStyles.length

    if (index === activeIndex) return 'active'
    if (index === (activeIndex - 1 + total) % total) return 'previous'
    if (index === (activeIndex + 1) % total) return 'next'

    return index < activeIndex ? 'before' : 'after'
  }

  return {
    styles: designStyles,
    activeIndex,
    activeStyle: designStyles[activeIndex],
    getSlidePosition,
    selectStyle: setActiveIndex,
  }
}
