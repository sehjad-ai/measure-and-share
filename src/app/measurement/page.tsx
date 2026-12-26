import Link from "next/link";
import { Screen } from "@/components/Navigation/Screen";
import { PhotoPreview } from "@/components/Navigation/PhotoPreview";

export default function Review() {
  return (
    <Screen step="/measurement" title="Review outline">
      <p className="rounded-lg border-l-4 border-tape bg-white p-3">Not built yet. No model is loaded and no foot boundary has been detected. Segmentation comes in Stage 3 and manual correction in Stage 4.</p>
      <PhotoPreview />
      <Link href="/results" className="btn-secondary">Preview the next screen</Link>
    </Screen>
  );
}
