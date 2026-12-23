"use client";

import { createContext, useContext, useState, useSyncExternalStore, ReactNode } from "react";

export type UnitSystem = "metric" | "imperial";

interface UnitContextType {
  system: UnitSystem;
  setSystem: (system: UnitSystem) => void;
}

const UnitContext = createContext<UnitContextType>({
  system: "metric",
  setSystem: () => {},
});

export function UnitProvider({ children }: { children: ReactNode }) {
  const [overrideSystem, setOverrideSystem] = useState<UnitSystem | null>(null);

  const storedSystem = useSyncExternalStore(
    (callback) => {
      window.addEventListener("storage", callback);
      return () => window.removeEventListener("storage", callback);
    },
    () => {
      try {
        const saved = localStorage.getItem("nurturecalc_unit_system");
        if (saved === "metric" || saved === "imperial") {
          return saved as UnitSystem;
        }
      } catch {
        // Storage unavailable or restricted
      }
      return "metric" as UnitSystem;
    },
    () => "metric" as UnitSystem
  );

  const system = overrideSystem !== null ? overrideSystem : storedSystem;

  const setSystem = (newSystem: UnitSystem) => {
    setOverrideSystem(newSystem);
    try {
      localStorage.setItem("nurturecalc_unit_system", newSystem);
    } catch {
      // Storage unavailable or restricted
    }
  };

  return (
    <UnitContext.Provider value={{ system, setSystem }}>
      {children}
    </UnitContext.Provider>
  );
}

export function useUnitSystem() {
  try {
    const context = useContext(UnitContext);
    if (context) return context;
  } catch {
    // Ignored during prerender or error boundary
  }
  return { system: "metric" as UnitSystem, setSystem: () => {} };
}
