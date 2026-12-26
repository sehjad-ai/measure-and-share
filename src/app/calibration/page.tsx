import Link from "next/link";
import { Screen } from "@/components/Navigation/Screen";
import { PhotoPreview } from "@/components/Navigation/PhotoPreview";

export default function Calibration() {
  return (
    <Screen step="/calibration" title="Check calibration">
      <p className="rounded-lg border-l-4 border-tape bg-white p-3">Not built yet. Marker detection and perspective correction come in Stage 2, so this photo has no physical scale.</p>
      <PhotoPreview />
      <Link href="/measurement" className="btn-secondary">Preview the next screen</Link>
    </Screen>
  );
}
