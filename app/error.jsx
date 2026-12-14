'use client'

import ErrorPage from './components/ErrorPage.jsx'

export default function Error({ reset }) {
  return (
    <ErrorPage
      status="500"
      title="Something went wrong"
      description="Sorry, an unexpected error occurred. Please try again in a moment."
      actionLabel="Try again"
      onAction={reset}
    />
  )
}
