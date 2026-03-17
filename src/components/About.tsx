import { CheckCircle2, Quote } from "lucide-react";
import PhotoPlaceholder from "@/components/PhotoPlaceholder";

const pillars = [
  {
    label: "01",
    title: "Preconstruction Alignment",
    description:
      "Start with planning, scope clarity, and real cost awareness instead of forcing those answers late.",
  },
  {
    label: "02",
    title: "Clear-Span Efficiency",
    description:
      "Deliver wide interior layouts that support operational flexibility without unnecessary structural interruption.",
  },
  {
    label: "03",
    title: "Owner-Ready Coordination",
    description:
      "Bring design, code, permit, and supervision conversations into one disciplined line of sight.",
  },
];

const valuePoints = [
  "Experienced staff ready to help plan, design, and construct your building.",
  "Real-time cost estimating and local building code guidance.",
  "Permit navigation and highly skilled supervision through delivery.",
  "A business-first presentation built to support larger, premium opportunities.",
];

export default function About() {
  return (
    <section id="why-us" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-red-accent">
              Why Building Concepts
            </p>
            <h2 className="mt-4 max-w-2xl font-heading text-4xl font-bold uppercase leading-tight text-ink md:text-5xl">
              A stronger front end for high-value building programs.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-steel">
              We take pride in our work. Our experienced staff is ready to help
              you plan, design, and construct your new building.
            </p>

            <div className="mt-8 rounded-[2rem] border border-navy/10 bg-cream p-8 shadow-[0_16px_50px_rgba(9,17,31,0.06)]">
              <Quote size={32} className="text-red-accent" />
              <p className="mt-5 font-heading text-3xl font-bold uppercase leading-tight text-navy">
                Our Business Is Building Your Business.
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-steel">
                The right building partner should not just deliver structure. It
                should sharpen your project vision, protect the schedule, and
                make the finished facility look equal to the value of the
                opportunity.
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {pillars.map((pillar) => (
                <article
                  key={pillar.title}
                  className="rounded-[1.75rem] border border-navy/10 bg-white p-6 shadow-[0_16px_45px_rgba(9,17,31,0.06)]"
                >
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-red-accent">
                    {pillar.label}
                  </p>
                  <h3 className="mt-4 font-heading text-lg font-bold uppercase tracking-[0.08em] text-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-steel">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="grid gap-5">
            <PhotoPlaceholder
              className="min-h-[390px]"
              kicker="Needed In Final Launch"
              title="Executive Exterior Photography"
              note="Reserve this placement for a polished project image that can carry owner, investor, or board-level scrutiny."
            />
            <div className="grid gap-5 md:grid-cols-[0.92fr_1.08fr]">
              <div className="rounded-[2rem] bg-navy p-8 text-white">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-white/60">
                  What Owners Need
                </p>
                <ul className="mt-6 space-y-4">
                  {valuePoints.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-white"
                      />
                      <span className="text-sm leading-relaxed text-white/80">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <PhotoPlaceholder
                className="min-h-[260px]"
                kicker="Needed In Final Launch"
                title="Construction Detail Photography"
                note="Use this slot for roof, wall panel, or framing detail shots that reinforce craftsmanship and material quality."
                align="end"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
