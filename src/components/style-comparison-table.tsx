"use client";

import type { StyleComparison } from "@/data/brands";
import { formatChart } from "@/lib/brand-fit";
import { useUnit } from "@/context/unit-context";

export function StyleComparisonTable({ rows }: { rows: StyleComparison[] }) {
  const { unit } = useUnit();

  return (
    <section aria-labelledby="style-comparison-heading" className="overflow-x-auto rounded-xl border border-slate-800/90 bg-[#111827]/90 shadow-[0_12px_36px_rgba(2,6,23,0.45)] ring-1 ring-inset ring-white/[0.06]">
      <div className="border-b border-slate-800/90 px-3 py-3 sm:px-4">
        <h2 id="style-comparison-heading" className="scroll-mt-24 text-sm font-semibold tracking-tight text-ink">
          Style & Model Comparison (4XL)
        </h2>
        <p className="mt-1 text-xs leading-5 text-muted">
          Flat chest is the laid-flat width, not the doubled circumference in the progression table. Sleeve is measured from the center back. Fabric weight stays in ounces.
        </p>
      </div>
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">
          4XL style comparison. Flat chest width, body length, and sleeve length follow the inches or centimeters toggle. Fabric weight stays in ounces.
        </caption>
        <thead>
          <tr className="border-b border-slate-700/80 bg-[#131C31]/95 text-[11px] font-medium uppercase tracking-wide text-slate-300">
            <th scope="col" className="px-3 py-2 font-medium sm:px-4">
              Style
            </th>
            <th scope="col" className="px-3 py-2 text-right font-medium">
              Flat chest
            </th>
            <th scope="col" className="px-3 py-2 text-right font-medium">
              Body length
            </th>
            <th scope="col" className="px-3 py-2 text-right font-medium">
              Sleeve
            </th>
            <th scope="col" className="px-3 py-2 text-right font-medium sm:px-4">
              Fabric weight
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.style} className="border-t border-slate-800/80 even:bg-slate-800/25">
              <th scope="row" className="px-3 py-2 text-left text-sm font-medium text-ink sm:px-4">
                {row.style}
              </th>
              <td className="px-3 py-2 text-right font-mono text-[13px] tabular-nums">{formatChart(row.flatChestWidthInches, unit)}</td>
              <td className="px-3 py-2 text-right font-mono text-[13px] tabular-nums">{formatChart(row.bodyLengthInches, unit)}</td>
              <td className="px-3 py-2 text-right font-mono text-[13px] tabular-nums">{formatChart(row.sleeveLengthInches, unit)}</td>
              <td className="px-3 py-2 text-right font-mono text-[13px] tabular-nums text-slate-200 sm:px-4">{row.fabricWeight}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
