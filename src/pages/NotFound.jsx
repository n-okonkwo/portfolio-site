import { site } from '../data/content.js'
import ThemeToggle from '../components/ThemeToggle.jsx'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="/" className="font-display text-lg font-semibold tracking-tight">
          {site.name}
        </a>
        <ThemeToggle />
      </header>
      <main className="mx-auto grid w-full max-w-6xl flex-1 content-center px-5 py-20 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          <span className="text-accent">404</span> / Not found
        </p>
        <h1 className="mt-5 max-w-2xl font-display text-5xl font-semibold leading-tight sm:text-6xl">
          This page isn&apos;t in the spec.
        </h1>
        <p className="mt-5 max-w-lg text-lg text-muted">The link may be old or mistyped.</p>
        <div className="mt-9">
          <a
            href="/"
            className="btn-primary"
          >
            <span aria-hidden="true">←</span> Back to the home page
          </a>
        </div>
      </main>
    </div>
  )
}
