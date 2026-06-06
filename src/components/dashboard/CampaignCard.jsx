import { motion } from "framer-motion";

export default function CampaignCard({ title, raised, target }) {
  const progress = Math.round((raised / target) * 100);
  return (
    <motion.div whileHover={{ y: -4 }} className="rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/50 transition">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-900">{title}</p>
          <p className="mt-2 text-sm text-slate-500">Raised ₹{raised.toLocaleString()} of ₹{target.toLocaleString()}</p>
        </div>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">{progress}%</span>
      </div>
      <div className="mt-5 rounded-full bg-slate-100 p-1">
        <div className="h-3 rounded-full bg-emerald-700 transition-all" style={{ width: `${progress}%` }} />
      </div>
    </motion.div>
  );
}
