"use client";

import { MapPin, Phone, Mail, Send } from "lucide-react";
import Image from "next/image";
import { useState, type FormEvent } from "react";

export default function Footer() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <footer id="contact" className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Contact Info */}
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt="Building Concepts of America, INC"
                width={40}
                height={40}
                className="h-10 w-auto brightness-200"
              />
              <span className="font-heading text-lg font-bold text-white">
                Building Concepts of America
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-400">
              Innovative Building Systems offering affordable, high quality, and
              efficient clear span structures.
            </p>

            <div className="mt-8 flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-blue-accent" />
                <span className="text-sm">
                  101 Peoples Drive, Newark Industrial Park, Newark, Delaware
                  19702
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-blue-accent" />
                <span className="text-sm">
                  (302) 292 - 0200 | (302) 292 - 0201
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-blue-accent" />
                <a
                  href="mailto:info@buildingconceptsofamerica.com"
                  className="text-sm text-orange-accent transition-colors duration-200 hover:text-orange-accent-dark"
                >
                  info@buildingconceptsofamerica.com
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="font-heading text-2xl font-bold text-white">
              Contact Us
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              Ready to start your next project? Get in touch with our team.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-blue-accent/30 bg-blue-accent/10 p-8 text-center">
                <p className="font-heading text-lg font-semibold text-white">
                  Thank you for reaching out!
                </p>
                <p className="mt-2 text-sm text-gray-400">
                  We&apos;ll get back to you as soon as possible.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    required
                    className="rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 text-sm text-white placeholder:text-gray-500 transition-colors duration-200 focus:border-blue-accent focus:outline-none"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    required
                    className="rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 text-sm text-white placeholder:text-gray-500 transition-colors duration-200 focus:border-blue-accent focus:outline-none"
                  />
                </div>
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  required
                  className="rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 text-sm text-white placeholder:text-gray-500 transition-colors duration-200 focus:border-blue-accent focus:outline-none"
                />
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows={4}
                  required
                  className="rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 text-sm text-white placeholder:text-gray-500 transition-colors duration-200 focus:border-blue-accent focus:outline-none resize-none"
                />
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-red-accent px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-red-accent-dark hover:-translate-y-0.5"
                >
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 border-t border-gray-800 pt-8 text-center">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Building Concepts of America, INC.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
