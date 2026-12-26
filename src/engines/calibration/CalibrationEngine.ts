import type { CapturedImage } from "@/types/measurement";
import { checkQuad, type Point } from "./geometry";
import { detectMarkers } from "./ReferenceDetector";
import { correctPerspective } from "./PerspectiveCorrector";

export interface Calibration { url: string; width: number; height: number; pxPerMm: number; corners: Point[] }

/* eslint-disable @typescript-eslint/no-explicit-any */
let loading: Promise<{ cv: any }> | null = null;

// The module is wrapped in an object because OpenCV's own "then" would confuse promises.
function loadOpenCv() {
  loading ??= new Promise<{ cv: any }>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/opencv.js`;
    const fail = () => { loading = null; script.remove(); reject(new Error("OpenCV could not load. Check your connection and try again.")); };
    script.onerror = fail;
    script.onload = () => {
      const module = (window as any).cv;
      const ready = (cv: any) => { delete cv.then; resolve({ cv }); };
      if (module?.Mat) ready(module);
      else if (module instanceof Promise) module.then(ready, fail);
      else if (module) module.onRuntimeInitialized = () => ready(module);
      else fail();
    };
    document.head.append(script);
  });
  return loading;
}

export async function calibrate(image: CapturedImage): Promise<Calibration> {
  const { cv } = await loadOpenCv();
  const bitmap = await createImageBitmap(image.blob);
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const context = canvas.getContext("2d")!;
  context.drawImage(bitmap, 0, 0);
  bitmap.close();
  const rgba = cv.matFromImageData(context.getImageData(0, 0, canvas.width, canvas.height));
  try {
    const markers = detectMarkers(cv, rgba);
    if (markers.length !== 1)
      throw new Error(markers.length ? "More than one marker found. Use only one." : "No marker found. Show the whole marker in even light.");
    const problem = checkQuad(markers[0], image.width, image.height);
    if (problem) throw new Error(problem);
    const { canvas: flat, pxPerMm } = correctPerspective(cv, rgba, markers[0]);
    const blob = await new Promise<Blob | null>((done) => flat.toBlob(done, "image/jpeg", 0.92));
    if (!blob) throw new Error("Could not create the corrected image.");
    return { url: URL.createObjectURL(blob), width: flat.width, height: flat.height, pxPerMm, corners: markers[0] };
  } finally {
    rgba.delete();
    canvas.width = canvas.height = 0;
  }
}
