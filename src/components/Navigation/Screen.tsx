import Link from "next/link";
import type { ReactNode } from "react";

const STEPS = [["/capture", "Capture"], ["/calibration", "Calibrate"], ["/measurement", "Review"], ["/results", "Results"], ["/share", "Share"]];

export function Screen({ step, title, children }: { step: string; title: string; children: ReactNode }) {
  return (
    <>
      <nav aria-label="Steps" className="mb-6">
        <Link href="/" className="font-bold">Measure & Share</Link>
        <ol className="mt-3 grid grid-cols-5 gap-1 text-xs">
          {STEPS.map(([href, label]) => (
            <li key={href}>
              <Link href={href} aria-current={href === step ? "step" : undefined}
                className={`block border-t-4 py-2 ${href === step ? "border-tape font-bold" : "border-line"}`}>{label}</Link>
            </li>
          ))}
        </ol>
      </nav>
      <main className="space-y-4">
        <h1 className="text-2xl font-bold">{title}</h1>
        {children}
      </main>
    </>
  );
}
