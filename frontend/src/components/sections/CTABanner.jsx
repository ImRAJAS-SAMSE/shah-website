import { Phone, ArrowRight } from "lucide-react";
import Reveal from "../common/Reveal";

export default function CTABanner() {
  const handleScroll = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-24">
      {/* Background accents */}
      <div className="absolute inset-0 hero-pattern" />
      <div className="absolute -right-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-gold-600/5 blur-3xl" />
      <div className="absolute -left-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-navy-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
        <Reveal>
          <h2 className="font-serif text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Received a Tax Notice or{" "}
            <span className="text-gradient-gold">Court Summon?</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Don't delay — every hour matters. Our senior legal team is available
            for immediate consultation on urgent tax and litigation matters.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              onClick={handleScroll}
              className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-600 to-gold-500 px-8 py-4 text-sm font-bold uppercase tracking-wide text-navy-950 shadow-xl shadow-gold-600/20 transition-all duration-300 hover:shadow-gold-500/40 hover:brightness-110"
            >
              Request Urgent Callback
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href="tel:+919762861008"
              className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10"
            >
              <Phone className="h-4 w-4 text-gold-500 transition-transform group-hover:rotate-12" />
              +91 97628 61008
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
