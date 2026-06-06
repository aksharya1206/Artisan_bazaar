import { motion } from "framer-motion";
import Sidebar from "./Sidebar.jsx";

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(6,95,70,0.16),_transparent_30%),linear-gradient(to_bottom,_#f7f3ed,_#edf9f1)] text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-[1700px] gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <aside className="hidden min-h-screen w-80 shrink-0 overflow-hidden rounded-[2rem] border border-emerald-100/80 bg-white/95 shadow-2xl shadow-emerald-200/10 md:block">
          <Sidebar />
        </aside>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex-1"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
