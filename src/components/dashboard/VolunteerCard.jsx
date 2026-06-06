import { motion } from "framer-motion";

export default function VolunteerCard({ name, role, skills, experience, avatar, onConnect }) {
  return (
    <motion.div whileHover={{ y: -4 }} className="rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/50 transition">
      <div className="flex items-center gap-4">
        <div className="h-14 w-14 overflow-hidden rounded-3xl bg-emerald-100">
          <img src={avatar} alt={name} className="h-full w-full object-cover" />
        </div>
        <div>
          <p className="text-lg font-semibold text-slate-950">{name}</p>
          <p className="text-sm text-slate-500">{role}</p>
        </div>
      </div>
      <div className="mt-5 space-y-2 text-sm text-slate-600">
        <p><span className="font-semibold text-slate-900">Skills:</span> {skills}</p>
        <p><span className="font-semibold text-slate-900">Experience:</span> {experience}</p>
      </div>
      <button onClick={onConnect} className="mt-6 w-full rounded-3xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">
        Connect
      </button>
    </motion.div>
  );
}
