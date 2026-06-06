import { motion } from "framer-motion";

export default function DashboardCard({ title, description, action }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/50 transition"
    >
      <div>
        <p className="text-sm font-semibold text-slate-900">{title}</p>
        <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
      </div>
      {action ? (
        <button className="mt-6 inline-flex items-center rounded-full bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">
          {action}
        </button>
      ) : null}
    </motion.div>
  );
}
