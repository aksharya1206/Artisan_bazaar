import { motion } from "framer-motion";
import { ShieldCheck, Users, Sparkles } from "lucide-react";
import hero from "../assets/hero.png";

const points = [
  { label: "AI support for artisans", icon: Sparkles },
  { label: "Community collaboration", icon: Users },
  { label: "Trustworthy authenticity", icon: ShieldCheck },
];

export default function USPSection() {
  return (
    <section id="usp" className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="space-y-8"
        >
          <p className="text-sm uppercase tracking-[0.28em] text-emerald-700">More than a marketplace</p>
          <h2 className="max-w-2xl text-4xl font-bold text-slate-900 sm:text-5xl">More Than a Marketplace</h2>
          <p className="max-w-xl text-base leading-8 text-slate-600">
            Artisan Bazaar blends AI support, artisan empowerment, and cultural preservation into a community-driven platform built for handmade businesses to shine globally.
          </p>

          <div className="grid gap-4 sm:grid-cols-3">
            {points.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-emerald-100 text-emerald-700 shadow-sm">
                    <Icon size={22} />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-slate-900">{item.label}</p>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-2xl overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-100 shadow-2xl shadow-slate-900/10"
        >
          <img src={hero} alt="Community of artisans" className="h-full w-full object-cover object-center" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-900/5 via-transparent to-amber-200/10" />
        </motion.div>
      </div>
    </section>
  );
}
