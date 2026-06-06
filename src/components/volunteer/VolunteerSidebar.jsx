import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Home, Users, BookOpen, MessageSquare, Globe, Moon } from "lucide-react";
import { motion } from "framer-motion";

const menuItems = [
  { label: "Dashboard", icon: Home, to: "/artisan-dashboard" },
  { label: "Volunteer Hub", icon: Users, to: "/artisan-dashboard/volunteer-hub" },
  { label: "Training", icon: BookOpen, to: "/artisan-dashboard/training" },
  { label: "Chat", icon: MessageSquare, to: "/artisan-dashboard/chat" },
];

export default function VolunteerSidebar() {
  const [language, setLanguage] = useState("English");
  const [theme, setTheme] = useState("Light");

  return (
    <motion.nav
      initial={{ opacity: 0, x: -18 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45 }}
      className="flex h-full flex-col justify-between rounded-[2rem] border border-emerald-100/80 bg-white/95 p-6 shadow-2xl shadow-emerald-200/10"
    >
      <div className="space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-3 rounded-3xl bg-emerald-700 px-4 py-3 text-white shadow-lg shadow-emerald-700/20">
            <span className="grid h-11 w-11 place-items-center rounded-3xl bg-emerald-800 text-white">
              <Home size={20} />
            </span>
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-emerald-100">Artisan Bazaar</p>
              <p className="text-sm font-semibold">Volunteer Dashboard</p>
            </div>
          </div>
          <p className="text-sm leading-6 text-slate-600">
            Discover meaningful projects, connect with artisans, and grow your impact in the Artisan Bazaar community.
          </p>
        </div>

        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  `flex w-full items-center gap-3 rounded-3xl px-4 py-4 text-left text-sm font-medium transition ${
                    isActive ? "bg-emerald-700 text-white shadow-lg shadow-emerald-700/10" : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className={`grid h-11 w-11 place-items-center rounded-2xl ${isActive ? "bg-white text-emerald-700" : "bg-emerald-100 text-emerald-700"}`}>
                      <Icon size={18} />
                    </span>
                    {item.label}
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </div>

      <div className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-5">
        <div className="flex items-center gap-4">
          <img
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=200&auto=format&fit=crop"
            alt="Priya Sharma"
            className="h-16 w-16 rounded-3xl object-cover"
          />
          <div>
            <p className="text-sm font-semibold text-slate-950">Priya Sharma</p>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Volunteer</p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          <label className="block text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Language</label>
          <select
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm transition focus:border-emerald-300 focus:outline-none"
          >
            <option>English</option>
            <option>Hindi</option>
            <option>Tamil</option>
            <option>Bengali</option>
          </select>

          <div className="flex items-center justify-between rounded-3xl bg-white p-4 shadow-sm shadow-slate-200/50">
            <div className="flex items-center gap-3">
              <Moon size={18} className="text-emerald-700" />
              <div>
                <p className="text-sm font-semibold text-slate-900">Theme</p>
                <p className="text-xs text-slate-500">{theme}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setTheme((current) => (current === "Light" ? "Dark" : "Light"))}
              className="rounded-full bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-600"
            >
              Toggle
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
