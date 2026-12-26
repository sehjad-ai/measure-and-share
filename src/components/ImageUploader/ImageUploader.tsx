"use client";
import { useState } from "react";
import { toCapturedImage } from "@/utils/image";
import type { CapturedImage } from "@/types/measurement";

export function ImageUploader({ onSelect }: { onSelect: (image: CapturedImage) => void }) {
  const [state, setState] = useState<"idle" | "busy" | "error">("idle");

  async function choose(input: HTMLInputElement) {
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    setState("busy");
    try {
      onSelect(await toCapturedImage(file));
      setState("idle");
    } catch {
      setState("error");
    }
  }

  return (
    <div className="space-y-2">
      <label className="btn-secondary focus-within:outline-3">
        {state === "busy" ? "Opening photo…" : "Choose from gallery"}
        <input type="file" accept="image/*" className="sr-only" disabled={state === "busy"} onChange={(e) => choose(e.target)} />
      </label>
      {state === "error" && <p role="alert" className="text-red-800">That file could not be opened. Use a JPEG or PNG photo.</p>}
    </div>
  );
}
