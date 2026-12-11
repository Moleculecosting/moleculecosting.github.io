import type { ReactNode } from 'react'

interface SectionHeadingProps {
  id: string
  title: string
  subtitle?: ReactNode
}

/** Left-aligned serif section title with the signature 48px x 3px accent bar. */
export function SectionHeading({ id, title, subtitle }: SectionHeadingProps) {
  return (
    <header className="max-w-3xl">
      <h2 id={id} className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      <span className="accent-bar mt-4" aria-hidden="true" />
      {subtitle ? (
        <p className="mt-6 font-serif text-lg leading-relaxed text-pretty text-body italic sm:text-xl">{subtitle}</p>
      ) : null}
    </header>
  )
}
