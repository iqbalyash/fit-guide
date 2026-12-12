"use client";

import { useState } from "react";
import { FitBadge } from "@/components/fit-badge";
import { Measurement } from "@/components/measurement";
import { useUnit } from "@/context/unit-context";
import { closestByChest } from "@/lib/sizes";
import { formatLength, parseLength, unitToInches, type Unit } from "@/lib/units";

type Draft = {
  unit: Unit;
  text: string;
  inches: number | null;
};

const starterInches = 36;

export function ChestCalculator() {
  const { unit } = useUnit();
  const [draft, setDraft] = useState<Draft>({
    unit: "in",
    text: formatLength(starterInches, "in"),
    inches: starterInches,
  });

  const text =
    draft.unit === unit || draft.inches == null
      ? draft.text
      : formatLength(draft.inches, unit);

  const match = draft.inches == null ? null : closestByChest(draft.inches);
  const delta = match && draft.inches != null ? draft.inches - match.chest : 0;

  function onChange(next: string) {
    if (next !== "" && !/^\d*\.?\d*$/.test(next)) return;
    const parsed = parseLength(next);
    setDraft({
      unit,
      text: next,
      inches: parsed == null ? null : unitToInches(parsed, unit),
    });
  }

  return (
    <section className="rounded-xl border border-line bg-card">
      <div className="border-b border-line px-4 py-3">
        <h2 className="text-sm font-semibold tracking-tight">Chest calculator</h2>
      </div>
      <div className="grid gap-4 p-4">
        <label className="grid gap-1.5">
          <span className="text-xs font-medium text-muted">Your chest</span>
          <span className="flex h-10 items-center rounded-lg border border-line bg-canvas focus-within:ring-2 focus-within:ring-accent">
            <input
              value={text}
              onChange={(event) => onChange(event.target.value)}
              inputMode="decimal"
              autoComplete="off"
              aria-describedby="chest-hint"
              className="h-full min-w-0 flex-1 bg-transparent px-3 font-mono text-sm tabular-nums tracking-tight text-ink outline-none"
            />
            <span className="pr-3 font-mono text-[11px] uppercase text-muted">
              {unit}
            </span>
          </span>
        </label>
        <p id="chest-hint" className="text-xs leading-5 text-muted">
          Same length, either unit. The header switch updates this field and the chart together.
        </p>
        {match && draft.inches != null ? (
          <div className="grid gap-2 rounded-lg border border-line bg-canvas px-3 py-3">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold tracking-tight">Size {match.size}</p>
              <FitBadge fit={match.fit} />
            </div>
            <p className="text-xs leading-5 text-muted">
              {Math.abs(delta) < 0.05 ? (
                "Matches this size on the chest."
              ) : (
                <>
                  <Measurement inches={Math.abs(delta)} showUnit />{" "}
                  {delta > 0 ? "above" : "below"} the {match.size} chest.
                </>
              )}
            </p>
          </div>
        ) : (
          <p className="text-xs leading-5 text-muted">Enter a chest measurement.</p>
        )}
      </div>
    </section>
  );
}
