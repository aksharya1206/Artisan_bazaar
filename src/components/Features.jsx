import { motion } from "framer-motion";
import { Sparkles, Camera, Users, HandCoins, BookOpen, Store, ShieldCheck, Globe } from "lucide-react";

const features = [
  { title: "AI Copilot", description: "Generate product descriptions, pricing ideas, and marketing copy instantly.", icon: Sparkles },
  { title: "AI Photo Studio", description: "Transform simple photos into polished product imagery with AI.", icon: Camera },
  { title: "Volunteer Hub", description: "Connect artisans with skilled volunteers from photography to design.", icon: Users },
  { title: "Finance Hub", description: "Access micro-funding, payments, and financial guidance for growth.", icon: HandCoins },
  { title: "Training Lab", description: "Learn digital marketing, ecommerce, and craft skills in one place.", icon: BookOpen },
  { title: "Marketplace", description: "Showcase handmade goods to customers around the world.", icon: Store },
  { title: "Digital Authenticity", description: "Protect each creation with trusted provenance and authenticity badges.", icon: ShieldCheck },
  { title: "Global Reach", description: "Grow craft sales by connecting with global communities and buyers.", icon: Globe },
];

export default function Features() {
  return (
    <section id="features" className="bg-[#f7f3ed] py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-emerald-700">Core features</p>
          <h2 className="mt-4 text-4xl font-bold text-slate-900 sm:text-5xl">Built for artisans, powered by AI.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600">
            Every tool is designed to help handcrafted businesses thrive in a premium digital ecosystem.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                whileHover={{ y: -8, scale: 1.01 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
                className="group relative rounded-[1.5rem] border border-white bg-white p-6 shadow-xl shadow-slate-900/6 hover:shadow-2xl hover:shadow-emerald-200/10"
              >
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-tr from-emerald-100 to-emerald-200 text-emerald-700 shadow-md transition-transform group-hover:-translate-y-1">
                  <div className="rounded-full bg-white/30 p-2">
                    <Icon size={22} />
                  </div>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{feature.description}</p>
                <span className="pointer-events-none absolute -inset-px rounded-[1.25rem] opacity-0 transition-opacity group-hover:opacity-100" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
