"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { stopStream } from "@/utils/cleanup";

const MESSAGES: Record<string, string> = {
  NotAllowedError: "Camera access is blocked. Allow it in your browser settings, or choose a photo instead.",
  NotFoundError: "No camera was found. Choose a photo instead.",
  NotReadableError: "The camera is in use by another app. Close that app and try again.",
};

export function useCamera() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const stream = useRef<MediaStream | null>(null);
  const request = useRef(0);
  const [status, setStatus] = useState<"idle" | "starting" | "live">("idle");
  const [error, setError] = useState<string | null>(null);

  const stop = useCallback(() => {
    request.current += 1; // cancels a permission request still pending
    stopStream(stream.current);
    stream.current = null;
    setStatus("idle");
  }, []);

  const start = useCallback(async () => {
    stop();
    const id = request.current;
    setError(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setError("The camera needs HTTPS (or localhost) and a supported browser. You can choose a photo instead.");
      return;
    }
    setStatus("starting");
    try {
      const media = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1440 } },
      });
      if (id !== request.current || !videoRef.current) return stopStream(media);
      stream.current = media;
      videoRef.current.srcObject = media;
      await videoRef.current.play();
      if (id === request.current) setStatus("live");
    } catch (cause) {
      if (id !== request.current) return;
      stop();
      setError(MESSAGES[(cause as Error).name] ?? "The camera could not start. Try again or choose a photo.");
    }
  }, [stop]);

  useEffect(() => stop, [stop]);

  return { videoRef, status, error, start, stop };
}
