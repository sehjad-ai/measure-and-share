"use client";
import { useRouter } from "next/navigation";
import { Screen } from "@/components/Navigation/Screen";
import { useMeasurement } from "@/hooks/useMeasurement";

export default function Share() {
  const router = useRouter();
  const { clear } = useMeasurement();
  return (
    <Screen step="/share" title="Share">
      <p>There is no measurement to share yet. Sharing is built in Stage 5.</p>
      <button className="btn-primary" disabled>Share on WhatsApp</button>
      <button className="btn-secondary" disabled>Copy summary</button>
      <button className="btn-secondary" onClick={() => { clear(); router.push("/"); }}>Clear photo and start again</button>
    </Screen>
  );
}
