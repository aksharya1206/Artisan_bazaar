import { motion } from "framer-motion";

const stats = [
  { label: "Artisans", value: "500+" },
  { label: "Volunteers", value: "200+" },
  { label: "Products", value: "1000+" },
  { label: "Cities", value: "50+" },
];

export default function Impact() {
  return (
    <section id="impact" className="bg-[#eef8ef] py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-emerald-700">Growing Together</p>
          <h2 className="mt-4 text-4xl font-bold text-slate-900 sm:text-5xl">Growing Together</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600">
            Real impact through authentic craft, volunteer collaboration, and customers who value the story behind every product.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="relative overflow-hidden rounded-[2rem] border border-white bg-white px-6 py-10 text-center shadow-lg shadow-slate-900/5"
            >
              <div className="absolute -left-8 -top-8 h-24 w-24 rounded-full bg-emerald-100/60 blur-3xl" />
              <div className="relative">
                <p className="text-5xl font-semibold text-slate-900">{stat.value}</p>
                <p className="mt-4 text-sm uppercase tracking-[0.3em] text-slate-500">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
