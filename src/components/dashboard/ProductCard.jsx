import { motion } from "framer-motion";

export default function ProductCard({ title, category, price, badge, image }) {
  const verifiedProducts = JSON.parse(localStorage.getItem("verified_products") || "[]");
  const isVerified = verifiedProducts.includes(title);

  return (
    <motion.div whileHover={{ y: -4 }} className="group rounded-[1.75rem] border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/50 transition">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">{category}</p>
          <h3 className="mt-3 text-xl font-semibold text-slate-950">{title}</h3>
        </div>
        <span className={`rounded-3xl px-3 py-2 text-xs font-semibold ${isVerified ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-700'}`}>
          {isVerified ? '✓ Verified Handmade' : (badge || 'New')}
        </span>
      </div>
      <div className="mt-6 h-48 overflow-hidden rounded-[1.5rem] bg-slate-100">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mt-5 flex items-center justify-between">
        <p className="text-xl font-semibold text-slate-950">₹{price}</p>
        <button className="rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-600">
          View
        </button>
      </div>
    </motion.div>
  );
}
