import { Link } from "react-router-dom";
import { Sparkles, Users, Leaf, Mic, ArrowUpRight } from "lucide-react";

const FEATURES = [
  {
    icon: Sparkles,
    title: "AI Meal Recommender",
    desc: "Suggestions tuned to today's weather, your budget, and what you've ordered before.",
    to: "/recommend",
    accent: "from-orange-400 to-rose-500",
  },
  {
    icon: Users,
    title: "Smart Group Ordering",
    desc: "Share a code, let everyone add their own items to one cart, host pays at checkout.",
    to: "/group-order",
    accent: "from-violet-400 to-indigo-500",
  },
  {
    icon: Leaf,
    title: "Food Health Score",
    desc: "Every dish is scored on calories and macros so you know what you're really eating.",
    to: "/restaurants",
    accent: "from-emerald-400 to-teal-500",
  },
  {
    icon: Mic,
    title: "Voice Search",
    desc: "Just speak what you're craving — search by voice on any device with a mic.",
    to: "/restaurants",
    accent: "from-sky-400 to-blue-500",
  },
];

const FeatureGrid = () => (
  <section className="mx-auto max-w-6xl px-4 py-16">
    <div className="mb-10 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-500">Why QuickBites</p>
      <h2 className="font-display mt-1 text-3xl font-medium text-neutral-900">Not your average food app</h2>
    </div>

    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {FEATURES.map(({ icon: Icon, title, desc, to, accent }) => (
        <Link
          key={title}
          to={to}
          className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-lg"
        >
          <div className={`inline-flex rounded-xl bg-gradient-to-br ${accent} p-3 text-white`}>
            <Icon size={22} />
          </div>
          <h3 className="mt-4 font-semibold text-neutral-800">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-500">{desc}</p>
          <ArrowUpRight size={16} className="absolute right-5 top-5 text-neutral-300 transition group-hover:text-brand-500" />
        </Link>
      ))}
    </div>
  </section>
);

export default FeatureGrid;
