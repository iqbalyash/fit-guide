"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { formatLength, type Unit } from "@/lib/units";

type UnitContextValue = {
  unit: Unit;
  setUnit: (unit: Unit) => void;
  format: (inches: number) => string;
};

const UnitContext = createContext<UnitContextValue | null>(null);

export function UnitProvider({ children }: { children: React.ReactNode }) {
  const [unit, setUnit] = useState<Unit>("in");

  const value = useMemo<UnitContextValue>(
    () => ({
      unit,
      setUnit,
      format: (inches) => formatLength(inches, unit),
    }),
    [unit],
  );

  return <UnitContext.Provider value={value}>{children}</UnitContext.Provider>;
}

export function useUnit() {
  const value = useContext(UnitContext);
  if (!value) {
    throw new Error("useUnit must be used within UnitProvider");
  }
  return value;
}
