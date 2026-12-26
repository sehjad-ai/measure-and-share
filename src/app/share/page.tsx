"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Screen } from "@/components/Navigation/Screen";
import { useMeasurement } from "@/hooks/useMeasurement";
import { buildMessage, whatsAppUrl } from "@/engines/sharing/WhatsAppShare";

export default function Share() {
  const router = useRouter();
  const { result, clear } = useMeasurement();
  const [status, setStatus] = useState("");
  const message = result ? buildMessage(result) : null;

  async function copy() {
    try {
      await navigator.clipboard.writeText(message!);
      setStatus("Summary copied.");
    } catch {
      setStatus("Copying is blocked. Select the text and copy it.");
    }
  }

  return (
    <Screen step="/share" title="Share">
      {message ? (
        <>
          <pre className="whitespace-pre-wrap rounded-lg bg-white p-4 font-sans">{message}</pre>
          <a className="btn-primary" href={whatsAppUrl(message)} target="_blank" rel="noopener noreferrer">Share on WhatsApp</a>
          <button className="btn-secondary" onClick={() => {
            if (navigator.share) navigator.share({ text: message }).catch(() => {});
            else copy();
          }}>Share another way</button>
          <button className="btn-secondary" onClick={copy}>Copy summary</button>
          <p role="status">{status}</p>
        </>
      ) : <p>There is no measurement to share yet.</p>}
      <button className="btn-secondary" onClick={() => { clear(); router.push("/"); }}>Clear and start again</button>
    </Screen>
  );
}
