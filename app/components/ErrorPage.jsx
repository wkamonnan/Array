import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

export default function ErrorPage({
  status,
  title,
  description,
  actionLabel = 'Back to homepage',
  actionHref = '/',
  onAction,
}) {
  return (
    <main className="error-page">
      <section className="error-hero" id="top">
        <div className="error-background" aria-hidden="true" />
        <Navbar homePage />
        <div className="error-content">
          <p className="error-code">{status}</p>
          <div className="error-copy-glass">
            <h1>{title}</h1>
            <p className="error-description">{description}</p>
          </div>
          {onAction ? (
            <button className="error-action" type="button" onClick={onAction}>
              {actionLabel}<span aria-hidden="true">→</span>
            </button>
          ) : (
            <a className="error-action" href={actionHref}>
              {actionLabel}<span aria-hidden="true">→</span>
            </a>
          )}
        </div>
      </section>
      <Footer homePage />
    </main>
  )
}
