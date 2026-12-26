"use client";
import Link from "next/link";
import { Screen } from "@/components/Navigation/Screen";
import { PhotoPreview } from "@/components/Navigation/PhotoPreview";
import { useMeasurement } from "@/hooks/useMeasurement";

const show = (mm: number | null | undefined) => (mm == null ? "Not measured" : `${mm.toFixed(0)} mm (${(mm / 10).toFixed(1)} cm)`);

export default function Results() {
  const { result } = useMeasurement();
  const rows = [
    ["Foot length", show(result?.lengthMm)],
    ["Foot width", show(result?.widthMm)],
    ["Measurement quality", result ? "Not validated (hand-traced)" : "Not assessed"],
    ["Estimated uncertainty", result?.uncertaintyMm == null ? "Not assessed" : `±${result.uncertaintyMm} mm`],
  ];
  return (
    <Screen step="/results" title="Results">
      <dl className="divide-y divide-line rounded-lg bg-white px-4">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 py-3"><dt>{label}</dt><dd className="font-bold">{value}</dd></div>
        ))}
      </dl>
      <p className="text-sm">Shoe sizes differ between manufacturers, so this app does not give an exact shoe size.</p>
      <PhotoPreview />
      <Link href="/share" className="btn-secondary">Preview the next screen</Link>
    </Screen>
  );
}
