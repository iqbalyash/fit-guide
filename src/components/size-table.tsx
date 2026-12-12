"use client";

import { Measurement } from "@/components/measurement";
import { FitBadge } from "@/components/fit-badge";
import { useUnit } from "@/context/unit-context";
import { sizeChart } from "@/lib/sizes";

const columns = [
  { key: "chest", label: "Chest" },
  { key: "waist", label: "Waist" },
  { key: "hip", label: "Hip" },
  { key: "inseam", label: "Inseam" },
] as const;

export function SizeTable() {
  const { unit } = useUnit();

  return (
    <section className="overflow-hidden rounded-xl border border-line bg-card">
      <div className="flex items-baseline justify-between gap-3 border-b border-line px-4 py-3">
        <h2 className="text-sm font-semibold tracking-tight">Sample size chart</h2>
        <p className="font-mono text-[11px] uppercase tracking-wide text-muted">
          {unit}
        </p>
      </div>
      <ul className="divide-y divide-line sm:hidden">
        {sizeChart.map((row) => (
          <li key={row.size} className="grid gap-2.5 px-4 py-3">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium text-ink">{row.size}</span>
              <FitBadge fit={row.fit} />
            </div>
            <dl className="grid grid-cols-4 gap-2">
              {columns.map((column) => (
                <div key={column.key} className="min-w-0">
                  <dt className="text-[10px] font-medium uppercase tracking-wide text-muted">
                    {column.label}
                  </dt>
                  <dd className="mt-0.5">
                    <Measurement inches={row[column.key]} />
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">
            Sample apparel sizes. Lengths use the unit selected in the header.
          </caption>
          <thead>
            <tr className="text-[11px] font-medium uppercase tracking-wide text-muted">
              <th scope="col" className="sticky left-0 bg-card px-4 py-2 font-medium">
                Size
              </th>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className="px-3 py-2 text-right font-medium"
                >
                  {column.label}
                </th>
              ))}
              <th scope="col" className="px-4 py-2 text-right font-medium">
                Fit
              </th>
            </tr>
          </thead>
          <tbody>
            {sizeChart.map((row) => (
              <tr key={row.size} className="group border-t border-line">
                <th
                  scope="row"
                  className="sticky left-0 bg-card px-4 py-2.5 text-left text-sm font-medium text-ink group-hover:bg-canvas"
                >
                  {row.size}
                </th>
                {columns.map((column) => (
                  <td key={column.key} className="px-3 py-2.5 text-right">
                    <Measurement inches={row[column.key]} />
                  </td>
                ))}
                <td className="px-4 py-2.5 text-right">
                  <FitBadge fit={row.fit} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
