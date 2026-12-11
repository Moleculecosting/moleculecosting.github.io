import { ArrowDown, ArrowRight, Atom, CircleCheck, Coins, Factory, Landmark, Workflow as WorkflowIcon } from 'lucide-react'
import { useState, type ComponentType, type SVGProps } from 'react'
import { SectionHeading } from './SectionHeading'

interface Step {
  n: number
  title: string
  caption: string
  detail: string
  icon: ComponentType<SVGProps<SVGSVGElement> & { strokeWidth?: number }>
  /** Label on the connector leaving this step (toward the next node). */
  outLabel?: { short: string; long: string }
}

const STEPS: Step[] = [
  {
    n: 1,
    title: 'BFD',
    caption: 'Block Flow Diagram setup',
    detail:
      'Define the process route as a block flow diagram of unit operations, input streams, and output streams that every downstream calculation builds on.',
    icon: WorkflowIcon,
  },
  {
    n: 2,
    title: 'Physical & Chemical Properties',
    caption: 'Property inputs',
    detail:
      'Capture the physical and chemical properties of each component to compute the mass and energy balance across every block.',
    icon: Atom,
    outLabel: { short: 'MB & EB', long: 'Mass & Energy Balance' },
  },
  {
    n: 3,
    title: 'RMC + Utility OPEX',
    caption: 'Raw material & utility cost',
    detail:
      'Converts the balances into raw material cost and utility consumption to roll up operating cost, along with batch cycle time and equipment sizing.',
    icon: Coins,
    outLabel: { short: 'BCT & Equipment List', long: 'Batch Cycle Time & Equipment Sizing' },
  },
  {
    n: 4,
    title: 'Tentative CapEx',
    caption: 'Preliminary capital cost calculation',
    detail:
      'Estimates preliminary capital cost from the sized equipment list to support pre-feasibility screening.',
    icon: Landmark,
  },
  {
    n: 5,
    title: 'Toller Evaluation',
    caption: 'Manufacturing site feasibility',
    detail:
      'Evaluates contract manufacturing site feasibility against the process requirements to arrive at an informed commercial decision.',
    icon: Factory,
  },
]

function Connector({ label, vertical }: { label?: Step['outLabel']; vertical: boolean }) {
  if (vertical) {
    return (
      <div className="flex items-center gap-3 py-1 pl-[39px]" aria-hidden={label ? undefined : true}>
        <div className="flex h-12 w-px flex-col items-center bg-espresso/70">
          <ArrowDown className="mt-auto -mb-1.5 h-3.5 w-3.5 shrink-0 text-espresso" aria-hidden="true" />
        </div>
        {label ? (
          <span className="rounded-[2px] border border-line bg-white px-2 py-1 text-[11px] font-semibold text-espresso">
            {label.short}
            <span className="font-normal text-stone"> — {label.long}</span>
          </span>
        ) : null}
      </div>
    )
  }
  return (
    <div className="relative flex h-16 min-w-0 flex-1 items-center px-1" aria-hidden={label ? undefined : true}>
      {label ? (
        <span
          className="absolute bottom-[calc(50%+8px)] left-1/2 w-max max-w-full -translate-x-1/2 rounded-[2px] border border-line bg-white px-1.5 py-0.5 text-center text-[10px] leading-tight font-semibold text-balance text-espresso"
          title={label.long}
        >
          {label.short}
          <span className="sr-only"> ({label.long})</span>
        </span>
      ) : null}
      <div className="h-px flex-1 bg-espresso/70" />
      <ArrowRight className="-ml-1.5 h-3.5 w-3.5 shrink-0 text-espresso" aria-hidden="true" />
    </div>
  )
}

export function Workflow() {
  const [active, setActive] = useState(0)
  const current = STEPS[active]

  const nodeButton = (s: Step, i: number, layout: 'h' | 'v') => {
    const selected = i === active
    const Icon = s.icon
    return (
      <button
        type="button"
        onClick={() => setActive(i)}
        onMouseEnter={layout === 'h' ? () => setActive(i) : undefined}
        onFocus={layout === 'h' ? () => setActive(i) : undefined}
        aria-pressed={selected}
        aria-controls={layout === 'h' ? 'workflow-detail' : `workflow-detail-${i}`}
        className={`group flex text-left ${layout === 'h' ? 'w-[6.5rem] shrink-0 flex-col xl:w-[7.5rem] items-center text-center' : 'w-full items-center gap-4'}`}
      >
        <span
          className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-espresso transition-all duration-200 lg:h-16 lg:w-16 ${
            selected ? 'bg-espresso text-alabaster shadow-[0_0_0_6px_rgba(78,62,53,0.12)]' : 'bg-taupe text-espresso group-hover:bg-[#E5DBD2]'
          }`}
        >
          <Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border border-line bg-white text-[10px] font-bold text-espresso">
            {s.n}
          </span>
        </span>
        <span className={layout === 'h' ? 'mt-3 block' : 'block'}>
          <span className="block text-[11px] font-semibold tracking-[0.1em] text-stone uppercase">Step {s.n}</span>
          <span className={`mt-0.5 block font-serif text-[15px] leading-snug font-semibold ${selected ? 'text-espresso' : 'text-ink'}`}>
            {s.title}
          </span>
          <span className="mt-0.5 block text-xs leading-snug text-stone">{s.caption}</span>
        </span>
      </button>
    )
  }

  return (
    <section id="workflow" aria-labelledby="workflow-title" className="border-t border-line bg-alabaster py-20 sm:py-24">
      <div className="container-site">
        <SectionHeading
          id="workflow-title"
          title="Product Overview"
          subtitle="From Block Flow Diagram to an Informed Commercial Decision in Five Connected Steps"
        />

        {/* Desktop: horizontal pipeline */}
        <div className="mt-14 hidden lg:block">
          <ol className="flex items-start pt-10" aria-label="Workflow steps">
            {STEPS.map((s, i) => (
              <li key={s.n} className="contents">
                <div>{nodeButton(s, i, 'h')}</div>
                <Connector label={s.outLabel} vertical={false} />
              </li>
            ))}
            <li className="flex shrink-0 flex-col items-center text-center">
              <span className="flex h-16 items-center">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-espresso px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-alabaster shadow-sm">
                  <CircleCheck className="h-4 w-4" aria-hidden="true" />
                  Informed Decision
                </span>
              </span>
            </li>
          </ol>

          <div
            id="workflow-detail"
            aria-live="polite"
            className="mt-10 flex items-start gap-5 rounded-md border border-line bg-white p-6 sm:p-8"
          >
            <span className="font-serif text-4xl leading-none font-semibold text-terracotta tabular-nums">0{current.n}</span>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.12em] text-stone uppercase">What this stage calculates</p>
              <h3 className="mt-1 text-xl font-semibold">{current.title}</h3>
              <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-body">{current.detail}</p>
            </div>
          </div>
          <p className="mt-3 text-xs text-stone">Hover or select a step to see what it calculates.</p>
        </div>

        {/* Mobile & tablet: vertical pipeline with tap-to-reveal details */}
        <ol className="mt-12 lg:hidden" aria-label="Workflow steps">
          {STEPS.map((s, i) => (
            <li key={s.n}>
              <div className={`rounded-md border p-3 transition-colors ${i === active ? 'border-espresso/40 bg-white' : 'border-transparent'}`}>
                {nodeButton(s, i, 'v')}
                <div id={`workflow-detail-${i}`} hidden={i !== active} className="mt-3 border-t border-line pt-3 pl-[4.5rem]">
                  <p className="text-sm leading-relaxed text-body">{s.detail}</p>
                </div>
              </div>
              <Connector label={s.outLabel} vertical />
            </li>
          ))}
          <li className="pl-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-espresso px-4 py-2 text-sm font-semibold text-alabaster">
              <CircleCheck className="h-4 w-4" aria-hidden="true" />
              Informed Decision
            </span>
          </li>
        </ol>
        <p className="mt-4 text-xs text-stone lg:hidden">Tap a step to see what it calculates.</p>
      </div>
    </section>
  )
}
