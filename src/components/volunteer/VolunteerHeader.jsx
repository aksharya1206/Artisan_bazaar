import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function VolunteerHeader() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      className="overflow-hidden rounded-[2rem] border border-emerald-100/80 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.14),_transparent_32%),linear-gradient(to_bottom,_#ffffff,_#f3fbf5)] p-6 shadow-sm shadow-slate-200/40 sm:p-8"
    >
      <div className="relative overflow-hidden rounded-[1.75rem] bg-emerald-700/95 p-8 text-white shadow-2xl shadow-emerald-700/20 sm:p-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.18),_transparent_24%)]" />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-200/95">Co-Create. Empower. Preserve.</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              Welcome, Priya! Your skills are the catalyst for change.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-emerald-100/90 sm:text-base">
              Let's build something beautiful together by connecting makers, volunteers, and meaningful projects across Artisan Bazaar.
            </p>
          </div>
          <div className="flex h-40 w-full max-w-[280px] items-end justify-end rounded-[1.5rem] bg-[url('https://images.unsplash.com/photo-1542831371-d531d36971e6?q=80&w=800&auto=format&fit=crop')] bg-cover bg-center text-white shadow-2xl shadow-slate-900/15">
            <div className="flex h-full w-full flex-col justify-end rounded-[1.5rem] bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent p-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs uppercase tracking-[0.3em] text-emerald-100 shadow-sm">
                <Sparkles size={14} /> Artisan Craft
              </span>
              <p className="mt-auto text-sm leading-6 text-emerald-100/90">
                Creative impact meets authentic craft in every meaningful volunteer story.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
