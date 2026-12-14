import ErrorPage from './components/ErrorPage.jsx'

export default function NotFound() {
  return (
    <ErrorPage
      status="404"
      title="Page not found"
      description="Sorry, we couldn’t find the page you’re looking for. It may have been moved or no longer exists."
    />
  )
}
