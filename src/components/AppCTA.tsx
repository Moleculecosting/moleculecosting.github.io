import type { ReactNode } from 'react'
import { IS_APP_LIVE } from '../config/site'

interface AppCTAProps {
  href: string
  onRequestAccess: () => void
  className?: string
  children: ReactNode
}

/**
 * Button wired to the app config.
 * IS_APP_LIVE = true  -> a normal link to `href`.
 * IS_APP_LIVE = false -> opens the Request Early Access modal instead.
 */
export function AppCTA({ href, onRequestAccess, className = '', children }: AppCTAProps) {
  if (IS_APP_LIVE) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" onClick={onRequestAccess} className={className} aria-haspopup="dialog">
      {children}
    </button>
  )
}
