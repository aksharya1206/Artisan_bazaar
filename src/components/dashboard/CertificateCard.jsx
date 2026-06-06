import { motion } from "framer-motion";

export default function CertificateCard({ label, value, tone }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/50 transition"
    >
      <p className="text-sm font-semibold text-slate-900">{label}</p>
      <p className={`mt-3 text-3xl font-semibold ${tone === "positive" ? "text-emerald-700" : tone === "warning" ? "text-amber-600" : "text-slate-950"}`}>{value}</p>
    </motion.div>
  );
}
