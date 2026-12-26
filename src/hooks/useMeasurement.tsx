"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { CapturedImage, MeasurementResult } from "@/types/measurement";
import type { Calibration } from "@/engines/calibration/CalibrationEngine";
import { revokeImage } from "@/utils/cleanup";

interface Store {
  image: CapturedImage | null;
  result: MeasurementResult | null;
  setImage: (image: CapturedImage) => void;
  clear: () => void;
  setResult: (result: MeasurementResult) => void;
  calibration: Calibration | null;
  setCalibration: (next: Calibration | null) => void;
}

const Context = createContext<Store | null>(null);

export function MeasurementProvider({ children }: { children: ReactNode }) {
  const [image, setImageState] = useState<CapturedImage | null>(null);
  const [result, setResult] = useState<MeasurementResult | null>(null);
  const current = useRef<CapturedImage | null>(null);

  const replace = useCallback((next: CapturedImage | null) => {
    revokeImage(current.current);
    current.current = next;
    setImageState(next);
    setCalibration(null);
    setResult(null);
  }, []);
  const [calibration, setCalibration] = useState<Calibration | null>(null);
  // Frees the corrected photo when it is replaced or removed.
  useEffect(() => () => revokeImage(calibration), [calibration]);
  const clear = useCallback(() => replace(null), [replace]);

  useEffect(() => () => revokeImage(current.current), []);

  return <Context.Provider value={{ image, result, setImage: replace, clear, setResult, calibration, setCalibration }}>{children}</Context.Provider>;
}

export function useMeasurement(): Store {
  const store = useContext(Context);
  if (!store) throw new Error("useMeasurement needs MeasurementProvider");
  return store;
}
