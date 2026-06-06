import { motion } from "framer-motion";

export default function ArtisanCard({ artisan, onConnect }) {
  return (
    <motion.article
      whileHover={{ y: -6, boxShadow: "0 20px 60px rgba(15, 23, 42, 0.12)" }}
      className="group rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40 transition"
    >
      <div className="flex items-center gap-4">
        <img
          src={artisan.avatar}
          alt={artisan.name}
          className="h-16 w-16 rounded-full object-cover ring-2 ring-emerald-100"
        />
        <div>
          <h3 className="text-xl font-semibold text-slate-950">{artisan.name}</h3>
          <p className="text-sm text-slate-500">{artisan.location}</p>
        </div>
      </div>

      <div className="mt-5 space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-700">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">{artisan.craft}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1">{artisan.years} Years</span>
        </div>
        <p className="text-sm leading-7 text-slate-600">{artisan.bio}</p>
        <div className="flex flex-wrap gap-2">
          {artisan.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-slate-100 px-3 py-2 text-sm text-slate-700">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onConnect(artisan)}
        className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
      >
        Connect
      </button>
    </motion.article>
  );
}
