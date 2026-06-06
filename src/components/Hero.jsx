import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import hero from "../assets/hero.png";

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-slate-950">
      <div className="absolute inset-0">
        <img src={hero} alt="Artisan marketplace" className="h-full w-full object-cover object-center opacity-80" />
        <div className="absolute inset-0 bg-slate-950/60" />
      </div>

      <div className="pointer-events-none absolute left-[-12%] top-12 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute right-[-6%] top-24 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl animate-blob animation-delay-2000" />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 py-24 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.35em] text-emerald-200 shadow-lg shadow-emerald-700/10 backdrop-blur-xl">
            <Sparkles size={18} className="text-emerald-300" />
            AI-powered artisan ecosystem
          </span>
          <h1 className="mt-8 text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Empowering Local Artisans Digitally
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-emerald-100/90 sm:text-lg">
            Preserving Craft. Empowering Artisans. Connecting Communities.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-emerald-100/80 sm:text-lg">
            An AI-powered ecosystem connecting artisans, volunteers, and customers through technology, collaboration, and commerce.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#cta" className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-8 py-4 text-base font-semibold text-white shadow-[0_25px_50px_rgba(16,185,129,0.18)] transition transform hover:-translate-y-1 hover:scale-105 hover:bg-emerald-400">
              Join the Community
              <ArrowRight size={18} className="ml-2" />
            </a>
            <a href="#marketplace" className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-8 py-4 text-base font-semibold text-white transition transform hover:-translate-y-1 hover:scale-105 hover:bg-white/15">
              Explore Marketplace
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
