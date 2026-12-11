import { CalendarDays, FlaskConical, GitMerge, Target, TrendingUp } from 'lucide-react'
import { SectionHeading } from './SectionHeading'

const PILLARS = [
  {
    icon: Target,
    title: 'Specialized Industry Focus',
    body: 'Practical techno-economic screening tools tailored specifically for the specialty chemical industry and CDMOs.',
  },
  {
    icon: GitMerge,
    title: 'Workflow Bridge',
    body: 'Connects R&D chemistry directly with commercial manufacturing, eliminating manual spreadsheet friction.',
  },
  {
    icon: TrendingUp,
    title: 'Upstream Decision Support',
    body: 'Automates mass-balance, utility, and capital cost calculations to evaluate project feasibility and identify potential toller sites before lab trials.',
  },
]

const BADGES = [
  { icon: CalendarDays, value: '2026', label: 'Established' },
  { icon: FlaskConical, value: 'Specialty Chemical & CDMO', label: 'Industry Focus' },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line bg-alabaster py-20 sm:py-24">
      <div className="container-site">
        <SectionHeading id="about-title" title="About Us" />

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-14">
          <ul className="space-y-8">
            {PILLARS.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] border border-line bg-white text-espresso">
                  <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div className="border-b border-line pb-8">
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-body sm:text-base">{body}</p>
                </div>
              </li>
            ))}
          </ul>

          <aside aria-label="At a glance" className="self-start rounded-md border border-line bg-taupe p-6 sm:p-8">
            <dl className="space-y-6">
              {BADGES.map(({ icon: Icon, value, label }, i) => (
                <div key={label} className={`flex items-center gap-5 ${i > 0 ? 'border-t border-line pt-6' : ''}`}>
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-espresso text-alabaster">
                    <Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <div className="flex flex-col-reverse">
                    <dt className="mt-1 text-xs font-semibold tracking-[0.12em] text-stone uppercase">{label}</dt>
                    <dd className="font-serif text-xl leading-snug font-semibold text-ink">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  )
}
