import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
        {/* Text */}
        <div>
          <h1 className="font-heading text-4xl font-extrabold leading-tight text-gray-900 md:text-5xl lg:text-6xl">
            Welcome To Building Concepts of America, INC
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600">
            Innovative Building Systems offering affordable, high quality, and
            efficient clear span structures.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#services"
              className="rounded-xl bg-navy px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-navy-dark hover:-translate-y-1"
            >
              View Our Services
            </a>
            <a
              href="#contact"
              className="rounded-xl border-2 border-red-accent px-7 py-3.5 text-sm font-semibold text-red-accent transition-all duration-200 hover:bg-red-accent hover:text-white hover:-translate-y-1"
            >
              Contact Us
            </a>
          </div>
        </div>

        {/* Image */}
        <div className="relative overflow-hidden rounded-2xl shadow-md">
          <Image
            src="/images/slide6.jpg"
            alt="Building Concepts steel structure project"
            width={800}
            height={533}
            className="h-auto w-full object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}
