interface PhotoPlaceholderProps {
  title: string;
  note: string;
  kicker?: string;
  className?: string;
  align?: "start" | "end";
}

export default function PhotoPlaceholder({
  title,
  note,
  kicker = "Photography Reserved",
  className = "",
  align = "start",
}: PhotoPlaceholderProps) {
  const alignmentClass =
    align === "end" ? "items-end text-right" : "items-start text-left";

  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] border border-navy/10 bg-[linear-gradient(135deg,rgba(0,40,104,0.08),rgba(255,255,255,0.94),rgba(191,10,48,0.08))] p-4 shadow-[0_24px_80px_rgba(9,17,31,0.10)] ${className}`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.72),rgba(255,255,255,0.2)),linear-gradient(90deg,rgba(0,40,104,0.05)_1px,transparent_1px),linear-gradient(rgba(0,40,104,0.05)_1px,transparent_1px)] bg-[size:auto,36px_36px,36px_36px]" />
      <div
        className={`relative flex h-full min-h-[220px] ${alignmentClass} justify-between rounded-[1.5rem] border border-dashed border-navy/25 bg-white/70 p-6 backdrop-blur-sm`}
      >
        <span className="rounded-full border border-red-accent/20 bg-red-accent/10 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-red-accent">
          {kicker}
        </span>
        <div className="space-y-2">
          <p className="font-heading text-2xl font-semibold uppercase tracking-[0.08em] text-navy">
            {title}
          </p>
          <p className="max-w-md text-sm leading-relaxed text-gray-600">
            {note}
          </p>
        </div>
      </div>
    </div>
  );
}
