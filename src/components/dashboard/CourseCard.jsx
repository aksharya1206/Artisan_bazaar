import { motion } from "framer-motion";

export default function CourseCard({ title, description, progress, status }) {
  return (
    <motion.div whileHover={{ y: -4 }} className="rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/50 transition">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-lg font-semibold text-slate-950">{title}</p>
          <p className="mt-2 text-sm text-slate-600">{description}</p>
        </div>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
          {status}
        </span>
      </div>
      <div className="mt-6 rounded-full bg-slate-100 p-1">
        <div className="h-3 rounded-full bg-emerald-700 transition-all" style={{ width: `${progress}%` }} />
      </div>
      <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
        <p>{progress}% complete</p>
        <button className="rounded-full bg-slate-100 px-4 py-2 text-slate-700 transition hover:bg-slate-200">
          {status === "Completed" ? "View" : "Continue"}
        </button>
      </div>
    </motion.div>
  );
}
