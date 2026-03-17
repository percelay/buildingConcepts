const proofPoints = [
  {
    label: "35-Year Finish Warranty",
    detail: "Specified with the pre-formed metal wall panel system.",
  },
  {
    label: "Clear-Span Flexibility",
    detail: "Wide interior layouts without columns interrupting use.",
  },
  {
    label: "Retro-Fit Roofing",
    detail: "Upgrade roof performance while activity continues below.",
  },
  {
    label: "Code-Conscious Delivery",
    detail: "Permits, estimating, and local compliance discussed early.",
  },
];

export default function ProofStrip() {
  return (
    <section className="relative z-10 -mt-10 px-6 pb-20">
      <div className="mx-auto max-w-7xl rounded-[2rem] bg-navy px-6 py-8 text-white shadow-[0_30px_80px_rgba(0,26,69,0.22)] lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {proofPoints.map((point) => (
            <div
              key={point.label}
              className="border-b border-white/10 pb-6 last:border-b-0 last:pb-0 md:border-b-0 md:border-r md:pb-0 md:pr-6 last:md:border-r-0 last:md:pr-0"
            >
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-white/60">
                Proof Point
              </p>
              <h2 className="mt-3 font-heading text-xl font-bold uppercase leading-tight">
                {point.label}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                {point.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
