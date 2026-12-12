"use client";

import Link from "next/link";
import { useState } from "react";
import { useUnit } from "@/context/unit-context";
import type { InchValue } from "@/data/brands";
import { chartPrefill, checkFit, formatChart } from "@/lib/brand-fit";
import type { Fit } from "@/lib/sizes";
import { formatLength, parseLength, unitToInches, type Unit } from "@/lib/units";

type Draft = {
  unit: Unit;
  text: string;
  inches: number | null;
};

function usePrefilledLength(initialInches: number | null) {
  const { unit } = useUnit();
  const [draft, setDraft] = useState<Draft>({
    unit: "in",
    text: initialInches == null ? "" : formatLength(initialInches, "in"),
    inches: initialInches,
  });

  const text =
    draft.unit === unit || draft.inches == null ? draft.text : formatLength(draft.inches, unit);

  function onChange(next: string) {
    if (next !== "" && !/^\d*\.?\d*$/.test(next)) return;
    const parsed = parseLength(next);
    setDraft({
      unit,
      text: next,
      inches: parsed == null ? null : unitToInches(parsed, unit),
    });
  }

  return { text, inches: draft.inches, onChange };
}

export function FitCheckBar({
  name,
  basis,
  fit,
  chest,
  waist,
  stockUrl,
}: {
  name: string;
  basis: "body" | "garment";
  fit: Fit;
  chest: InchValue | null;
  waist: InchValue | null;
  stockUrl?: string;
}) {
  const { unit } = useUnit();
  const chestField = usePrefilledLength(chartPrefill(chest));
  const waistField = usePrefilledLength(chartPrefill(waist));
  const result = checkFit(
    { basis, fit, chest, waist },
    chestField.inches,
    waistField.inches,
    unit,
  );
  const ranged =
    (chest != null && typeof chest !== "number") || (waist != null && typeof waist !== "number");
  const helper =
    chest == null && waist == null
      ? "This chart does not publish a chest or waist."
      : [
          "Published numbers are filled in.",
          ranged ? "A range starts in the middle." : "",
          chest == null ? "Chest is not published." : "",
          waist == null ? "Waist is not published." : "",
        ]
          .filter(Boolean)
          .join(" ");

  return (
    <>
    <section
      id="fit-check"
      aria-labelledby="fit-check-heading"
      className="scroll-mt-24 rounded-xl border border-slate-800/90 bg-[#111827]/90 p-3 shadow-[0_12px_36px_rgba(2,6,23,0.45)] ring-1 ring-inset ring-white/[0.06] sm:p-4"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-md">
          <h2 id="fit-check-heading" className="scroll-mt-24 text-base font-semibold tracking-tight text-ink">
            Will this {name} XXXXL fit me?
          </h2>
          <p className="mt-1 text-xs leading-5 text-muted">{helper}</p>
          <p className="mt-2 text-xs leading-5 text-muted">
            Compare these specs against our{" "}
            <Link href="/#conversion-chart" className="font-medium text-ink underline decoration-slate-600 underline-offset-2 hover:decoration-indigo-400">
              master XXXXL size chart
            </Link>{" "}
            or test your exact body measurements in the{" "}
            <Link href="/#reverse-size-finder" className="font-medium text-ink underline decoration-slate-600 underline-offset-2 hover:decoration-indigo-400">
              XXXXL Reverse Size Finder
            </Link>
            .
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:w-[28rem]">
          <ChartField
            label="Chest"
            chart={chest}
            text={chestField.text}
            unit={unit}
            onChange={chestField.onChange}
          />
          <ChartField
            label="Waist"
            chart={waist}
            text={waistField.text}
            unit={unit}
            onChange={waistField.onChange}
          />
        </div>
      </div>
      <p
        role="status"
        aria-live="polite"
        className={`mt-3 rounded-lg px-3 py-2 text-sm leading-5 font-medium text-ink ${
          result.tone === "fits"
            ? "bg-true/20"
            : result.tone === "tight"
              ? "bg-warn/30"
              : "bg-canvas"
        }`}
      >
        {result.text}
      </p>
    </section>
    <div className="fixed inset-x-4 bottom-4 z-40 md:hidden">
      <div className="grid gap-2 rounded-2xl border border-white/10 bg-slate-900/90 p-3 text-white shadow-2xl backdrop-blur-xl">
        <p className="text-sm font-medium leading-5">Will this {name} XXXXL fit me?</p>
        <div className="grid grid-cols-2 gap-2">
          <a
            href="#fit-check"
            className="inline-flex h-9 items-center justify-center rounded-lg bg-gradient-to-b from-indigo-500 to-indigo-600 px-2 text-center text-[11px] font-semibold text-white shadow-[0_2px_10px_rgba(99,102,241,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] hover:from-indigo-400 hover:to-indigo-600"
          >
            Jump to Fit Check
          </a>
          {stockUrl ? (
            <a
              href={stockUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center justify-center rounded-lg border border-white/15 bg-white/10 px-2 text-center text-[11px] font-semibold text-white"
            >
              Check XXXXL Stock
            </a>
          ) : null}
        </div>
      </div>
    </div>
    </>
  );
}

function ChartField({
  label,
  chart,
  text,
  unit,
  onChange,
}: {
  label: string;
  chart: InchValue | null;
  text: string;
  unit: Unit;
  onChange: (value: string) => void;
}) {
  const published = chart != null;
  return (
    <div className="min-w-0">
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted">{label}</p>
      <p className="mt-0.5 font-mono text-lg leading-none font-medium tabular-nums tracking-tight text-ink">
        {formatChart(chart, unit)}
        {published ? <span className="ml-1 text-[11px] font-normal text-muted">{unit}</span> : null}
      </p>
      <label className="mt-2 grid gap-1">
        <span className="sr-only">Your {label.toLowerCase()}</span>
        <span
          className={`flex h-9 min-w-0 items-center overflow-hidden rounded-lg border border-slate-700/80 bg-slate-800/80 ${
            published ? "focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-500/25" : "opacity-60"
          }`}
        >
          <input
            value={published ? text : ""}
            placeholder="—"
            onChange={(event) => onChange(event.target.value)}
            inputMode="decimal"
            autoComplete="off"
            disabled={!published}
            aria-label={`Your ${label.toLowerCase()}, starting from the ${label.toLowerCase()} on this chart`}
            className="h-full min-w-0 flex-1 bg-transparent px-2.5 font-mono text-sm tabular-nums tracking-tight text-slate-100 outline-none placeholder:text-slate-400 disabled:cursor-not-allowed"
          />
          <span className="pr-2 font-mono text-[10px] uppercase text-muted">{unit}</span>
        </span>
      </label>
    </div>
  );
}
