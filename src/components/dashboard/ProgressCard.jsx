import { motion } from "framer-motion";

export default function ProgressCard({ title, progress, description }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/50 transition"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-900">{title}</p>
          <p className="mt-2 text-sm text-slate-600">{description}</p>
        </div>
        <p className="text-lg font-semibold text-emerald-700">{progress}%</p>
      </div>
      <div className="mt-5 rounded-full bg-slate-100 p-1">
        <div className="h-3 rounded-full bg-emerald-700 transition-all" style={{ width: `${progress}%` }} />
      </div>
    </motion.div>
  );
}
