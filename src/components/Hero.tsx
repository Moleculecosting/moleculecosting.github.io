import { ArrowRight } from 'lucide-react'
import { Fragment } from 'react'

const BFD_BLOCKS = ['Charging', 'Reaction', 'Work-up', 'Isolation', 'Drying']

const COST_BARS = [
  { label: 'Raw Material Cost', width: '88%', color: 'bg-espresso' },
  { label: 'Utilities', width: '46%', color: 'bg-terracotta' },
  { label: 'Manpower', width: '34%', color: 'bg-slate-industrial' },
  { label: 'Tentative CapEx', width: '64%', color: 'bg-terracotta/60' },
]

function ProductPreview() {
  return (
    <figure
      className="relative w-full overflow-hidden rounded-md border border-line bg-white shadow-[0_24px_48px_-24px_rgba(54,42,36,0.28)]"
      aria-label="Illustrative product preview: a block flow diagram feeding an OPEX and CapEx estimate"
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-line bg-alabaster px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full border border-line bg-taupe" />
          <span className="h-2.5 w-2.5 rounded-full border border-line bg-taupe" />
          <span className="h-2.5 w-2.5 rounded-full border border-line bg-taupe" />
        </div>
        <span className="rounded-full border border-line px-2 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-stone uppercase">
          Illustrative
        </span>
      </div>

      <div className="space-y-5 p-4 sm:p-6">
        {/* Block Flow Diagram */}
        <section aria-label="Block flow diagram">
          <div className="flex items-baseline justify-between">
            <p className="eyebrow text-[10px]">Block Flow Diagram</p>
            <p className="text-[10px] font-medium text-stone">Step 1 · BFD</p>
          </div>

          <div className="mt-3 rounded-[3px] border border-line bg-alabaster/60 p-3 sm:p-4">
            <div className="flex w-[calc((100%-3rem)/5)] flex-col items-center text-[10px] font-medium text-stone sm:w-[calc((100%-5rem)/5)] sm:text-[11px]" aria-hidden="true">
              <span className="rounded-[2px] border border-dashed border-terracotta/70 px-1.5 py-0.5 text-terracotta">RM in</span>
              <span className="h-3 w-px bg-terracotta/60" />
            </div>

            <ol className="mt-1 flex items-stretch">
              {BFD_BLOCKS.map((b, i) => (
                <Fragment key={b}>
                  <li className="flex min-w-0 flex-1 items-center justify-center rounded-[3px] border border-espresso bg-white px-1 py-2.5 text-center text-[9px] leading-tight font-semibold text-ink sm:text-[11px]">
                    {b}
                  </li>
                  {i < BFD_BLOCKS.length - 1 ? (
                    <li aria-hidden="true" className="flex w-3 shrink-0 items-center sm:w-5">
                      <svg viewBox="0 0 20 8" className="w-full text-espresso" fill="none">
                        <path d="M0 4h16" stroke="currentColor" strokeWidth="1.25" />
                        <path d="M14 1l4 3-4 3" stroke="currentColor" strokeWidth="1.25" />
                      </svg>
                    </li>
                  ) : null}
                </Fragment>
              ))}
            </ol>

            <div className="mt-2.5 flex items-center justify-between gap-2 text-[10px] text-stone sm:text-[11px]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-px w-4 border-t border-dashed border-slate-industrial" aria-hidden="true" />
                Utilities
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-px w-4 bg-espresso" aria-hidden="true" />
                Process stream
              </span>
              <span className="rounded-[2px] bg-taupe px-1.5 py-0.5 font-semibold text-espresso">MB &amp; EB</span>
            </div>
          </div>
        </section>

        {/* Cost estimate widget */}
        <section aria-label="OPEX and CapEx estimate chart" className="grid gap-4 sm:grid-cols-[1fr_auto]">
          <div>
            <div className="flex items-baseline justify-between">
              <p className="eyebrow text-[10px]">OPEX / CapEx Estimate</p>
              <p className="text-[10px] font-medium text-stone">Relative</p>
            </div>
            <ul className="mt-3 space-y-2.5">
              {COST_BARS.map((bar) => (
                <li key={bar.label}>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-medium text-body">{bar.label}</span>
                  </div>
                  <div className="mt-1 h-2 w-full rounded-full bg-taupe">
                    <div className={`h-2 rounded-full ${bar.color}`} style={{ width: bar.width }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-row gap-3 sm:w-32 sm:flex-col">
            <div className="flex-1 rounded-[3px] border border-line bg-alabaster p-3">
              <p className="text-[10px] font-semibold tracking-wide text-stone uppercase">OPEX</p>
              <p className="mt-1 font-serif text-base font-semibold text-ink">Rolled up</p>
            </div>
            <div className="flex-1 rounded-[3px] border border-espresso bg-espresso p-3 text-alabaster">
              <p className="text-[10px] font-semibold tracking-wide text-alabaster/75 uppercase">Output</p>
              <p className="mt-1 font-serif text-base font-semibold">First cost number</p>
            </div>
          </div>
        </section>
      </div>
    </figure>
  )
}

export function Hero({ onRequestDemo }: { onRequestDemo: () => void }) {
  return (
    <section id="top" aria-labelledby="hero-title" className="bg-alabaster">
      <div className="container-site grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-28">
        <div>
          <p className="eyebrow leading-relaxed">Specialty Chemical &amp; CDMO Techno-Economic Screening</p>
          <h1
            id="hero-title"
            className="mt-5 text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.5rem]"
          >
            A First Cost Number, Before The First Experiment
          </h1>
          <span className="accent-bar mt-6" aria-hidden="true" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-body">
            Automate early-stage mass balance, utility, OPEX, and preliminary CapEx modeling—bridging R&amp;D chemistry
            with commercial manufacturing before lab trials begin.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button type="button" className="btn-primary px-6 py-3" onClick={onRequestDemo} aria-haspopup="dialog">
              Request a Demo
            </button>
            <a href="#workflow" className="btn-secondary px-6 py-3">
              Explore Workflow
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <ProductPreview />
      </div>
    </section>
  )
}
