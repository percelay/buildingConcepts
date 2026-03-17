const industries = [
  {
    title: "Commercial & Industrial Facilities",
    description:
      "Programs that need strong presentation, durable envelopes, and operationally efficient interior volume.",
  },
  {
    title: "Auto Dealerships",
    description:
      "Facilities where frontage, brand confidence, and customer-facing finish quality matter as much as function.",
  },
  {
    title: "Schools / Educational",
    description:
      "Projects that need durable systems and clear communication through planning, compliance, and delivery.",
  },
  {
    title: "Gymnasium / Recreational Activity Buildings",
    description:
      "Large-span environments that benefit from unobstructed interiors and disciplined envelope performance.",
  },
  {
    title: "Strip Shopping Centers",
    description:
      "Multi-tenant commercial environments where repeatability, clean lines, and cost control are essential.",
  },
  {
    title: "Airplane Hangers",
    description:
      "Specialty structures where span, access, and dependable long-term performance are not optional.",
  },
  {
    title: "Self Storage Facilities",
    description:
      "Revenue-oriented facilities that depend on efficient planning, durable systems, and consistent detailing.",
  },
];

export default function Industries() {
  return (
    <section
      id="industries"
      className="relative overflow-hidden bg-navy py-20 text-white lg:py-28"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(191,10,48,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.06),transparent_28%)]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white/60">
              Representative Programs
            </p>
            <h2 className="mt-4 font-heading text-4xl font-bold uppercase leading-tight md:text-5xl">
              Facility types that demand durable systems and serious presence.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
              The expertise list is now presented as a premium program matrix
              instead of a generic bullet stack, which better fits a business
              competing for larger opportunities.
            </p>

            <div className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-white/60">
                Content Expansion Space
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/75">
                This area can later hold a U.S. service map, case study
                highlights, project metrics, or marquee client logos without
                disrupting the new layout system.
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {industries.map((industry, index) => (
              <article
                key={industry.title}
                className="rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1"
              >
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-white/60">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-heading text-xl font-bold uppercase leading-tight">
                  {industry.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  {industry.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
