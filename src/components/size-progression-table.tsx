"use client";

import type { SizeTier } from "@/data/brands";
import { formatChart } from "@/lib/brand-fit";
import { useUnit } from "@/context/unit-context";

export function SizeProgressionTable({ rows, chestLabel }: { rows: SizeTier[]; chestLabel: string }) {
  const { unit } = useUnit();
  const showSleeve = rows.some((row) => row.sleeveLengthInches !== undefined);
  const showShoulder = rows.some((row) => row.shoulderWidthInches !== undefined);

  return (
    <section aria-labelledby="size-progression-heading" className="overflow-x-auto rounded-xl border border-slate-800/90 bg-[#111827]/90 shadow-[0_12px_36px_rgba(2,6,23,0.45)] ring-1 ring-inset ring-white/[0.06]">
      <div className="border-b border-slate-800/90 px-3 py-3 sm:px-4">
        <h2 id="size-progression-heading" className="scroll-mt-24 text-sm font-semibold tracking-tight text-ink">
          Full Extended Size Progression (2XL – 5XL)
        </h2>
        <p className="mt-1 text-xs leading-5 text-muted">
          The indigo row is this brand&apos;s XXXXL / 4XL tier. A dash means that cell is not on the published sheet.
        </p>
      </div>
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">
          {chestLabel}, waist, hip, and length from 2XL through 5XL
          {showSleeve ? ", plus sleeve length" : ""}
          {showShoulder ? " and shoulder width" : ""}. Values follow the inches or centimeters toggle.
        </caption>
        <thead>
          <tr className="sticky top-16 z-30 border-b border-slate-700/80 bg-[#131C31]/95 text-[11px] font-medium uppercase tracking-wide text-slate-300 backdrop-blur-md">
            <th scope="col" className="px-3 py-2 font-medium sm:px-4">
              Size
            </th>
            <th scope="col" className="px-3 py-2 text-right font-medium">
              {chestLabel}
            </th>
            <th scope="col" className="px-3 py-2 text-right font-medium">
              Waist
            </th>
            <th scope="col" className="px-3 py-2 text-right font-medium">
              Hip
            </th>
            <th scope="col" className={`px-3 py-2 text-right font-medium ${showSleeve || showShoulder ? "" : "sm:px-4"}`}>
              Length
            </th>
            {showSleeve ? (
              <th scope="col" className="px-3 py-2 text-right font-medium">
                Sleeve
              </th>
            ) : null}
            {showShoulder ? (
              <th scope="col" className="px-3 py-2 text-right font-medium sm:px-4">
                Shoulder
              </th>
            ) : null}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.label}
              className={
                row.highlight
                  ? "border-t border-indigo-400/30 bg-indigo-500/15 text-slate-50"
                  : "border-t border-slate-800/80 even:bg-slate-800/25"
              }
            >
              <th scope="row" className="px-3 py-2 text-left text-sm font-medium text-ink sm:px-4">
                {row.label}
                {row.highlight ? <span className="ml-2 text-[10px] font-semibold uppercase tracking-wide text-indigo-300">XXXXL</span> : null}
              </th>
              <td className="px-3 py-2 text-right font-mono text-[13px] tabular-nums">{formatChart(row.chestOrBustInches, unit)}</td>
              <td className="px-3 py-2 text-right font-mono text-[13px] tabular-nums">{formatChart(row.waistInches, unit)}</td>
              <td className="px-3 py-2 text-right font-mono text-[13px] tabular-nums">{formatChart(row.hipInches ?? null, unit)}</td>
              <td className={`px-3 py-2 text-right font-mono text-[13px] tabular-nums ${showSleeve || showShoulder ? "" : "sm:px-4"}`}>
                {formatChart(row.lengthInches ?? null, unit)}
              </td>
              {showSleeve ? (
                <td className="px-3 py-2 text-right font-mono text-[13px] tabular-nums">{formatChart(row.sleeveLengthInches ?? null, unit)}</td>
              ) : null}
              {showShoulder ? (
                <td className="px-3 py-2 text-right font-mono text-[13px] tabular-nums sm:px-4">
                  {formatChart(row.shoulderWidthInches ?? null, unit)}
                </td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
