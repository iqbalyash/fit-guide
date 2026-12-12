"use client";

import { useUnit } from "@/context/unit-context";
import { mens4xl, womens4xl, type RegionalRow } from "@/lib/regional-4xl";

export function RegionalSizeCharts() {
  const { unit } = useUnit();

  return (
    <section aria-labelledby="regional-4xl-heading" className="grid gap-4">
      <div className="max-w-3xl">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="regional-4xl-heading" className="min-w-0 scroll-mt-24 text-base font-semibold tracking-tight text-balance text-ink">
            Standard 4XL / XXXXL Size Conversion Chart (Inches & CM)
          </h2>
          <p className="shrink-0 font-mono text-[11px] uppercase tracking-wide text-muted">{unit}</p>
        </div>
        <p className="mt-2 text-sm leading-6 text-muted">
          These rows are body measurements. A finished garment usually adds 3 to 5 inches of ease.
        </p>
      </div>
      <Chart title="Men's 4XL Body Measurements" rows={mens4xl} />
      <Chart title="Women's 4XL / 4X Body Measurements" rows={womens4xl} />
    </section>
  );
}

function Chart({ title, rows }: { title: string; rows: RegionalRow[] }) {
  const labels = rows[0]?.measures.map((measure) => measure.label) ?? [];

  return (
    <div className="rounded-xl border border-slate-200/80 bg-white/95 shadow-[0_8px_30px_rgb(15,23,42,0.04)] ring-1 ring-inset ring-white">
      <h3 className="border-b border-line px-4 py-3 text-sm font-semibold tracking-tight text-ink">{title}</h3>
      <ul className="divide-y divide-line md:hidden">
        {rows.map((row) => (
          <li key={row.id} className={row.asian ? "bg-warn/15 px-4 py-3" : "px-4 py-3"}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-ink">{row.region}</p>
                <p className="mt-0.5 text-[11px] text-muted">{row.size}</p>
              </div>
              {row.asian ? <SmallerFitBadge /> : null}
            </div>
            <dl className="mt-2 grid grid-cols-3 gap-2">
              {row.measures.map((measure) => (
                <div key={measure.label}>
                  <dt className="text-[10px] font-medium uppercase tracking-wide text-muted">{measure.label}</dt>
                  <dd className="mt-0.5">
                    <Range min={measure.min} max={measure.max} />
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      <div className="hidden md:block">
        <table className="w-full border-separate border-spacing-0 text-left">
          <caption className="sr-only">{title}. Lengths use the unit selected in the header.</caption>
          <thead>
            <tr className="text-[11px] font-medium uppercase tracking-wide text-muted">
              <th scope="col" className="sticky top-16 z-30 border-b border-slate-200 bg-slate-50/90 px-4 py-2 font-medium backdrop-blur-md">
                Region
              </th>
              <th scope="col" className="sticky top-16 z-30 border-b border-slate-200 bg-slate-50/90 px-3 py-2 font-medium backdrop-blur-md">
                Size
              </th>
              {labels.map((label) => (
                <th
                  key={label}
                  scope="col"
                  className="sticky top-16 z-30 border-b border-slate-200 bg-slate-50/90 px-3 py-2 text-right font-medium backdrop-blur-md"
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className={row.asian ? "bg-amber-50/80" : ""}>
                <th scope="row" className="border-t border-slate-200 px-4 py-2.5 text-left text-sm font-medium text-ink">
                  <span className="inline-flex flex-wrap items-center gap-2">
                    {row.region}
                    {row.asian ? <SmallerFitBadge /> : null}
                  </span>
                </th>
                <td className="border-t border-slate-200 px-3 py-2.5 text-sm text-muted">{row.size}</td>
                {row.measures.map((measure) => (
                  <td key={measure.label} className="border-t border-slate-200 px-3 py-2.5 text-right">
                    <Range min={measure.min} max={measure.max} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Range({ min, max }: { min: number; max: number }) {
  const { format } = useUnit();
  return (
    <span className="font-mono text-[13px] tabular-nums tracking-tight text-ink">
      {format(min)}–{format(max)}
    </span>
  );
}

function SmallerFitBadge() {
  return (
    <span className="inline-flex items-center whitespace-nowrap rounded-full border border-amber-200/80 bg-amber-50/90 px-2 py-0.5 text-[11px] font-semibold tracking-tight text-amber-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]">
      Smaller fit
    </span>
  );
}
