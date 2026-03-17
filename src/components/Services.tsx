import {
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
    <section id="services" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-navy">
            What We Do
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-gray-900 md:text-4xl">
            Our Services
          </h2>
        </div>

        {/* Services Grid */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy/10">
                  <Icon size={24} className="text-navy" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-gray-900">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {service.description}
                </p>
                <a
                  href="#contact"
                  className="mt-5 inline-block text-sm font-semibold text-orange-accent transition-colors duration-200 hover:text-orange-accent-dark"
                >
                  Learn More &rarr;
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
