import { useEffect, useState } from 'react'
import { nav, site } from '../data/content.js'
import ThemeToggle from './ThemeToggle.jsx'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the section currently in view
  useEffect(() => {
    const els = nav.map((n) => document.getElementById(n.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // Close mobile menu with Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const link = (n) => (
    <a
      href={`#${n.id}`}
      onClick={() => setOpen(false)}
      aria-current={active === n.id ? 'true' : undefined}
      className={`inline-flex items-center gap-2 py-1 text-sm transition-colors hover:text-ink ${
        active === n.id ? 'font-medium text-ink' : 'text-muted'
      }`}
    >
      {/* Small accent dot marks the active section */}
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full bg-accent transition-[opacity,transform] duration-200 motion-reduce:transition-none ${
          active === n.id ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
        }`}
      />
      {n.label}
    </a>
  )

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <header
        className={`sticky top-0 z-40 transition-colors ${
          scrolled || open ? 'border-b border-line bg-paper/85 backdrop-blur' : 'border-b border-transparent'
        }`}
      >
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="font-display text-lg font-semibold tracking-tight">
            {site.name}
          </a>
          <div className="flex items-center gap-6">
            <ul className="hidden items-center gap-6 lg:flex">
              {nav.map((n) => (
                <li key={n.id}>{link(n)}</li>
              ))}
            </ul>
            <ThemeToggle />
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </nav>
        {open && (
          <ul id="mobile-menu" className="mx-auto grid max-w-6xl gap-3 px-5 pb-5 sm:px-8 lg:hidden">
            {nav.map((n) => (
              <li key={n.id}>{link(n)}</li>
            ))}
          </ul>
        )}
      </header>
    </>
  )
}
