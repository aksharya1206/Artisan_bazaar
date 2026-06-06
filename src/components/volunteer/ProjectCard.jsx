import { motion } from "framer-motion";

export default function ProjectCard({ title, skills, duration, location }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/50"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Project</p>
          <h3 className="mt-3 text-xl font-semibold text-slate-950">{title}</h3>
        </div>
        <span className="rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700">
          {location}
        </span>
      </div>
      <div className="mt-5 space-y-3">
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span key={skill} className="rounded-full bg-slate-100 px-3 py-2 text-sm text-slate-700">
              {skill}
            </span>
          ))}
        </div>
        <p className="text-sm text-slate-500">Duration: {duration}</p>
      </div>
      <button className="mt-6 w-full rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">
        Apply
      </button>
    </motion.div>
  );
}
