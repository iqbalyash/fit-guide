import type { Brand } from "@/data/brands";
import { SvgLabel } from "@/components/svg-label";
import { formatBoth } from "@/lib/brand-fit";

const measures = [
  {
    key: "chest",
    label: "Chest",
    instruction: "Lay the garment flat. Measure straight across the chest, about an inch below the armhole, then double that width.",
  },
  {
    key: "waist",
    label: "Waist",
    instruction: "Lay the garment flat. Measure straight across the narrowest part of the body.",
  },
  {
    key: "length",
    label: "Length",
    instruction: "Measure from the high point of the shoulder, beside the collar, straight down to the hem.",
  },
] as const;

export function GarmentDiagrams({ brand }: { brand: Brand }) {
  return (
    <section aria-labelledby="measure-diagrams-heading">
      <h2 id="measure-diagrams-heading" className="text-sm font-semibold tracking-tight text-ink">
        Where to measure
      </h2>
      <p className="mt-1 text-xs leading-5 text-muted">
        {brand.basis === "garment"
          ? "These diagrams show a flat garment. Chest on this chart is already the full circumference."
          : "These diagrams show a flat garment. The numbers on this chart are body measurements, not flat widths."}
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {measures.map((measure) => {
          const value = brand[measure.key];
          return (
            <figure key={measure.key} className="rounded-xl border border-line bg-card p-3">
              <FlatGarment measure={measure.key} label={measure.label} />
              <figcaption className="mt-2">
                <span className="block text-sm font-medium text-ink">{measure.label}</span>
                <span className="mt-1 block font-mono text-[13px] tabular-nums tracking-tight text-ink">
                  {value == null ? "—" : formatBoth(value)}
                </span>
                <span className="mt-1 block text-xs leading-5 text-muted">{measure.instruction}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}

function FlatGarment({
  measure,
  label,
}: {
  measure: "chest" | "waist" | "length";
  label: string;
}) {
  return (
    <svg
      viewBox="0 0 240 250"
      width={240}
      height={250}
      className="mx-auto h-44 w-full max-w-[220px]"
      role="img"
      aria-label={`Where to measure ${label.toLowerCase()} on a flat garment`}
    >
      <SvgLabel
        title={`Flat ${label.toLowerCase()} measurement`}
        desc={`Where to measure ${label.toLowerCase()} on a shirt laid flat.`}
      />
      <path
        d="M95 62c0-14 50-14 50 0l43-16 22 36-32 20-10-20v138H72V82L62 102 30 82l22-36 43 16z"
        fill="#F8FAFC"
        stroke="#94A3B8"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      {measure === "chest" ? <Across y={112} /> : null}
      {measure === "waist" ? <Across y={168} /> : null}
      {measure === "length" ? <Down /> : null}
      <text
        x={measure === "length" ? 158 : 120}
        y={measure === "chest" ? 100 : measure === "waist" ? 156 : 140}
        textAnchor={measure === "length" ? "start" : "middle"}
        fill="#4F46E5"
        fontSize="13"
        fontFamily="var(--font-inter), sans-serif"
        fontWeight="600"
      >
        {label}
      </text>
    </svg>
  );
}

function Across({ y }: { y: number }) {
  return (
    <g stroke="#4F46E5" strokeWidth="1.75" strokeLinecap="round">
      <line x1="72" y1={y} x2="168" y2={y} />
      <line x1="72" y1={y - 7} x2="72" y2={y + 7} />
      <line x1="168" y1={y - 7} x2="168" y2={y + 7} />
    </g>
  );
}

function Down() {
  return (
    <g stroke="#4F46E5" strokeWidth="1.75" strokeLinecap="round">
      <line x1="150" y1="62" x2="150" y2="220" />
      <line x1="143" y1="62" x2="157" y2="62" />
      <line x1="143" y1="220" x2="157" y2="220" />
    </g>
  );
}
