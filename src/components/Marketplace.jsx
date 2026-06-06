import { motion } from "framer-motion";
import hero from "../assets/hero.png";

const products = [
  { name: "Asha Patel", title: "Handwoven Textile", price: "₹1,250", category: "Textiles", image: "https://images.unsplash.com/photo-1520975912885-8f3f53ae2e0b?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=1" },
  { name: "Ravi Singh", title: "Glazed Pottery Set", price: "₹2,400", category: "Pottery", image: "https://images.unsplash.com/photo-1506368249639-73a05d6f6488?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=2" },
  { name: "Meena Devi", title: "Brass Decor Pair", price: "₹1,800", category: "Decor", image: "https://images.unsplash.com/photo-1549888834-2d6f4d3a3f1d?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=3" },
  { name: "Priya Sharma", title: "Gemstone Jewelry", price: "₹3,200", category: "Jewelry", image: "https://images.unsplash.com/photo-1518546305921-2b7e0d1f3f60?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=4" },
  { name: "Karan Kumar", title: "Handpainted Canvas", price: "₹2,100", category: "Paintings", image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=5" },
];

export default function Marketplace() {
  return (
    <section id="marketplace" className="bg-[#f7f3ed] py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-emerald-700">Marketplace preview</p>
            <h2 className="mt-3 text-4xl font-bold text-slate-900 sm:text-5xl">Browse premium artisan creations.</h2>
          </div>
          <a href="#cta" className="inline-flex items-center justify-center rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-700/30 transition hover:bg-emerald-600">
            Explore More
          </a>
        </div>

        <div className="-mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-4 md:grid md:grid-cols-2 xl:grid-cols-3 md:overflow-visible md:px-0">
          {products.map((product, i) => (
            <motion.article
              key={product.title}
              whileHover={{ y: -8 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group snap-center min-w-[280px] rounded-[1.25rem] border border-white bg-white p-4 shadow-xl shadow-slate-900/6 md:min-w-0"
            >
              <div className="relative overflow-hidden rounded-[1rem] border border-slate-200 bg-slate-100">
                <img src={product.image} alt={product.title} onError={(e)=>{e.currentTarget.src='/src/assets/hero.png'}} className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <button className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-emerald-700 shadow-md transition hover:scale-105">
                  ♥
                </button>
              </div>
              <div className="mt-4 flex items-center justify-between gap-4">
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                  {product.category}
                </span>
                <span className="text-right text-lg font-semibold text-slate-900">{product.price}</span>
              </div>
              <h3 className="mt-3 text-xl font-semibold text-slate-900">{product.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">Crafted with care by {product.name} in a sustainable studio setting.</p>
              <div className="mt-4 flex items-center gap-3">
                <a href="#" className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-emerald-600">View Product</a>
                <a href="#" className="text-sm text-slate-500">Details</a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
