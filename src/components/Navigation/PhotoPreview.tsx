"use client";
import Link from "next/link";
import { useMeasurement } from "@/hooks/useMeasurement";

export function PhotoPreview() {
  const { image } = useMeasurement();
  if (!image)
    return (
      <div className="space-y-3">
        <p>No photo yet. Photos are kept only until you clear them or reload.</p>
        <Link href="/capture" className="btn-primary">Take or choose a photo</Link>
      </div>
    );
  return (
    <div className="space-y-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image.url} alt="Your foot photo" className="w-full rounded-lg" />
      <Link href="/capture" className="btn-secondary">Retake photo</Link>
    </div>
  );
}
