import { NavLink } from "react-router-dom";
import {
  Home,
  Cpu,
  ImagePlus,
  Users,
  CreditCard,
  ShieldCheck,
  GraduationCap,
  MessageCircle,
  User,
  Settings,
} from "lucide-react";

const menuItems = [
  { label: "Dashboard", to: "/artisan-dashboard", icon: Home },
  { label: "AI Market Assistant", to: "/artisan-dashboard/ai-market", icon: Cpu },
  { label: "AI Photo Studio", to: "/artisan-dashboard/photo-studio", icon: ImagePlus },
  { label: "Volunteer Hub", to: "/artisan-dashboard/volunteer-hub", icon: Users },
  { label: "Finance Hub", to: "/artisan-dashboard/finance", icon: CreditCard },
  { label: "Digital Provenance", to: "/artisan-dashboard/provenance", icon: ShieldCheck },
  { label: "Training Lab", to: "/artisan-dashboard/training", icon: GraduationCap },
  { label: "Chat", to: "/artisan-dashboard/chat", icon: MessageCircle },
  { label: "Profile", to: "/artisan-dashboard/profile", icon: User },
  { label: "Settings", to: "/artisan-dashboard/settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <div className="flex h-full flex-col justify-between overflow-hidden bg-white/95">
      <div className="border-b border-slate-200/80 px-6 py-8">
        <div className="mb-5 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-3xl bg-emerald-700 text-white shadow-lg shadow-emerald-200/30">
            <Home size={20} />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Artisan Bazaar</p>
            <p className="text-lg font-semibold text-slate-950">Dashboard</p>
          </div>
        </div>
        <p className="text-sm leading-6 text-slate-500">
          A premium artisan workspace built to manage your craft, collaborations, and growth.
        </p>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-6">
        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium transition ${
                    isActive ? "bg-emerald-700 text-white shadow-lg shadow-emerald-700/20" : "text-slate-700 hover:bg-slate-100"
                  }`
                }
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-100 text-emerald-700">
                  <Icon size={18} />
                </span>
                {item.label}
              </NavLink>
            );
          })}
        </div>
      </nav>

      <div className="border-t border-slate-200/80 bg-slate-50 px-6 py-6">
        <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Need support?</p>
        <p className="mt-3 text-sm text-slate-700">Connect with our team for onboarding help and onboarding guidance.</p>
        <button className="mt-6 w-full rounded-3xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">
          Contact Support
        </button>
      </div>
    </div>
  );
}
