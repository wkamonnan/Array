'use client'

import ErrorPage from './components/ErrorPage.jsx'

export default function GlobalError({ reset }) {
  return (
    <html lang="en">
      <body>
        <ErrorPage
          status="500"
          title="Something went wrong"
          description="Sorry, an unexpected error occurred. Please try again in a moment."
          actionLabel="Try again"
          onAction={reset}
        />
      </body>
    </html>
  )
}
