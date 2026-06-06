import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section id="cta" className="relative overflow-hidden px-6 py-24 text-white">
      <motion.div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-800 via-emerald-600 to-emerald-700" animate={{ opacity: [0.95, 1, 0.95] }} transition={{ duration: 6, repeat: Infinity }} />
      <div className="absolute inset-0 -z-9 bg-gradient-to-t from-black/10 to-transparent" />
      <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="absolute right-8 bottom-6 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl" />
      <div className="relative mx-auto max-w-5xl text-center">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-sm uppercase tracking-[0.4em] text-emerald-200/90">
          Ready to grow your craft?
        </motion.p>
        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.08 }} className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
          Ready to Grow Your Craft Digitally?
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.16 }} className="mx-auto mt-6 max-w-2xl text-base leading-8 text-emerald-100/85">
          Join a community where tradition meets technology and local craftsmanship reaches global audiences.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.24 }} className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link to="/#marketplace" className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-base font-semibold text-slate-950 shadow-[0_20px_40px_rgba(6,95,70,0.18)] transition transform hover:-translate-y-1 hover:scale-105">
            Join Now
          </Link>
          <Link to="/#hero" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-8 py-4 text-base font-semibold text-white transition transform hover:-translate-y-1 hover:scale-105">
            Explore Marketplace
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
