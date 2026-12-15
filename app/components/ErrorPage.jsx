export default function ErrorPage({
  status,
  title,
  description,
  actionLabel = 'Back to homepage',
  actionHref = '/',
  onAction,
}) {
  return (
    <main className="min-h-screen bg-array-navy text-white">
      <section className="relative flex min-h-screen items-center overflow-hidden px-6 py-28 md:px-12" id="top">
        <div className="absolute inset-0 bg-[url('/home-hero.png')] bg-cover bg-center opacity-35" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-5xl">
          <p className="font-display text-[clamp(8rem,30vw,24rem)] leading-none text-white/10">{status}</p>
          <div className="-mt-8 max-w-2xl border border-white/25 bg-array-navy/45 p-6 backdrop-blur-xl md:-mt-20 md:p-12">
            <h1 className="text-4xl leading-tight md:text-6xl">{title}</h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/75 md:text-lg">{description}</p>
          </div>
          {onAction ? (
            <button className="mt-8 inline-flex items-center gap-6 border border-white/60 px-6 py-4 uppercase tracking-widest transition-colors hover:bg-array-gold" type="button" onClick={onAction}>
              {actionLabel}<span aria-hidden="true">→</span>
            </button>
          ) : (
            <a className="mt-8 inline-flex items-center gap-6 border border-white/60 px-6 py-4 uppercase tracking-widest transition-colors hover:bg-array-gold" href={actionHref}>
              {actionLabel}<span aria-hidden="true">→</span>
            </a>
          )}
        </div>
      </section>

    </main>
  )
}
