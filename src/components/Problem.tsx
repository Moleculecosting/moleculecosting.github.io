import { FileSpreadsheet, Landmark, Shuffle, TriangleAlert, Users } from 'lucide-react'
import { SectionHeading } from './SectionHeading'

const PAIN_POINTS = [
  {
    icon: Users,
    title: 'High Resource Drain',
    body: 'Intensive manual coordination across R&D, process engineering, and business development teams.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Error-Prone Workbooks',
    body: 'Disconnected spreadsheets lacking version control and compounding calculation risks.',
  },
  {
    icon: Shuffle,
    title: 'Format Inconsistency',
    body: 'Non-standardized reporting across molecules, delaying commercial reviews and RFQ turnarounds.',
  },
  {
    icon: Landmark,
    title: 'CapEx Blindness',
    body: 'Unavailability of preliminary capital expenditure estimates during pre-feasibility assessments.',
  },
]

const RISK_TAGS = [
  'Process Yield Errors',
  'Data Discrepancy',
  'Utility Cost Uncertainty',
  'Raw Material Price Fluctuation',
  'Manpower Cost Variance',
  'CapEx Estimation Risk',
]

// Cells flagged in the mock spreadsheet grid (row, col) to suggest scattered errors.
const FLAGGED = new Set(['1-2', '2-4', '3-1', '4-3', '5-5', '6-2'])

function RiskGraphic() {
  const rows = 7
  const cols = 6
  return (
    <figure
      className="relative overflow-hidden rounded-md border border-line bg-white p-4 sm:p-6"
      aria-label="Fragmented spreadsheet risk"
    >
      <div className="flex items-center gap-2 border-b border-line pb-3" aria-hidden="true">
        {['Sheet 1', 'Sheet 2', 'Sheet 3', 'Sheet 4'].map((s, i) => (
          <span
            key={s}
            className={`rounded-t-[2px] border border-b-0 px-2.5 py-1 text-[10px] font-medium ${
              i === 1 ? 'border-line bg-taupe text-espresso' : 'border-transparent text-stone'
            }`}
          >
            {s}
          </span>
        ))}
      </div>

      <div
        className="mt-3 grid gap-px overflow-hidden rounded-[2px] border border-line bg-line"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        aria-hidden="true"
      >
        {Array.from({ length: rows * cols }, (_, idx) => {
          const r = Math.floor(idx / cols)
          const c = idx % cols
          const header = r === 0
          const flagged = FLAGGED.has(`${r}-${c}`)
          return (
            <div
              key={idx}
              className={`relative h-6 sm:h-7 ${header ? 'bg-taupe' : flagged ? 'bg-terracotta/15' : 'bg-white'}`}
            >
              {!header ? (
                <span
                  className={`absolute top-1/2 left-1.5 h-1 -translate-y-1/2 rounded-full ${
                    flagged ? 'bg-terracotta' : 'bg-line'
                  }`}
                  style={{ width: `${30 + ((idx * 17) % 45)}%` }}
                />
              ) : null}
              {flagged ? <span className="absolute top-0 right-0 h-0 w-0 border-t-[6px] border-l-[6px] border-t-terracotta border-l-transparent" /> : null}
            </div>
          )
        })}
      </div>

      <figcaption className="mt-5">
        <p className="eyebrow text-[10px]">Fragmented Spreadsheet Risk</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {RISK_TAGS.map((t, i) => (
            <li
              key={t}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium ${
                i % 2 === 0
                  ? 'border-terracotta/50 bg-terracotta/10 text-charcoal-brown'
                  : 'border-slate-industrial/40 bg-slate-industrial/10 text-ink'
              }`}
            >
              <TriangleAlert
                className={`h-3.5 w-3.5 shrink-0 ${i % 2 === 0 ? 'text-terracotta' : 'text-slate-industrial'}`}
                aria-hidden="true"
              />
              {t}
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  )
}

export function Problem() {
  return (
    <section id="problem" aria-labelledby="problem-title" className="border-t border-line bg-alabaster py-20 sm:py-24">
      <div className="container-site">
        <SectionHeading
          id="problem-title"
          title="The Problem"
          subtitle="Fragmented Early-Stage Screening: Manual Bottlenecks & CapEx Blind Spots"
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <ol className="divide-y divide-line overflow-hidden rounded-md border border-line bg-white">
            {PAIN_POINTS.map(({ icon: Icon, title, body }, i) => (
              <li key={title} className="flex gap-4 p-5 transition-colors hover:bg-taupe/40 sm:gap-5 sm:p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] border border-line bg-alabaster text-espresso">
                  <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="flex items-baseline gap-2 text-lg font-semibold">
                    <span className="font-sans text-xs font-semibold text-stone tabular-nums">0{i + 1}</span>
                    {title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-body">{body}</p>
                </div>
              </li>
            ))}
          </ol>

          <RiskGraphic />
        </div>
      </div>
    </section>
  )
}
