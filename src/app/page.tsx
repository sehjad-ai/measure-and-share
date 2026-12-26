import Link from "next/link";

const SOON = ["Hand", "Ring", "Small object", "Package", "Furniture"];

export default function Home() {
  return (
    <main className="space-y-6">
      <header>
        <div className="ruler mb-4 rounded-sm" aria-hidden="true" />
        <h1 className="text-4xl font-extrabold tracking-tight">Measure & Share</h1>
        <p className="mt-2 text-lg">Photograph a foot, check the measurement and send it to a friend.</p>
      </header>
      <section aria-labelledby="what">
        <h2 id="what" className="mb-2 font-bold">What are you measuring?</h2>
        <p className="rounded-lg border-2 border-ink bg-tape p-4 text-xl font-bold">Foot (selected)</p>
        <ul className="mt-2 grid grid-cols-2 gap-2">
          {SOON.map((name) => (
            <li key={name} className="rounded-lg border border-line p-3 text-slate-600">{name}<span className="block text-sm">Coming soon</span></li>
          ))}
        </ul>
      </section>
      <Link href="/capture" className="btn-primary">Start measuring</Link>
      <p className="text-sm">No account and no uploads. Your photo stays on this device.</p>
    </main>
  );
}
