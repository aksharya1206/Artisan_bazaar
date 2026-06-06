import { motion } from "framer-motion";

export default function ContributionCard({ label, value }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40"
    >
      <p className="text-xs uppercase tracking-[0.35em] text-emerald-700/80">{label}</p>
      <p className="mt-4 text-3xl font-semibold text-slate-950">{value}</p>
    </motion.div>
  );
}
