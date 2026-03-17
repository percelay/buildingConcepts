import {
  ArrowRight,
  Building2,
  Layers,
  RefreshCcw,
  PanelTop,
  PencilRuler,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    icon: Building2,
    title: "Pre-Engineered Steel Buildings",
    description:
      "Long-term value combining style, function, fast construction, and affordability with lasting quality. Features wide interior clear spans, unobstructed by columns. Meets or exceeds all building code specifications with a shorter construction time cycle.",
  },
  {
    icon: Layers,
    title: "Standing Seam Metal Roofs",
    description:
      "Designed and crafted to provide durable, weathertight coverage for a lifespan measured in decades. Enhances thermal efficiency and utilizes a system of sliding clips to accommodate changing weather conditions.",
  },
  {
    icon: RefreshCcw,
    title: "Retro-Fit Metal Roof Systems",
    description:
      "Overcomes modern building design challenges with light-gauge sub-framing systems. Allows roof slope changes economically and can be mounted over existing roof decks without interrupting building activities below.",
  },
  {
    icon: PanelTop,
    title: "Pre-Formed Metal Wall Panels",
    description:
      "Most economic wall system offering aesthetic flexibility and design. Provides unsurpassed performance, appearance, and value, practically maintenance-free with a 35-year paint finish warranty.",
  },
  {
    icon: PencilRuler,
    title: "Design / Build",
    description:
      "Collaborative in-house process turning initial ideas and sketches into a finished site. Includes real-time cost estimating, local building code compliance, permit navigation, and highly skilled supervision to ensure projects remain on schedule and within budget.",
  },
];

export default function Services() {
  return (
    <section id="systems" className="bg-[#eef3f8] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-red-accent">
              Systems And Delivery
            </p>
            <h2 className="mt-4 font-heading text-4xl font-bold uppercase leading-tight text-ink md:text-5xl">
              Premium capability deserves a layout with stronger structure.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-relaxed text-steel">
            The services are now positioned like a premium building systems
            partner would present them: clear, technical, and easy to scan
            without losing depth.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon;
            const featured = index === 0;

            return (
              <article
                key={service.title}
                className={`group rounded-[2rem] border p-8 shadow-[0_20px_60px_rgba(9,17,31,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_70px_rgba(9,17,31,0.12)] lg:p-10 ${
                  featured
                    ? "border-navy bg-navy text-white lg:col-span-2"
                    : "border-navy/10 bg-white text-ink"
                }`}
              >
                <div
                  className={`grid gap-8 ${
                    featured ? "lg:grid-cols-[auto_1fr]" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                        featured
                          ? "bg-white/10 text-white"
                          : "bg-navy text-white"
                      }`}
                    >
                      <Icon size={28} />
                    </div>
                    <span
                      className={`text-[0.72rem] font-semibold uppercase tracking-[0.3em] ${
                        featured ? "text-white/60" : "text-red-accent"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-heading text-2xl font-bold uppercase tracking-[0.08em]">
                      {service.title}
                    </h3>
                    <p
                      className={`mt-4 max-w-3xl text-sm leading-relaxed ${
                        featured ? "text-white/75" : "text-steel"
                      }`}
                    >
                      {service.description}
                    </p>
                    <a
                      href="#contact"
                      className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] transition-colors ${
                        featured
                          ? "text-white hover:text-white/80"
                          : "text-red-accent hover:text-red-accent-dark"
                      }`}
                    >
                      Discuss This System
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
