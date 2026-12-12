"use client";

import { useUnit } from "@/context/unit-context";

export function Measurement({
  inches,
  showUnit = false,
}: {
  inches: number;
  showUnit?: boolean;
}) {
  const { unit, format } = useUnit();

  return (
    <span className="font-mono text-[13px] tabular-nums tracking-tight text-ink">
      {format(inches)}
      {showUnit ? (
        <span className="ml-1 text-[11px] text-muted">{unit}</span>
      ) : null}
    </span>
  );
}
