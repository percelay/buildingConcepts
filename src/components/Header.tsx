"use client";

import { useState } from "react";
import Image from "next/image";
import { Mail, Menu, Phone, X } from "lucide-react";

const navLinks = [
  { label: "Why Us", href: "#why-us" },
  { label: "Systems", href: "#systems" },
  { label: "Process", href: "#process" },
  { label: "Industries", href: "#industries" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-white/90 shadow-[0_18px_60px_rgba(9,17,31,0.08)] backdrop-blur">
      <div className="hidden border-b border-white/10 bg-navy text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.28em]">
          <p>American Design / Build For Commercial, Civic, And Industrial Facilities</p>
          <div className="flex items-center gap-6 text-white/80">
            <a
              href="tel:3022920200"
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Phone size={14} />
              302 292 0200
            </a>
            <a
              href="mailto:info@buildingconceptsofamerica.com"
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Mail size={14} />
              Email Us
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 md:py-5">
        <a href="#" className="flex min-w-0 items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-navy/10 bg-navy/5 md:h-20 md:w-20">
            <Image
              src="/images/logo.png"
              alt="Building Concepts of America, INC"
              width={96}
              height={96}
              className="h-12 w-auto md:h-16"
              priority
            />
          </div>
          <div className="min-w-0">
            <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.36em] text-red-accent sm:text-[0.68rem]">
              Building Concepts Of America
            </span>
            <span className="mt-1 block max-w-[13rem] font-heading text-base font-bold uppercase leading-tight text-navy sm:max-w-none sm:text-xl md:text-2xl">
              Steel Building Systems And Design / Build Delivery
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.75rem] font-semibold uppercase tracking-[0.22em] text-gray-700 transition-colors duration-200 hover:text-red-accent"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-red-accent px-6 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.22em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-red-accent-dark"
          >
            Request Consultation
          </a>
        </nav>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-full border border-navy/10 p-3 text-gray-700 md:hidden"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-navy/10 bg-white px-6 pb-6 md:hidden">
          <nav className="flex flex-col gap-3 pt-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl border border-navy/10 px-4 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-gray-700 transition-colors duration-200 hover:text-red-accent"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-full bg-red-accent px-5 py-3 text-center text-sm font-semibold uppercase tracking-[0.18em] text-white transition-all duration-200 hover:bg-red-accent-dark"
            >
              Request Consultation
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
