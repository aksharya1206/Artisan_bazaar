import { motion } from "framer-motion";
import { Check, CheckCircle2 } from "lucide-react";

export default function MessageBubble({ message, isMine }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`max-w-[88%] ${isMine ? "ml-auto rounded-[2rem] bg-emerald-50 text-slate-900" : "rounded-[2rem] bg-slate-100 text-slate-900"}`}
    >
      <div className="p-4">
        <p className="text-sm leading-7">{message.text}</p>
        {message.attachment ? (
          <div className="mt-3 rounded-[1.5rem] border border-slate-200 bg-white p-3 text-sm text-slate-700">
            Attached: {message.attachment}
          </div>
        ) : null}
        <div className="mt-3 flex items-center justify-between gap-3 text-xs text-slate-500">
          <span>{message.time}</span>
          {isMine ? (
            <span className="inline-flex items-center gap-1">
              {message.read ? <CheckCircle2 size={14} /> : <Check size={14} />}
              {message.read ? "Read" : "Sent"}
            </span>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}
