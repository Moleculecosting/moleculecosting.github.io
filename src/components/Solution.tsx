import { Calculator, Factory, LayoutTemplate, MousePointerClick } from 'lucide-react'
import { SectionHeading } from './SectionHeading'

const PILLARS = [
  {
    icon: Calculator,
    title: 'Automated Calculations',
    body: 'Instant mass balance, energy balance, and cost rollups without manual formula wiring.',
  },
  {
    icon: Factory,
    title: 'Tentative CapEx & Toller Evaluation',
    body: 'Preliminary capital estimates and manufacturing site feasibility early in the funnel.',
  },
  {
    icon: LayoutTemplate,
    title: 'Uniform Formats',
    body: 'Standardized, review-ready outputs across every molecule for faster commercial and RFQ decisions.',
  },
  {
    icon: MousePointerClick,
    title: 'Zero Learning Curve',
    body: 'Purpose-built interface designed for chemists, process engineers, and BD teams alike.',
  },
]

export function Solution() {
  return (
    <section id="solution" aria-labelledby="solution-title" className="border-t border-line bg-alabaster py-20 sm:py-24">
      <div className="container-site">
        <SectionHeading id="solution-title" title="Our Solution" />

        <div className="mt-12 overflow-hidden rounded-md border border-line bg-white shadow-[0_20px_40px_-28px_rgba(54,42,36,0.35)]">
          <div className="border-b border-line px-6 py-10 sm:px-10 sm:py-12">
            <p className="max-w-3xl font-serif text-2xl leading-snug font-semibold text-ink sm:text-3xl">
              A Web Application That Automates Early-Stage Cost Modeling
            </p>
          </div>

          <ul className="grid divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
            {PILLARS.map(({ icon: Icon, title, body }, i) => (
              <li
                key={title}
                className={`group p-6 transition-colors hover:bg-alabaster sm:p-8 ${
                  i % 2 === 1 ? 'sm:border-l sm:border-line' : ''
                } ${i >= 2 ? 'sm:border-t sm:border-line lg:border-t-0' : ''} ${i > 0 ? 'lg:border-l lg:border-line' : ''}`}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-espresso bg-taupe text-espresso transition-colors group-hover:bg-espresso group-hover:text-alabaster">
                  <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg leading-snug font-semibold">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-body">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
