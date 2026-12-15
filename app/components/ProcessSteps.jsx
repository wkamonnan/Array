'use client'

import { useState } from 'react'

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

  return (
    <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 px-6 md:grid-cols-2 xl:grid-cols-4">
      {steps.map((step, index) => (
        <article className={`border-t border-white/60 px-2 py-6 md:px-5 md:py-8 ${openStep === index ? 'bg-array-navy/20' : ''}`} key={step.id}>
          <button
            className="grid w-full grid-cols-[2.5rem_1fr] items-center gap-4 text-left text-white"
            type="button"
            aria-expanded={openStep === index}
            onClick={() => setOpenStep(openStep === index ? null : index)}
          >
            <small className="text-array-gold">{step.number}</small>
            <h3 className="text-2xl uppercase md:text-3xl">{step.title}</h3>
          </button>
          <p className={`ml-14 mt-3 text-sm leading-6 text-white/75 ${openStep === index ? 'block' : 'hidden'}`}>{step.detail}</p>
          <p className="ml-14 mt-3 text-sm tracking-wide text-array-gold md:text-base">{step.summary}</p>
        </article>
      ))}
    </div>
  )
}
