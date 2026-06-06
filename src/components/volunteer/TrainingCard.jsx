import { motion } from "framer-motion";

export default function TrainingCard({ title }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40"
    >
      <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Recommended</p>
      <h3 className="mt-4 text-lg font-semibold text-slate-950">{title}</h3>
      <p className="mt-3 text-sm text-slate-600">A short course to sharpen your volunteer strengths and collaborate with artisans.</p>
      <button className="mt-6 rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">
        Start Learning
      </button>
    </motion.div>
  );
}
