import { motion } from "framer-motion";

export default function StatCard({ icon, label, value, accent }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/60"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-slate-500">{label}</p>
          <p className="mt-4 text-3xl font-semibold text-slate-950">{value}</p>
        </div>
        {icon ? <div className={`grid h-14 w-14 place-items-center rounded-3xl ${accent || "bg-emerald-100 text-emerald-700"}`}>{icon}</div> : null}
      </div>
    </motion.div>
  );
}
