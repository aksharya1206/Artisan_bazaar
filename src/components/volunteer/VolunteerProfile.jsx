import { motion } from "framer-motion";

export default function VolunteerProfile({ completion }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Profile Completion</p>
          <h3 className="mt-3 text-2xl font-semibold text-slate-950">{completion}%</h3>
        </div>
        <span className="rounded-full bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
          Volunteer
        </span>
      </div>
      <div className="mt-6 h-4 rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-lime-500" style={{ width: `${completion}%` }} />
      </div>
      <button className="mt-6 w-full rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">
        Edit Profile
      </button>
    </motion.div>
  );
}
