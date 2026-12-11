import { LeadForm } from './LeadForm'

export function ContactCTA() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-alabaster py-20 sm:py-24">
      <div className="container-site">
        <div className="mx-auto max-w-4xl rounded-md border border-line border-t-4 border-t-espresso bg-taupe px-5 py-10 sm:px-10 sm:py-14">
          <div className="text-center">
            <p className="eyebrow">Early Access &amp; Pilot Demo</p>
            <h2 id="contact-title" className="mx-auto mt-3 max-w-2xl text-3xl leading-tight font-semibold text-balance sm:text-4xl">
              Ready to Screen Your Next Molecule Before the Lab?
            </h2>
            <span className="accent-bar mx-auto mt-5" aria-hidden="true" />
          </div>
          <div className="mx-auto mt-10 max-w-2xl rounded-md border border-line bg-alabaster p-5 sm:p-8">
            <LeadForm idPrefix="contact" source="contact-section" />
          </div>
        </div>
      </div>
    </section>
  )
}
