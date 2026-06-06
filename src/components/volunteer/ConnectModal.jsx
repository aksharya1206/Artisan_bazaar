import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function ConnectModal({ open, artisan, onClose, onSend }) {
  const [skill, setSkill] = useState("");
  const [message, setMessage] = useState("");
  const [contribution, setContribution] = useState("");

  useEffect(() => {
    if (open) {
      setSkill(artisan ? artisan.craft : "");
      setMessage(artisan ? `Hi ${artisan.name}, I would love to support your craft by contributing my expertise.` : "");
      setContribution("10 hours/week");
    }
  }, [open, artisan]);

  if (!open || !artisan) return null;

  const handleSend = () => {
    onSend({ volunteerName: "Priya Sharma", skill, message, contribution, artisan });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 px-4 py-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="w-full max-w-2xl rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-2xl shadow-slate-900/20"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Send Request</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-950">Connect with {artisan.name}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-slate-100 px-3 py-2 text-slate-700 transition hover:bg-slate-200"
          >
            Close
          </button>
        </div>

        <div className="mt-6 grid gap-5">
          <div className="grid gap-2">
            <label className="text-sm font-semibold text-slate-900">Volunteer Name</label>
            <input value="Priya Sharma" readOnly className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none" />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-semibold text-slate-900">Skill Offered</label>
            <input
              value={skill}
              onChange={(event) => setSkill(event.target.value)}
              className="rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-emerald-300"
            />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-semibold text-slate-900">Message</label>
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              rows={4}
              className="rounded-[1.5rem] border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-emerald-300"
            />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-semibold text-slate-900">Expected Contribution</label>
            <input
              value={contribution}
              onChange={(event) => setContribution(event.target.value)}
              className="rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-emerald-300"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSend}
            className="rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
          >
            Send Request
          </button>
        </div>
      </motion.div>
    </div>
  );
}
