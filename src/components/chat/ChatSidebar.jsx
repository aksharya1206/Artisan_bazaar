import { Search, Circle } from "lucide-react";
import { motion } from "framer-motion";

export default function ChatSidebar({ conversations, activeConversationId, onSelect, searchQuery, onSearch, className = "" }) {
  return (
    <motion.aside
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
      className={`flex h-full flex-col rounded-[2rem] border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40 ${className}`}
    >
      <div className="mb-6 flex items-center justify-between rounded-[1.75rem] bg-emerald-50 px-5 py-4 shadow-sm shadow-emerald-100/50">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-emerald-700/90">Conversations</p>
          <h2 className="mt-2 text-lg font-semibold text-slate-950">Threads</h2>
        </div>
      </div>

      <div className="mb-5 rounded-[1.75rem] border border-slate-200 bg-slate-50 px-4 py-3">
        <div className="relative text-slate-400">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            value={searchQuery}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Search conversations"
            className="w-full rounded-full border-none bg-transparent pl-11 text-sm text-slate-700 outline-none"
          />
        </div>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto pr-1">
        {conversations.map((section) => (
          <div key={section.title} className="space-y-3">
            <p className="text-xs uppercase tracking-[0.32em] text-slate-500">{section.title}</p>
            <div className="space-y-3">
              {section.items.map((conversation) => (
                <button
                  key={conversation.id}
                  type="button"
                  onClick={() => onSelect(conversation.id)}
                  className={`w-full rounded-[1.75rem] border px-4 py-4 text-left transition ${
                    activeConversationId === conversation.id
                      ? "border-emerald-700 bg-emerald-50 shadow-sm shadow-emerald-200/40"
                      : "border-slate-200 bg-slate-50 hover:border-emerald-300"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-950">{conversation.title}</p>
                      <p className="mt-1 text-sm text-slate-600">{conversation.subtitle}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2 text-right">
                      <span className="text-xs text-slate-500">{conversation.time}</span>
                      {conversation.unread ? (
                        <span className="rounded-full bg-emerald-700 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-white">
                          {conversation.unread}
                        </span>
                      ) : null}
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <Circle size={10} className={conversation.online ? "text-emerald-500" : "text-slate-300"} />
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-500">{conversation.status}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.aside>
  );
}
