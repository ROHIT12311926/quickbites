import { Link } from "react-router-dom";

const STATS = [
  { value: "120+", label: "Restaurants" },
  { value: "850+", label: "Dishes" },
  { value: "30 min", label: "Avg delivery" },
  { value: "4.4★", label: "Avg rating" },
];

const StatsBand = () => (
  <section className="border-y border-neutral-200 bg-white py-12">
    <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-4 sm:grid-cols-4">
      {STATS.map((s) => (
        <div key={s.label} className="text-center">
          <p className="font-display text-3xl font-semibold text-neutral-900">{s.value}</p>
          <p className="mt-1 text-xs uppercase tracking-wide text-neutral-500">{s.label}</p>
        </div>
      ))}
    </div>
  </section>
);

export const CtaBand = () => (
  <section className="relative isolate overflow-hidden bg-neutral-900 py-16 text-center">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(239,79,55,0.25),transparent_60%)]" />
    <div className="relative z-10 mx-auto max-w-xl px-4">
      <h2 className="font-display text-3xl font-medium text-white">Hungry already?</h2>
      <p className="mt-3 text-sm text-white/70">
        Order in seconds, track it live, and let the AI handle the guesswork.
      </p>
      <Link
        to="/restaurants"
        className="mt-6 inline-block rounded-full bg-brand-500 px-8 py-3 font-semibold text-white transition hover:bg-brand-600"
      >
        Order Now
      </Link>
    </div>
  </section>
);

export default StatsBand;
