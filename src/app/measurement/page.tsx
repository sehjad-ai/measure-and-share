"use client";
import { useRouter } from "next/navigation";
import { useState, type MouseEvent } from "react";
import { Screen } from "@/components/Navigation/Screen";
import { PhotoPreview } from "@/components/Navigation/PhotoPreview";
import { useMeasurement } from "@/hooks/useMeasurement";
import { measureFoot } from "@/engines/measurement/FootMeasurement";
import type { Point } from "@/engines/calibration/geometry";

export default function Review() {
  const router = useRouter();
  const { calibration, setResult } = useMeasurement();
  const [points, setPoints] = useState<Point[]>([]);
  const [error, setError] = useState<string | null>(null);

  if (!calibration)
    return (<Screen step="/measurement" title="Trace the foot"><p>Calibrate a photo first.</p><PhotoPreview /></Screen>);
  const { url, width, height, pxPerMm } = calibration;

  function add(event: MouseEvent<SVGSVGElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const scale = width / box.width;
    const point = { x: (event.clientX - box.left) * scale, y: (event.clientY - box.top) * scale };
    setPoints((old) => [...old, point]);
    setError(null);
  }
  function calculate() {
    try {
      setResult(measureFoot(points, pxPerMm));
      router.push("/results");
    } catch (cause) {
      setError((cause as Error).message);
    }
  }

  return (
    <Screen step="/measurement" title="Trace the foot">
      <p>Tap around the edge of the foot in order. Include the back of the heel, the longest toe and the widest points. Pinch to zoom.</p>
      <svg viewBox={`0 0 ${width} ${height}`} onClick={add} className="w-full cursor-crosshair rounded-lg" role="img" aria-label="Photo for tracing">
        <image href={url} width={width} height={height} />
        <polygon points={points.map((p) => `${p.x},${p.y}`).join(" ")} fill="#f2c20055" stroke="#f2c200" strokeWidth={width / 300} />
        {points.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={width / 150} fill="#17232e" />)}
      </svg>
      {error && <p role="alert" className="rounded-lg bg-red-100 p-3 text-red-900">{error}</p>}
      <button className="btn-secondary" disabled={!points.length} onClick={() => setPoints(points.slice(0, -1))}>Undo point</button>
      <button className="btn-primary" disabled={points.length < 8} onClick={calculate}>Calculate ({points.length} points)</button>
    </Screen>
  );
}
