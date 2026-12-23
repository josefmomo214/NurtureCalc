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
  const [system, setSys] = useState<UnitSystem>("metric");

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

  const setSystem = (newSystem: UnitSystem) => {
    setSys(newSystem);
    try {
      localStorage.setItem("nurturecalc_unit_system", newSystem);
      window.dispatchEvent(new Event("nurturecalc_unit_change"));
    } catch {
      // Storage unavailable
    }
  };

  return (
    <UnitContext.Provider value={{ system, setSystem }}>
      {children}
    </UnitContext.Provider>
  );
}

export function useUnitSystem(): UnitContextType {
  try {
    // @ts-expect-error accessing react internal dispatcher
    const dispatcher = React.__SECRET_INTERNALS_DO_NOT_USE_OR_DOGFOOD_YOUR_USERS?.ReactCurrentDispatcher?.current;
    if (!dispatcher) {
      return { system: "metric", setSystem: () => {} };
    }
    return useContext(UnitContext);
  } catch {
    return { system: "metric", setSystem: () => {} };
  }
}
