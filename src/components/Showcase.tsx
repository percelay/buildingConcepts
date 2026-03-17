import PhotoPlaceholder from "@/components/PhotoPlaceholder";

export default function Showcase() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-red-accent">
              Photography Reserved
            </p>
            <h2 className="mt-4 font-heading text-4xl font-bold uppercase leading-tight text-ink md:text-5xl">
              Leave room for project imagery that matches the size of the work.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-relaxed text-steel">
            These placeholders are intentionally built into the composition so
            commissioned photography can be dropped in later without forcing a
            redesign.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.12fr_0.88fr]">
          <PhotoPlaceholder
            className="min-h-[520px]"
            kicker="Needed In Final Launch"
            title="Signature Exterior Showcase"
            note="Use a polished, wide exterior shot with a clean horizon line, site work, and a finished building that feels large and expensive."
          />
          <div className="grid gap-6">
            <PhotoPlaceholder
              className="min-h-[247px]"
              kicker="Needed In Final Launch"
              title="Standing Seam Roof Detail"
              note="Capture material quality, edge detailing, and weather-tight confidence."
            />
            <PhotoPlaceholder
              className="min-h-[247px]"
              kicker="Needed In Final Launch"
              title="Client-Facing Arrival View"
              note="Reserve this for a project entrance image with vehicles, signage, or branded frontage."
              align="end"
            />
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <PhotoPlaceholder
            className="min-h-[220px]"
            kicker="Needed In Final Launch"
            title="Interior Volume Perspective"
            note="Wide-lens interior photography should show unobstructed span and usable operational space."
          />
          <PhotoPlaceholder
            className="min-h-[220px]"
            kicker="Needed In Final Launch"
            title="Construction-In-Progress Detail"
            note="A controlled progress image can reinforce installation precision, sequencing, and field competence."
            align="end"
          />
        </div>
      </div>
    </section>
  );
}
