"use client";
import Link from "next/link";
import { useEffect, useState, type MouseEvent } from "react";
import { Screen } from "@/components/Navigation/Screen";
import { PhotoPreview } from "@/components/Navigation/PhotoPreview";
import { useMeasurement } from "@/hooks/useMeasurement";
import { calibrate } from "@/engines/calibration/CalibrationEngine";
import { distance, type Point } from "@/engines/calibration/geometry";
import { revokeImage } from "@/utils/cleanup";

export default function CalibrationPage() {
  const { image, calibration, setCalibration } = useMeasurement();
  const [error, setError] = useState<string | null>(null);
  const [points, setPoints] = useState<Point[]>([]);

  useEffect(() => {
    if (!image || calibration) return;
    let cancelled = false;
    setError(null);
    calibrate(image).then(
      (next) => (cancelled ? revokeImage(next) : setCalibration(next)),
      (cause) => !cancelled && setError(cause instanceof Error ? cause.message : "Calibration failed."),
    );
    return () => { cancelled = true; };
  }, [image, calibration, setCalibration]);

  function tap(event: MouseEvent<SVGSVGElement>) {
    if (!calibration) return;
    const box = event.currentTarget.getBoundingClientRect();
    const scale = calibration.width / box.width;
    const point = { x: (event.clientX - box.left) * scale, y: (event.clientY - box.top) * scale };
    setPoints((old) => (old.length === 1 ? [old[0], point] : [point]));
  }

  return (
    <Screen step="/calibration" title="Check calibration">
      {!image && <PhotoPreview />}
      {image && !calibration && !error && <p role="status">Looking for the marker. The first run can take a while.</p>}
      {error && (<><p role="alert" className="rounded-lg bg-red-100 p-3 text-red-900">{error}</p><PhotoPreview /></>)}
      {calibration && (
        <>
          <p>Marker found and perspective corrected. To check the scale, tap both ends of a ruler or other known length lying on the floor.</p>
          <svg viewBox={`0 0 ${calibration.width} ${calibration.height}`} onClick={tap} className="w-full cursor-crosshair rounded-lg"
            role="img" aria-label="Perspective-corrected photo">
            <image href={calibration.url} width={calibration.width} height={calibration.height} />
            {points.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={calibration.width / 90} fill="#f2c200" stroke="#17232e" strokeWidth={calibration.width / 300} />)}
          </svg>
          <p role="status" className="font-bold">
            {points.length === 2 ? `${(distance(points[0], points[1]) / calibration.pxPerMm).toFixed(0)} mm between your points` : "Tap two points."}
          </p>
          <Link href="/capture" className="btn-secondary">Retake photo</Link>
          <Link href="/measurement" className="btn-primary">Continue</Link>
        </>
      )}
    </Screen>
  );
}
