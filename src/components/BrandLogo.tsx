import { BRAND_LOGO } from '../config/site'

/** Placeholder logo box. Replace with the real logo asset later. */
export function BrandLogo({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex h-9 items-center justify-center rounded-[3px] border border-dashed border-espresso/60 px-3 font-mono text-xs font-semibold tracking-wide text-espresso ${className}`}
    >
      {BRAND_LOGO}
    </span>
  )
}
