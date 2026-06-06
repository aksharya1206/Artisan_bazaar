import { motion } from "framer-motion";

export default function ChatPreview({ name, message }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40"
    >
      <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Recent Message</p>
      <div className="mt-5 space-y-4">
        <div className="rounded-[1.75rem] bg-emerald-50 p-4">
          <p className="text-sm font-semibold text-slate-950">{name}</p>
          <p className="mt-2 text-sm leading-7 text-slate-600">{message}</p>
        </div>
      </div>
      <button className="mt-6 w-full rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">
        Open Chat
      </button>
    </motion.div>
  );
}
