import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Radha Joshi",
    role: "Artisan",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
    quote: "Artisan Bazaar helped me take my handmade products from local markets to customers across the country.",
    rating: 5,
  },
  {
    name: "Amit Verma",
    role: "Volunteer",
    avatar: "https://images.unsplash.com/photo-1545996124-1b9b1c8b4b2f?q=80&w=400&auto=format&fit=crop",
    quote: "I support artisans with digital marketing and photography while building meaningful experience.",
    rating: 5,
  },
  {
    name: "Sana Khan",
    role: "Customer",
    avatar: "https://images.unsplash.com/photo-1545996124-1b9b1c8b4b2f?q=80&w=400&auto=format&fit=crop",
    quote: "I discovered authentic handmade products and connected directly with talented artisans.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.28em] text-emerald-700">Stories from the community</p>
          <h2 className="mt-4 text-4xl font-bold text-slate-900 sm:text-5xl">Trusted by artisans, volunteers & buyers.</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.article
              key={item.name}
              whileHover={{ y: -8, scale: 1.02 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="relative rounded-[1.5rem] border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-6 shadow-2xl shadow-slate-900/6"
            >
              <div className="flex items-center gap-4">
                <img src={item.avatar} alt={item.name} onError={(e)=>{e.currentTarget.src='/src/assets/hero.png'}} className="h-14 w-14 rounded-2xl object-cover shadow-sm" />
                <div>
                  <p className="text-lg font-semibold text-slate-900">{item.name}</p>
                  <p className="text-sm text-slate-500">{item.role}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-amber-400">
                {Array.from({ length: item.rating }).map((_, idx) => (
                  <Star key={idx} size={16} />
                ))}
              </div>
              <p className="mt-4 text-slate-600 text-base leading-7">“{item.quote}”</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
