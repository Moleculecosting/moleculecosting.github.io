import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { APP_URL, NAV_LINKS, SIGN_IN_URL } from '../config/site'
import { AppCTA } from './AppCTA'
import { BrandLogo } from './BrandLogo'

export function Navbar({ onRequestAccess }: { onRequestAccess: () => void }) {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  // Close the mobile menu on Escape and when resizing up to desktop.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const mq = window.matchMedia('(min-width: 1024px)')
    const onMq = () => mq.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      document.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [open])

  const close = () => setOpen(false)
  const openAccess = () => {
    close()
    onRequestAccess()
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-alabaster/95 backdrop-blur supports-[backdrop-filter]:bg-alabaster/85">
      <nav aria-label="Primary" className="container-site flex h-16 items-center justify-between gap-6">
        <a href="#top" className="shrink-0" aria-label="Back to top">
          <BrandLogo />
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-body transition-colors hover:text-espresso"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <AppCTA href={SIGN_IN_URL} onRequestAccess={onRequestAccess} className="btn-secondary py-2">
            Sign In
          </AppCTA>
          <AppCTA href={APP_URL} onRequestAccess={onRequestAccess} className="btn-primary py-2">
            Launch App
          </AppCTA>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-line text-espresso transition-colors hover:bg-taupe lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-line bg-alabaster lg:hidden"
      >
        <div className="container-site py-4">
          <ul className="flex flex-col">
            {NAV_LINKS.map((l) => (
              <li key={l.href} className="border-b border-line/70 last:border-b-0">
                <a
                  href={l.href}
                  onClick={close}
                  className="block py-3 text-base font-medium text-ink transition-colors hover:text-espresso"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <AppCTA href={SIGN_IN_URL} onRequestAccess={openAccess} className="btn-secondary">
              Sign In
            </AppCTA>
            <AppCTA href={APP_URL} onRequestAccess={openAccess} className="btn-primary">
              Launch App
            </AppCTA>
          </div>
        </div>
      </div>
    </header>
  )
}
