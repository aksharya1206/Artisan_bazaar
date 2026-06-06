import { Heart, MessageCircle, Share2, Mail } from "lucide-react";

const links = [
  { label: "About", href: "#usp" },
  { label: "Contact", href: "#footer" },
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" },
];

export default function Footer() {
  return (
    <footer id="footer" className="bg-slate-950 text-slate-200">
      <div className="mx-auto max-w-7xl space-y-10 px-6 py-16 lg:grid lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:gap-20 lg:space-y-0">
        <div className="space-y-5">
          <div className="flex items-center gap-3 text-white">
            <div className="grid h-12 w-12 place-items-center rounded-3xl bg-emerald-600 shadow-lg shadow-emerald-600/20">A</div>
            <div>
              <p className="font-semibold">Artisan Bazaar</p>
              <p className="text-sm text-slate-400">An eco-friendly AI marketplace for handmade craftsmanship.</p>
            </div>
          </div>
          <div className="space-y-4 text-sm text-slate-400">
            <p>Bring your craft to the world through trusted connections, premium tools, and modern community support.</p>
            <div className="flex items-center gap-4">
              <a href="mailto:hello@artisanbazaar.com" className="inline-flex items-center gap-2 text-slate-300 hover:text-white">
                <Mail size={16} /> hello@artisanbazaar.com
              </a>
            </div>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Quick Links</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-slate-300">
              {links.map((link) => (
                <a key={link.label} href={link.href} className="transition hover:text-white">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Follow us</h3>
            <div className="mt-5 flex items-center gap-4 text-slate-300">
              <a href="#" className="transition hover:text-white"><Heart size={18} /></a>
              <a href="#" className="transition hover:text-white"><MessageCircle size={18} /></a>
              <a href="#" className="transition hover:text-white"><Share2 size={18} /></a>
            </div>
            <div className="mt-6">
              <form className="flex w-full max-w-sm items-center gap-2" onSubmit={(e)=>e.preventDefault()}>
                <input aria-label="Email" type="email" placeholder="Your email" className="w-full rounded-2xl border border-slate-700/10 bg-white/5 px-4 py-2 text-sm text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-600/40" />
                <button className="rounded-2xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow transition hover:bg-emerald-700">Subscribe</button>
              </form>
              <p className="mt-3 text-xs text-slate-400">We send occasional updates — no spam.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800 px-6 py-6 text-center text-sm text-slate-500">
        © 2026 Artisan Bazaar. Crafted for modern artisan success.
      </div>
    </footer>
  );
}
