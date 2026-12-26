"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { CapturedImage, MeasurementResult } from "@/types/measurement";
import { revokeImage } from "@/utils/cleanup";

interface Store {
  image: CapturedImage | null;
  result: MeasurementResult | null;
  setImage: (image: CapturedImage) => void;
  clear: () => void;
}

const Context = createContext<Store | null>(null);

export function MeasurementProvider({ children }: { children: ReactNode }) {
  const [image, setImageState] = useState<CapturedImage | null>(null);
  // Stays null until a real measurement engine exists (Stage 4).
  const [result, setResult] = useState<MeasurementResult | null>(null);
  const current = useRef<CapturedImage | null>(null);

  const replace = useCallback((next: CapturedImage | null) => {
    revokeImage(current.current);
    current.current = next;
    setImageState(next);
    setResult(null);
  }, []);
  const clear = useCallback(() => replace(null), [replace]);

  useEffect(() => () => revokeImage(current.current), []);

  return <Context.Provider value={{ image, result, setImage: replace, clear }}>{children}</Context.Provider>;
}

export function useMeasurement(): Store {
  const store = useContext(Context);
  if (!store) throw new Error("useMeasurement needs MeasurementProvider");
  return store;
}
