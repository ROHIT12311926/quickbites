import { Link } from "react-router-dom";
import { Smile, BookOpen, Dumbbell, Moon } from "lucide-react";

const MOODS = [
  { key: "happy", label: "Happy", desc: "Comfort food & treats", icon: Smile, classes: "bg-amber-50 text-amber-600" },
  { key: "study", label: "Study", desc: "Light & focus-friendly", icon: BookOpen, classes: "bg-sky-50 text-sky-600" },
  { key: "gym", label: "Gym", desc: "High protein, low fat", icon: Dumbbell, classes: "bg-emerald-50 text-emerald-600" },
  { key: "late_night", label: "Late Night", desc: "Cravings, sorted", icon: Moon, classes: "bg-violet-50 text-violet-600" },
];

const MoodShortcuts = () => (
  <section className="bg-neutral-50 py-16">
    <div className="mx-auto max-w-6xl px-4">
      <div className="mb-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-500">Mood Mode</p>
        <h2 className="font-display mt-1 text-3xl font-medium text-neutral-900">What's the vibe today?</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-neutral-500">
          Tell us how you feel, we'll curate the menu around it.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {MOODS.map(({ key, label, desc, icon: Icon, classes }) => (
          <Link
            key={key}
            to="/mood"
            className="group flex flex-col items-center gap-3 rounded-2xl bg-white p-6 text-center shadow-card transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className={`rounded-full p-4 transition group-hover:scale-110 ${classes}`}>
              <Icon size={26} />
            </div>
            <div>
              <p className="font-semibold text-neutral-800">{label}</p>
              <p className="mt-0.5 text-xs text-neutral-500">{desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default MoodShortcuts;
