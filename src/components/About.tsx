import Image from "next/image";
import { CheckCircle } from "lucide-react";

const expertise = [
  "Commercial & Industrial Facilities",
  "Auto Dealerships",
  "Schools / Educational",
  "Gymnasium / Recreational Activity Buildings",
  "Strip Shopping Centers",
  "Airplane Hangers",
  "Self Storage Facilities",
];

export default function About() {
  return (
    <section id="about" className="bg-gray-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image */}
          <div className="relative overflow-hidden rounded-2xl shadow-md">
            <Image
              src="/images/slide5.jpg"
              alt="Building Concepts project"
              width={800}
              height={533}
              className="h-auto w-full object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-navy">
              About Us
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-gray-900 md:text-4xl">
              &ldquo;Our Business Is Building Your Business.&rdquo;
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-gray-600">
              We take pride in our work. Our experienced staff is ready to help
              you plan, design and construct your new building.
            </p>

            <div className="mt-8">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-navy">
                Areas of Expertise
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {expertise.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle
                      size={18}
                      className="mt-0.5 shrink-0 text-blue-accent"
                    />
                    <span className="text-sm text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
