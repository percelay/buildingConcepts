"use client";

import { Mail, MapPin, Phone, Send } from "lucide-react";
import Image from "next/image";
import { useState, type FormEvent } from "react";

const intakePrompts = [
  "Project location and facility type",
  "Desired timeline or delivery target",
  "Approximate size, use, or operational need",
  "Any immediate code, permitting, or roofing concerns",
];

export default function Footer() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <footer id="contact" className="relative overflow-hidden bg-[#09111f] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(191,10,48,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(0,40,104,0.28),transparent_28%)]" />

      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="flex items-center gap-4">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5">
                <Image
                  src="/images/logo.png"
                  alt="Building Concepts of America, INC"
                  width={112}
                  height={112}
                  className="h-16 w-auto brightness-200"
                />
              </div>
              <div>
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-white/60">
                  Building Concepts Of America
                </p>
                <h2 className="mt-2 font-heading text-3xl font-bold uppercase leading-tight">
                  Bring The Scope, Site, And Timeline.
                </h2>
              </div>
            </div>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
              This close is built to feel like a serious intake point for larger
              projects, not a generic contact block. It gives the brand a more
              credible finish and a stronger path to inquiry.
            </p>

            <div className="mt-8 grid gap-4">
              <a
                href="tel:3022920200"
                className="flex items-start gap-4 rounded-[1.5rem] border border-white/10 bg-white/5 p-5 transition-colors hover:bg-white/[0.08]"
              >
                <Phone size={20} className="mt-0.5 shrink-0 text-white" />
                <div>
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-white/60">
                    Phone
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    (302) 292 - 0200
                    <br />
                    (302) 292 - 0201
                  </p>
                </div>
              </a>

              <a
                href="mailto:info@buildingconceptsofamerica.com"
                className="flex items-start gap-4 rounded-[1.5rem] border border-white/10 bg-white/5 p-5 transition-colors hover:bg-white/[0.08]"
              >
                <Mail size={20} className="mt-0.5 shrink-0 text-white" />
                <div>
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-white/60">
                    Email
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    info@buildingconceptsofamerica.com
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <MapPin size={20} className="mt-0.5 shrink-0 text-white" />
                <div>
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-white/60">
                    Office
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    101 Peoples Drive
                    <br />
                    Newark Industrial Park
                    <br />
                    Newark, Delaware 19702
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-[2rem] border border-white/10 bg-white/5 p-6">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-white/60">
                Best Intake Details
              </p>
              <ul className="mt-5 space-y-3">
                {intakePrompts.map((prompt) => (
                  <li key={prompt} className="text-sm leading-relaxed text-white/75">
                    {prompt}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 backdrop-blur-sm shadow-[0_28px_80px_rgba(0,0,0,0.24)] lg:p-10">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-white/60">
              Request A Project Review
            </p>
            <h3 className="mt-4 font-heading text-3xl font-bold uppercase leading-tight">
              Start the next conversation with better framing.
            </h3>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70">
              The form is structured as a premium intake. It is still a front-end
              submission only and can be wired into email, CRM, or estimating
              workflows when you are ready.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-[1.75rem] border border-white/10 bg-white/[0.08] p-8">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-white/60">
                  Submission Captured
                </p>
                <p className="mt-4 font-heading text-2xl font-bold uppercase">
                  Thank you.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-white/75">
                  This preview intake has been captured locally. Connect it to
                  your live contact workflow before production launch.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    required
                    className="rounded-2xl border border-white/10 bg-[#101a2c] px-4 py-3.5 text-sm text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none"
                  />
                  <input
                    type="text"
                    name="company"
                    placeholder="Company / Organization"
                    required
                    className="rounded-2xl border border-white/10 bg-[#101a2c] px-4 py-3.5 text-sm text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none"
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    required
                    className="rounded-2xl border border-white/10 bg-[#101a2c] px-4 py-3.5 text-sm text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none"
                  />
                  <input
                    type="text"
                    name="location"
                    placeholder="Project Location"
                    required
                    className="rounded-2xl border border-white/10 bg-[#101a2c] px-4 py-3.5 text-sm text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none"
                  />
                </div>

                <input
                  type="text"
                  name="projectType"
                  placeholder="Facility Type / Project Scope"
                  required
                  className="w-full rounded-2xl border border-white/10 bg-[#101a2c] px-4 py-3.5 text-sm text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none"
                />

                <textarea
                  name="message"
                  placeholder="Share size, timeline, systems of interest, or any early planning constraints."
                  rows={6}
                  required
                  className="w-full resize-none rounded-2xl border border-white/10 bg-[#101a2c] px-4 py-3.5 text-sm text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none"
                />

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-red-accent px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-red-accent-dark"
                >
                  <Send size={16} />
                  Send Project Review
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} Building Concepts of America, INC.
            All rights reserved.
          </p>
          <p>American steel building systems presented with a stronger premium hierarchy.</p>
        </div>
      </div>
    </footer>
  );
}
