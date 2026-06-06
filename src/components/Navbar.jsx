import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Leaf, Menu, X, UserCircle } from "lucide-react";
import { getAuth } from "../lib/authClient";

const navLinks = [
  { label: "Home", href: "/#hero" },
  { label: "Features", href: "/#features" },
  { label: "Marketplace", href: "/#marketplace" },
  { label: "Testimonials", href: "/#testimonials" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [active, setActive] = useState("/#hero");
  const { token, user } = getAuth();
  const isAuthed = Boolean(token && user);
  const navigate = useNavigate();
  const profileLink = isAuthed
    ? user?.role
      ? user.role === "artisan"
        ? "/artisan-dashboard"
        : user.role === "volunteer"
        ? "/volunteer-dashboard"
        : "/customer-dashboard"
      : "/role-selection"
    : "/auth/login";

  useEffect(() => {
    const updateActive = () => setActive(`${window.location.pathname}${window.location.hash || "#hero"}`);
    const onScroll = () => {
      updateActive();
    };
    updateActive();
    window.addEventListener("scroll", onScroll);
    const sections = Array.from(document.querySelectorAll("section[id]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`/${`#${e.target.id}`}`);
        });
      },
      { threshold: 0.45 }
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-[100] h-[76px] border-b border-slate-200/30 bg-white/70 backdrop-blur-3xl shadow-slate-950/10">
      <div className="relative mx-auto flex h-full max-w-7xl items-center px-6">
        <Link to="/#hero" className="flex items-center gap-3 text-slate-950">
          <span className="grid h-11 w-11 place-items-center rounded-3xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/20">
            <Leaf size={20} />
          </span>
          <div className="hidden sm:block">
            <p className="text-[11px] uppercase tracking-[0.35em] text-slate-600">Artisan Bazaar</p>
            <p className="text-sm font-semibold text-slate-950">Craft & AI Marketplace</p>
          </div>
        </Link>

        <nav className="hidden absolute left-1/2 top-1/2 w-max -translate-x-1/2 -translate-y-1/2 items-center gap-8 text-sm font-semibold text-slate-700 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="group relative px-1 py-2 text-slate-700 transition duration-300 hover:text-slate-950"
            >
              {link.label}
              <span className={`absolute inset-x-0 -bottom-1 mx-auto h-0.5 rounded-full bg-emerald-500 transition-all duration-300 ${active === link.href ? "w-full opacity-100" : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"}`} />
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-3 md:flex">
          <select className="rounded-full border border-slate-200 bg-white/80 px-3 py-2 text-sm text-slate-900 shadow-sm transition duration-300 hover:border-emerald-300 hover:bg-white">
            <option>English</option>
            <option>Hindi</option>
            <option>Tamil</option>
            <option>Bengali</option>
          </select>
          {!isAuthed ? (
            <Link
              to="/auth/login"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 transition duration-300 hover:border-emerald-300 hover:bg-slate-100"
            >
              <UserCircle size={18} />
              <span>Login</span>
            </Link>
          ) : (
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((s) => !s)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 transition duration-300 hover:bg-slate-100 hover:scale-[1.05]"
              >
                <UserCircle size={22} />
              </button>
              {profileOpen && (
                <div className="absolute right-0 mt-3 w-44 rounded-lg border border-slate-200 bg-white shadow-lg">
                  <button
                    onClick={() => { setProfileOpen(false); navigate(profileLink); }}
                    className="w-full px-4 py-2 text-left text-sm text-slate-800 hover:bg-slate-50"
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={() => { 
                      setProfileOpen(false); 
                      const { clearAuth } = require('../lib/authClient');
                      clearAuth();
                      navigate('/auth/login');
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-slate-800 hover:bg-slate-50"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
          <Link
            to="/#cta"
            className="rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:bg-emerald-400"
          >
            Get Started
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white shadow-sm transition duration-300 hover:bg-white/15 md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

          {open ? (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute inset-x-0 top-full border-t border-slate-200/30 bg-white/95 px-6 py-4 backdrop-blur-3xl md:hidden"
        >
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-900 transition hover:bg-slate-100"
              >
                {link.label}
              </Link>
            ))}
            <select className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm">
              <option>English</option>
              <option>Hindi</option>
              <option>Tamil</option>
              <option>Bengali</option>
            </select>
              {!isAuthed ? (
              <Link
                to="/auth/login"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 transition hover:bg-slate-100"
              >
                <UserCircle size={18} />
                <span>Login</span>
              </Link>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen((s) => !s)}
                  className="inline-flex h-11 items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 transition hover:bg-slate-100"
                >
                  <UserCircle size={20} />
                </button>
                {profileOpen && (
                  <div className="absolute left-0 mt-2 w-44 rounded-lg border border-slate-200 bg-white shadow-lg">
                    <button
                      onClick={() => { setOpen(false); setProfileOpen(false); navigate(profileLink); }}
                      className="w-full px-4 py-2 text-left text-sm text-slate-800 hover:bg-slate-50"
                    >
                      Dashboard
                    </button>
                    <button
                      onClick={() => { setOpen(false); setProfileOpen(false); const { clearAuth } = require('../lib/authClient'); clearAuth(); navigate('/auth/login'); }}
                      className="w-full px-4 py-2 text-left text-sm text-slate-800 hover:bg-slate-50"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
            <Link
              to="/#cta"
              onClick={() => setOpen(false)}
              className="rounded-2xl bg-emerald-500 px-4 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
            >
              Get Started
            </Link>
          </div>
        </motion.div>
      ) : null}
    </header>
  );
}
