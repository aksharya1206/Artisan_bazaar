import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function StepPageTemplate({ title, subtitle, description, children }) {
  return (
    <main className="bg-[#f7f3ed] text-slate-900">
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-800 via-emerald-700 to-slate-900 px-6 py-24 text-white">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.35),_transparent_35%)]" />
        <div className="relative mx-auto max-w-5xl text-center">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-sm uppercase tracking-[0.35em] text-emerald-200/90">
            Artisan Bazaar
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.08 }} className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
            {title}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.16 }} className="mx-auto mt-6 max-w-3xl text-base leading-8 text-emerald-100/85 sm:text-lg">
            {subtitle}
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.24 }} className="mx-auto mt-6 max-w-3xl text-base leading-8 text-emerald-100/80">
            {description}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.32 }} className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/" className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-base font-semibold text-slate-950 shadow-xl transition hover:-translate-y-1 hover:bg-slate-100">
              Back to Home
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-700">Placeholder features</p>
          <h2 className="mt-4 text-3xl font-bold text-slate-900">What’s coming next</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {children}
        </div>
      </section>
    </main>
  );
}
