import { motion } from "framer-motion";

export default function SkillTag({ label }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25 }}
      className="rounded-full border border-slate-200/80 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-800 shadow-sm"
    >
      {label}
    </motion.span>
  );
}
