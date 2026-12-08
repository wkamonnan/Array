'use client'

import { useEffect, useState } from 'react'

const steps = [
  {
    id: 'consult',
    number: '01',
    title: 'Consult',
    detail: 'Discuss your lifestyle, needs and budget, then survey the site and assess its conditions.',
    summary: 'Design brief & site assessment',
  },
  {
    id: 'design',
    number: '02',
    title: 'Design',
    detail: 'Develop the home concept, floor plans and 3D views, then refine design details and costs.',
    summary: 'Concept, plans & cost proposal',
  },
  {
    id: 'build',
    number: '03',
    title: 'Build',
    detail: 'Confirm the contract and permits, then begin construction with quality and progress monitoring.',
    summary: 'Project plan & progress updates',
  },
  {
    id: 'handover',
    number: '04',
    title: 'Handover',
    detail: 'Inspect and test the completed home, hand it over and provide after-sales support through ARRAY CARE.',
    summary: 'Handover & Array care',
  },
]

export default function ProcessSteps() {
  const [openStep, setOpenStep] = useState(null)

  useEffect(() => {
    const syncWithSidebar = () => {
      const menuToggle = document.querySelector('.menu-toggle')
      const processSection = document.querySelector('.process')
      const sidebarMode = menuToggle && getComputedStyle(menuToggle).display !== 'none'

      processSection?.classList.toggle('process--responsive', Boolean(sidebarMode))
    }

    syncWithSidebar()
    window.addEventListener('resize', syncWithSidebar)
    return () => {
      window.removeEventListener('resize', syncWithSidebar)
      document.querySelector('.process')?.classList.remove('process--responsive')
    }
  }, [])

  return (
    <div className="process-steps">
      {steps.map((step, index) => (
        <article className={`process-step process-step-${step.id}${openStep === index ? ' is-open' : ''}`} key={step.id}>
          <button
            className="process-step-trigger"
            type="button"
            aria-expanded={openStep === index}
            onClick={() => setOpenStep(openStep === index ? null : index)}
          >
            <small>{step.number}</small>
            <h3>{step.title}</h3>
          </button>
          <p className="process-step-detail">{step.detail}</p>
          <p className="process-step-summary">{step.summary}</p>
        </article>
      ))}
    </div>
  )
}
