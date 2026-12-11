import { Check, Coins, Cylinder, Factory, Landmark, LayoutDashboard, TrendingUp } from 'lucide-react'
import { SectionHeading } from './SectionHeading'

const HIGHLIGHTS = [
  'Focused on preliminary screening and effective resource utilization.',
  'Designed to track periodic raw material (RM) & finished goods (FG) price fluctuations and their impact on project feasibility.',
  'Built to incorporate periodic updates on toller assets and site availability.',
]

const CORE = [
  { icon: Coins, title: 'OPEX Estimation', body: 'Automated raw material and utility operating cost calculation.' },
  {
    icon: Cylinder,
    title: 'BCT & Equipment List Preparation',
    body: 'Batch cycle time tracking and preliminary equipment list generation.',
  },
  {
    icon: Landmark,
    title: 'CapEx Estimation',
    body: 'Early-stage capital expenditure estimation for pre-feasibility screening.',
  },
]

const ROADMAP = [
  {
    icon: Factory,
    title: 'Toller Identification',
    body: 'Match process requirements against available contract manufacturing assets.',
  },
  {
    icon: TrendingUp,
    title: 'RM & FG Price Sensitivity',
    body: 'Evaluate project viability against raw material and finished goods price shifts.',
  },
  { icon: LayoutDashboard, title: 'EXIM Analysis', body: 'Import-export market and pricing intelligence.' },
]

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="border-t border-line bg-alabaster py-20 sm:py-24">
      <div className="container-site">
        <SectionHeading id="features-title" title="Key Features" />

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)] lg:gap-14">
          <ul className="space-y-6 lg:pt-1">
            {HIGHLIGHTS.map((h) => (
              <li key={h} className="flex gap-3.5">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-espresso text-espresso">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden="true" />
                </span>
                <p className="text-[15px] leading-relaxed text-body sm:text-base">{h}</p>
              </li>
            ))}
          </ul>

          <div className="space-y-8">
            <div>
              <h3 className="eyebrow font-sans">Core Capabilities</h3>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {CORE.map(({ icon: Icon, title, body }) => (
                  <li
                    key={title}
                    className="flex flex-col rounded-md border border-line bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-espresso/50 hover:shadow-[0_12px_24px_-16px_rgba(54,42,36,0.35)]"
                  >
                    <Icon className="h-6 w-6 text-espresso" strokeWidth={1.6} aria-hidden="true" />
                    <h4 className="mt-4 text-lg leading-snug font-semibold">{title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-body">{body}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="eyebrow font-sans">Future Scope / Roadmap</h3>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {ROADMAP.map(({ icon: Icon, title, body }) => (
                  <li
                    key={title}
                    className="flex flex-col rounded-md border border-line bg-taupe p-6 transition-colors duration-200 hover:border-espresso/40"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <Icon className="h-6 w-6 text-espresso" strokeWidth={1.6} aria-hidden="true" />
                      <span className="rounded-full border border-espresso/30 bg-alabaster px-2.5 py-0.5 text-[11px] font-semibold text-espresso">
                        Upcoming
                      </span>
                    </div>
                    <h4 className="mt-4 text-lg leading-snug font-semibold">{title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-body">{body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
