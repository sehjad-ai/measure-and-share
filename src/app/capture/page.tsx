"use client";
import { useRouter } from "next/navigation";
import { Screen } from "@/components/Navigation/Screen";
import { CameraCapture } from "@/components/Camera/CameraCapture";
import { ImageUploader } from "@/components/ImageUploader/ImageUploader";
import { useMeasurement } from "@/hooks/useMeasurement";
import type { CapturedImage } from "@/types/measurement";

export default function Capture() {
  const router = useRouter();
  const { setImage } = useMeasurement();
  const accept = (image: CapturedImage) => {
    setImage(image);
    router.push("/calibration");
  };

  return (
    <Screen step="/capture" title="Photograph one foot">
      <ol className="list-decimal space-y-1 pl-5">
        <li>Stand with the foot bare or in a thin sock on a flat, plain floor that contrasts with it.</li>
        <li>Put the printed reference marker flat on the same floor beside the foot, not touching it. <a className="underline" target="_blank" href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/marker.svg`}>Open the marker to print</a>.</li>
        <li>Hold the camera directly above, level with the floor.</li>
        <li>Keep the whole foot and all four marker corners in view, in even light.</li>
      </ol>
      <CameraCapture onCapture={accept} />
      <ImageUploader onSelect={accept} />
    </Screen>
  );
}
