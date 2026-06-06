import { motion } from "framer-motion";

export default function AchievementCard({ title, detail }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-5 shadow-sm shadow-slate-200/40"
    >
      <p className="text-sm font-semibold text-slate-950">{title}</p>
      <p className="mt-2 text-sm leading-6 text-slate-600">{detail}</p>
    </motion.div>
  );
}
