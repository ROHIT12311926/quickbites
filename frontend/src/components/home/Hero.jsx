import { Link } from "react-router-dom";
import { Search, Mic } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Hero = () => {
  const [query, setQuery] = useState("");
  const [listening, setListening] = useState(false);
  const navigate = useNavigate();

  const startVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast.error("Voice search not supported in this browser");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
    };
    recognition.onerror = () => setListening(false);
    recognition.start();
  };

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/restaurants${query ? `?search=${encodeURIComponent(query)}` : ""}`);
  };

  return (
    <section className="relative isolate flex min-h-[88vh] items-center justify-center overflow-hidden bg-neutral-900">
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1920&auto=format&fit=crop"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source
          src="https://cdn.coverr.co/videos/coverr-pouring-sauce-on-a-pizza-9483/1080p.mp4"
          type="video/mp4"
        />
      </video>

      {/* scrim for legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/55 to-neutral-950/30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.5)_100%)]" />

      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
        <p className="animate-fade-up mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm">
          Smarter food, faster
        </p>
        <h1
          className="animate-fade-up font-display text-5xl font-medium leading-[1.05] text-white sm:text-6xl md:text-7xl"
          style={{ animationDelay: "0.1s" }}
        >
          Food, delivered
          <br />
          <span className="italic text-brand-400">with intelligence.</span>
        </h1>
        <p
          className="animate-fade-up mx-auto mt-6 max-w-xl text-base text-white/80 sm:text-lg"
          style={{ animationDelay: "0.2s" }}
        >
          AI picks that read the weather, moods that pick your meal, and friends who
          fill one cart together — all before the rider even leaves.
        </p>

        <form
          onSubmit={handleSearch}
          className="animate-fade-up mx-auto mt-8 flex max-w-lg items-center gap-2 rounded-full bg-white p-1.5 pl-5 shadow-2xl"
          style={{ animationDelay: "0.3s" }}
        >
          <Search size={18} className="shrink-0 text-neutral-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Restaurant, cuisine, or dish..."
            className="flex-1 bg-transparent py-2 text-sm text-neutral-800 outline-none placeholder:text-neutral-400"
          />
          <button
            type="button"
            onClick={startVoiceSearch}
            className={`shrink-0 rounded-full p-2 transition ${listening ? "animate-pulse text-brand-500" : "text-neutral-400 hover:text-brand-500"}`}
            title="Voice search"
          >
            <Mic size={18} />
          </button>
          <button
            type="submit"
            className="shrink-0 rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
          >
            Search
          </button>
        </form>

        <div
          className="animate-fade-up mt-6 flex flex-wrap items-center justify-center gap-3 text-sm"
          style={{ animationDelay: "0.4s" }}
        >
          <span className="text-white/60">Try:</span>
          {["Mood Mode", "AI Picks", "Group Order"].map((label, i) => (
            <Link
              key={label}
              to={["/mood", "/recommend", "/group-order"][i]}
              className="rounded-full border border-white/25 px-3 py-1 text-white/90 transition hover:border-white/60 hover:bg-white/10"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>

      <Link
        to="/restaurants"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-xs font-medium uppercase tracking-widest text-white/60 transition hover:text-white"
      >
        Scroll to explore ↓
      </Link>
    </section>
  );
};

export default Hero;
