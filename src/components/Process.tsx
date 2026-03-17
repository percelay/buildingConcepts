const steps = [
  {
    number: "01",
    title: "Plan",
    description:
      "Clarify use, schedule, constraints, and target budget so the building strategy starts in the right lane.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Translate needs into a coordinated path covering systems, code, permits, and envelope direction.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Move into execution with clear supervision, cleaner sequencing, and fewer surprises in the field.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Hand over a structure that supports business operations, presents well, and holds long-term value.",
  },
];

export default function Process() {
  return (
    <section id="process" className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-red-accent">
            Process
          </p>
          <h2 className="mt-4 font-heading text-4xl font-bold uppercase leading-tight text-ink md:text-5xl">
            A cleaner delivery story from first conversation to finished
            facility.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-steel">
            The page now explains how the company thinks, not just what it
            sells. That is essential when the goal is to look credible at a far
            higher project tier.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-4">
          {steps.map((step) => (
            <article
              key={step.number}
              className="rounded-[1.75rem] border border-navy/10 bg-white p-7 shadow-[0_18px_55px_rgba(9,17,31,0.06)]"
            >
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-red-accent">
                {step.number}
              </p>
              <h3 className="mt-4 font-heading text-2xl font-bold uppercase text-navy">
                {step.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-steel">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
