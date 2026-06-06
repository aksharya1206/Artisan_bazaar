import { motion } from "framer-motion";

export default function RequestCard({ name, role, message, count }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/50"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-3xl bg-emerald-50 text-emerald-700 shadow-sm">
              {name.slice(0, 1)}
            </span>
            <div>
              <p className="text-lg font-semibold text-slate-950">{name}</p>
              <p className="text-sm text-slate-500">{role}</p>
            </div>
          </div>
          <p className="mt-5 text-sm leading-7 text-slate-600">{message}</p>
        </div>
        <div className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
          {count} Request{count > 1 ? "s" : ""}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button className="rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">
          Accept
        </button>
        <button className="rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
          Reject
        </button>
      </div>
    </motion.div>
  );
}
