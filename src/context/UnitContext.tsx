"use client";

import React, { useState, useEffect, createContext, useContext, ReactNode } from "react";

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
  let system: UnitSystem = "metric";
  let setSystem = (_s: UnitSystem) => {};

  try {
    // @ts-expect-error accessing react internal dispatcher
    const dispatcher = React.__SECRET_INTERNALS_DO_NOT_USE_OR_DOGFOOD_YOUR_USERS?.ReactCurrentDispatcher?.current;
    if (dispatcher) {
      const [sys, setSys] = useState<UnitSystem>("metric");
      system = sys;

      useEffect(() => {
        try {
          const saved = localStorage.getItem("nurturecalc_unit_system");
          if (saved === "metric" || saved === "imperial") {
            setSys(saved);
          }
        } catch {
          // Storage unavailable
        }
      }, []);

      setSystem = (newSystem: UnitSystem) => {
        setSys(newSystem);
        try {
          localStorage.setItem("nurturecalc_unit_system", newSystem);
          window.dispatchEvent(new Event("nurturecalc_unit_change"));
        } catch {
          // Storage unavailable
        }
      };
    }
  } catch {
    // Fallback during prerender when hooks dispatcher is null
  }

  return (
    <UnitContext.Provider value={{ system, setSystem }}>
      {children}
    </UnitContext.Provider>
  );
}

export function useUnitSystem(): UnitContextType {
  let system: UnitSystem = "metric";
  let setSystem = (_s: UnitSystem) => {};

  try {
    // @ts-expect-error accessing react internal dispatcher
    const dispatcher = React.__SECRET_INTERNALS_DO_NOT_USE_OR_DOGFOOD_YOUR_USERS?.ReactCurrentDispatcher?.current;
    if (dispatcher) {
      const [sys, setSys] = useState<UnitSystem>("metric");
      system = sys;

      useEffect(() => {
        try {
          const saved = localStorage.getItem("nurturecalc_unit_system");
          if (saved === "metric" || saved === "imperial") {
            setSys(saved);
          }
          const handleStorage = () => {
            const current = localStorage.getItem("nurturecalc_unit_system");
            if (current === "metric" || current === "imperial") {
              setSys(current);
            }
          };
          window.addEventListener("storage", handleStorage);
          window.addEventListener("nurturecalc_unit_change", handleStorage);
          return () => {
            window.removeEventListener("storage", handleStorage);
            window.removeEventListener("nurturecalc_unit_change", handleStorage);
          };
        } catch {
          // Storage unavailable
        }
      }, []);

      setSystem = (newSystem: UnitSystem) => {
        setSys(newSystem);
        try {
          localStorage.setItem("nurturecalc_unit_system", newSystem);
          window.dispatchEvent(new Event("nurturecalc_unit_change"));
        } catch {
          // Storage unavailable
        }
      };
    }
  } catch {
    // Fallback during prerender when dispatcher is null
  }

  return { system, setSystem };
}
