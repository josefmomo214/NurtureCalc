"use client";

import { UnitProvider } from "@/context/UnitContext";
import { ReactNode, useState, useEffect } from "react";

export default function ClientProviders({ children }: { children: ReactNode }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <>{children}</>;
  }

  return (
    <UnitProvider>
      {children}
    </UnitProvider>
  );
}
