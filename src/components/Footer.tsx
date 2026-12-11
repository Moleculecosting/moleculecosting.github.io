import { Mail } from 'lucide-react'
import { CONTACT_EMAIL, NAV_LINKS, PLATFORM_NAME } from '../config/site'
import { BrandLogo } from './BrandLogo'

export function Footer() {
  return (
    <footer className="border-t border-line bg-alabaster">
      <div className="container-site py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="space-y-4">
            <BrandLogo />
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-center gap-2 text-sm text-body transition-colors hover:text-espresso"
            >
              <Mail className="h-4 w-4 text-stone" aria-hidden="true" />
              {CONTACT_EMAIL}
            </a>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3 sm:flex sm:flex-wrap sm:gap-x-8">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm font-medium text-body transition-colors hover:text-espresso">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" className="text-sm font-medium text-body transition-colors hover:text-espresso">
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-10 border-t border-line pt-6">
          <p className="text-xs text-stone">© 2026 {PLATFORM_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
