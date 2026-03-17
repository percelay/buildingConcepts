import { ArrowRight, Hammer, PhoneCall, Ruler, ShieldCheck } from "lucide-react";
import PhotoPlaceholder from "@/components/PhotoPlaceholder";

const highlights = [
  {
    icon: Ruler,
    title: "Pre-Engineered Steel",
    description: "Clear-span systems designed for operational efficiency.",
  },
  {
    icon: ShieldCheck,
    title: "Standing Seam Roofing",
    description: "Long-term weather protection with a cleaner finished profile.",
  },
  {
    icon: Hammer,
    title: "Design / Build Delivery",
    description: "A disciplined path from planning through supervision.",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#BF0A30_0%,#F9FAFB_50%,#002868_100%)]" />
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-red-accent/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-navy/10 blur-3xl" />

      <div className="mx-auto grid max-w-7xl gap-14 px-6 pb-24 pt-12 xl:grid-cols-[1.1fr_0.9fr] xl:items-center xl:pb-32 xl:pt-16">
        <div className="relative z-10">
          <div className="inline-flex items-center rounded-full border border-red-accent/10 bg-white/80 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-navy shadow-sm">
            American Industrial Building Systems
          </div>
          <h1 className="mt-6 max-w-4xl font-heading text-5xl font-extrabold uppercase leading-[0.95] text-ink sm:text-6xl xl:text-7xl">
            Built For American Ambition.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-steel sm:text-xl">
            Building Concepts of America helps owners plan, design, and
            construct clear-span steel structures that balance speed, long-term
            durability, and cost discipline.
          </p>
          <p className="mt-4 max-w-2xl text-sm font-medium uppercase tracking-[0.22em] text-gray-500">
            Commercial. Civic. Industrial. Specialty Facilities.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#systems"
              className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white transition-all duration-200 hover:-translate-y-1 hover:bg-navy-dark"
            >
              Explore Systems
              <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="rounded-full border-2 border-red-accent px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-red-accent transition-all duration-200 hover:-translate-y-1 hover:bg-red-accent hover:text-white"
            >
              Request Project Review
            </a>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-[1.75rem] border border-navy/10 bg-white/80 p-6 shadow-[0_20px_60px_rgba(9,17,31,0.08)] backdrop-blur-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-white">
                    <Icon size={22} />
                  </div>
                  <h2 className="mt-5 font-heading text-lg font-bold uppercase tracking-[0.08em] text-navy">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-steel">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative z-10 space-y-5">
          <PhotoPlaceholder
            className="min-h-[430px]"
            kicker="Needed In Final Launch"
            title="Flagship Facility Hero Photography"
            note="Reserve this space for a commissioned exterior image of a finished project with strong sky, signage, and site context."
          />
          <div className="grid gap-5 md:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-[2rem] bg-navy p-7 text-white shadow-[0_28px_80px_rgba(0,26,69,0.35)]">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-white/60">
                Brand Position
              </p>
              <p className="mt-5 font-heading text-3xl font-bold uppercase leading-tight">
                Our Business Is Building Your Business.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/70">
                The site now frames the company like a premium national-facing
                builder: direct, confident, and focused on business outcomes.
              </p>
              <a
                href="tel:3022920200"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:text-white/80"
              >
                <PhoneCall size={16} />
                302 292 0200
              </a>
            </div>
            <PhotoPlaceholder
              className="min-h-[250px]"
              kicker="Needed In Final Launch"
              title="Interior Clear-Span Image"
              note="Wide-lens interior photography should show usable volume, clean detailing, and structural confidence."
              align="end"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
