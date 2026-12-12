"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { useUnit } from "@/context/unit-context";
import {
  findSize,
  FLAT_CHEST_EASE_INCHES,
  placeholderInches,
  toBodyInches,
  type FitName,
  type Gender,
  type MeasureMode,
} from "@/lib/reverse-size";
import { formatLength, inchesToUnit, parseLength, unitToInches, type Unit } from "@/lib/units";

type Draft = {
  unit: Unit;
  text: string;
  inches: number | null;
};

function isXxxxlMatch(gender: Gender, us: string): boolean {
  if (gender === "men") return us === "54";
  return us === "26" || us === "28";
}

const fitLabels: Record<FitName, string> = {
  tight: "Tight Fit",
  regular: "Regular Fit",
  relaxed: "Relaxed Fit",
};

function useLengthDraft() {
  const { unit } = useUnit();
  const [draft, setDraft] = useState<Draft>({ unit: "in", text: "", inches: null });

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

function Segmented<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string; ariaLabel: string }[];
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="grid grid-cols-2 rounded-lg border border-slate-700/80 bg-slate-800/80 p-0.5"
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            aria-label={option.ariaLabel}
            onClick={() => onChange(option.value)}
            className={
              active
                ? "h-8 rounded-md bg-gradient-to-b from-indigo-500 to-indigo-600 px-2 text-[11px] font-semibold tracking-tight whitespace-nowrap text-white shadow-[0_2px_10px_rgba(99,102,241,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-200 ease-glide hover:from-indigo-400 hover:to-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                : "h-8 rounded-md px-2 text-[11px] font-semibold tracking-tight whitespace-nowrap text-muted transition-colors duration-200 ease-glide hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            }
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export function ReverseSizeFinder() {
  const { unit } = useUnit();
  const easeId = useId();
  const [gender, setGender] = useState<Gender>("men");
  const [mode, setMode] = useState<MeasureMode>("body");
  const chest = useLengthDraft();
  const waist = useLengthDraft();

  const chestLabel = gender === "women" ? "Bust" : "Chest";
  const flatChestLabel = gender === "women" ? "Flat bust" : "Flat chest";
  const bodyChest = toBodyInches(chest.inches, mode, "chest");
  const bodyWaist = toBodyInches(waist.inches, mode, "waist");
  const match = findSize(gender, bodyChest, bodyWaist);
  const easeText =
    unit === "in"
      ? `${FLAT_CHEST_EASE_INCHES} in`
      : `${inchesToUnit(FLAT_CHEST_EASE_INCHES, unit).toFixed(1)} cm`;

  const standards = [
    { key: "us", label: "US", value: match?.us },
    { key: "uk", label: "UK", value: match?.uk },
    { key: "eu", label: "EU", value: match?.eu },
    { key: "asian", label: "Asian", value: match?.asian },
  ];

  return (
    <section
      id="reverse-size-finder"
      aria-label="Reverse size finder"
      className="relative min-h-[26rem] w-full min-w-0 max-w-lg scroll-mt-24 rounded-xl border border-slate-800/90 bg-[#111827]/90 shadow-[0_12px_36px_rgba(2,6,23,0.45)] ring-1 ring-inset ring-white/[0.06]"
    >
      <div className="grid gap-2 p-3">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-sm font-semibold tracking-tight">Find your size</h2>
          <p className="font-mono text-[10px] uppercase tracking-wide text-muted">{unit}</p>
        </div>

        <Segmented
          label="Gender"
          value={gender}
          onChange={setGender}
          options={[
            { value: "men", label: "Men", ariaLabel: "Men" },
            { value: "women", label: "Women", ariaLabel: "Women" },
          ]}
        />
        <Segmented
          label="Measurement type"
          value={mode}
          onChange={setMode}
          options={[
            { value: "body", label: "My body", ariaLabel: "My body measurements" },
            { value: "flat", label: "Flat shirt", ariaLabel: "Flat shirt measurements" },
          ]}
        />

        <div className="grid min-h-8 gap-1">
          {mode === "flat" ? (
            <p id={easeId} className="text-[11px] leading-4 text-muted">
              {chestLabel} ×2 − {easeText} ease. Waist ×2.
            </p>
          ) : null}
          <p className="text-[11px] leading-4 text-muted">
            <Link
              href="/how-to-measure"
              className="underline decoration-slate-600 underline-offset-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Not sure where to measure? Follow our flat garment measuring guide.
            </Link>
          </p>
        </div>

        <div className="grid min-w-0 grid-cols-2 gap-2">
          <LengthField
            label={mode === "flat" ? flatChestLabel : chestLabel}
            text={chest.text}
            placeholder={formatLength(placeholderInches(gender, mode, "chest"), unit)}
            unit={unit}
            describedBy={mode === "flat" ? easeId : undefined}
            onChange={chest.onChange}
          />
          <LengthField
            label={mode === "flat" ? "Flat waist" : "Waist"}
            text={waist.text}
            placeholder={formatLength(placeholderInches(gender, mode, "waist"), unit)}
            unit={unit}
            onChange={waist.onChange}
          />
        </div>

        <div className="min-h-28 rounded-lg border border-slate-700/80 bg-slate-800/80 px-2.5 py-2">
          <p className="text-center text-[11px] font-semibold tracking-tight text-ink">Your XXXXL Fit Result</p>
          {match && isXxxxlMatch(gender, match.us) ? (
            <p className="mt-1 text-center text-[11px] leading-4 text-muted">Matches US XXXXL (4XL)</p>
          ) : null}
          <dl className="mt-2 grid grid-cols-4 gap-1 text-center">
            {standards.map((standard) => (
              <div key={standard.key} className="min-w-0">
                <dt className="text-[10px] font-medium uppercase tracking-wide text-muted">
                  {standard.label}
                </dt>
                <dd className="mt-0.5 truncate font-mono text-[13px] font-medium tabular-nums tracking-tight text-ink">
                  {standard.value ?? "—"}
                </dd>
              </div>
            ))}
          </dl>

          <div
            className="mt-2"
            role="img"
            aria-label={match ? `Fit indicator: ${fitLabels[match.fit]}` : "Fit indicator"}
          >
            <div className="grid grid-cols-3 text-center text-[10px] font-medium leading-none">
              {(Object.keys(fitLabels) as FitName[]).map((name) => (
                <span key={name} className={match?.fit === name ? "text-ink" : "text-muted"}>
                  {fitLabels[name]}
                </span>
              ))}
            </div>
            <div className="relative mt-1.5 h-1.5">
              <div className="grid h-full grid-cols-3 gap-0.5">
                {(Object.keys(fitLabels) as FitName[]).map((name) => (
                  <div
                    key={name}
                    className={`rounded-full ${match?.fit === name ? "bg-accent" : "bg-line"}`}
                  />
                ))}
              </div>
              {match ? (
                <span
                  className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-canvas bg-ink"
                  style={{ left: `clamp(5px, ${match.ease * 100}%, calc(100% - 5px))` }}
                />
              ) : null}
            </div>
          </div>

          {match?.outsideAsian4xl ? (
            <p
              role="status"
              className="mt-2 rounded-md bg-warn px-2 py-1 text-center text-[11px] font-semibold leading-4 text-ink"
            >
              Outside standard Asian XXXXL charts.
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function LengthField({
  label,
  text,
  placeholder,
  unit,
  describedBy,
  onChange,
}: {
  label: string;
  text: string;
  placeholder: string;
  unit: Unit;
  describedBy?: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid min-w-0 gap-1">
      <span className="text-[11px] font-medium text-muted">{label}</span>
      <span className="flex h-9 min-w-0 items-center rounded-lg border border-slate-700/80 bg-slate-800/80 focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-500/25">
        <input
          value={text}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          inputMode="decimal"
          autoComplete="off"
          aria-describedby={describedBy}
          className="h-full min-w-0 flex-1 bg-transparent px-2.5 font-mono text-sm tabular-nums tracking-tight text-slate-100 outline-none placeholder:text-slate-400"
        />
        <span className="pr-2 font-mono text-[10px] uppercase text-muted">{unit}</span>
      </span>
    </label>
  );
}
