"use client";
import { useState } from "react";
import { useCamera } from "@/hooks/useCamera";
import { toCapturedImage } from "@/utils/image";
import type { CapturedImage } from "@/types/measurement";

export function CameraCapture({ onCapture }: { onCapture: (image: CapturedImage) => void }) {
  const { videoRef, status, error, start, stop } = useCamera();
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);

  async function capture() {
    if (!videoRef.current) return;
    setBusy(true);
    setFailed(false);
    try {
      const image = await toCapturedImage(videoRef.current);
      stop();
      onCapture(image);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="space-y-3">
      <video ref={videoRef} playsInline muted aria-label="Camera preview"
        className={status === "live" ? "w-full rounded-lg bg-black" : "hidden"} />
      {(error || failed) && <p role="alert" className="rounded-lg bg-red-100 p-3 text-red-900">{error ?? "The photo could not be taken. Try again."}</p>}
      {status === "live" ? (
        <button className="btn-primary" onClick={capture} disabled={busy}>{busy ? "Saving photo…" : "Capture photo"}</button>
      ) : (
        <button className="btn-primary" onClick={start} disabled={status === "starting"}>{status === "starting" ? "Starting camera…" : "Open camera"}</button>
      )}
    </section>
  );
}
