import { useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAuth } from "../lib/authClient";
import {
  Search,
  Heart,
  ShoppingCart,
  ChevronDown,
  Sparkles,
  Filter,
} from "lucide-react";
import { imageMatchesCategory } from "../data/customerProducts.js";
import {
  categories,
  craftTraditions,
  sortOptions,
  customerProducts,
  featuredProducts,
  aiRecommended,
} from "../data/customerProducts.js";

export default function CustomerDashboard() {
const { user } = getAuth();
const [products, setProducts] = useState([]);
const [selectedCategory, setSelectedCategory] = useState("All");
const [searchTerm, setSearchTerm] = useState("");
const [priceRange, setPriceRange] = useState(3200);
const [selectedSort, setSelectedSort] = useState(sortOptions[0].value);

  useEffect(() => {
  fetch("http://localhost:4000/api/products")
    .then((res) => res.json())
    .then((data) => {
      setProducts(data);
      console.log("Products:", data);
    })
    .catch((err) => console.error(err));
}, []);


  const roleLabel = user?.role ? `${user.role.charAt(0).toUpperCase()}${user.role.slice(1)}` : "Customer";

  const filteredProducts = useMemo(() => {
    return [...products]
      .filter((product) => selectedCategory === "All" || product.category === selectedCategory)
      .filter((product) => product.price <= priceRange)
      .filter((product) => {
        const term = searchTerm.toLowerCase();
        return (
          product.title.toLowerCase().includes(term) ||
          product.artisan.toLowerCase().includes(term) ||
          product.tradition.toLowerCase().includes(term)
        );
      })
     .filter((product) => {
  const term = searchTerm.toLowerCase();

  return (
    product.title?.toLowerCase().includes(term) ||
    product.description?.toLowerCase().includes(term) ||
    product.category?.toLowerCase().includes(term)
  );
})
  }, [selectedCategory, searchTerm, priceRange, selectedSort]);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(6,95,70,0.16),_transparent_30%),linear-gradient(to_bottom,_#f7f3ed,_#edf9f1)] text-slate-950">
      <div className="mx-auto max-w-[1640px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-emerald-100/90 bg-white/95 p-6 shadow-2xl shadow-emerald-200/10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.28em] text-emerald-700/90">Welcome Back</p>
              <h1 className="text-3xl font-semibold text-slate-950 sm:text-4xl">Hello, {roleLabel} 👋</h1>
              <p className="max-w-2xl text-sm leading-7 text-slate-600">
                Discover premium handmade products crafted by Indian artisans with verified provenance, curated for modern homes.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-[1.2fr,1fr] lg:grid-cols-[1fr,1fr]">
              <div className="group relative inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700">
                All Products
                <ChevronDown size={18} className="text-slate-500" />
              </div>              <Link to="/customer-dashboard/cart" className="rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700">
                Cart
              </Link>
              <Link to="/customer-dashboard/orders" className="rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700">
                Orders
              </Link>              <button className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">
                <Heart size={18} /> Wishlist
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-[1.5fr,0.9fr] lg:items-center">
            <div className="relative rounded-[1.75rem] border border-slate-200 bg-slate-50 px-4 py-3 shadow-sm shadow-slate-200/40">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search by artisan, tradition, or product"
                className="w-full border-0 bg-transparent pl-11 text-sm text-slate-900 outline-none placeholder:text-slate-400"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/artisan-dashboard" className="rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700">
                Artisan
              </Link>
              <Link to="/volunteer-dashboard" className="rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700">
                Volunteer
              </Link>
              <button className="rounded-full bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">
                Customer
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          <aside className="space-y-6 rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">Filters</p>
                <h2 className="mt-2 text-xl font-semibold text-slate-950">Refine search</h2>
              </div>
              <Filter size={20} className="text-emerald-700" />
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Categories</p>
                <div className="mt-3 grid gap-3">
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full rounded-3xl border px-4 py-3 text-left text-sm font-medium transition ${
                        selectedCategory === category
                          ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-200"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Price range</p>
                  <span className="text-sm font-semibold text-slate-900">₹{priceRange.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="800"
                  max="3600"
                  step="100"
                  value={priceRange}
                  onChange={(event) => setPriceRange(Number(event.target.value))}
                  className="mt-4 w-full accent-emerald-600"
                />
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Sort by</p>
                <select
                  value={selectedSort}
                  onChange={(event) => setSelectedSort(event.target.value)}
                  className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Craft tradition</p>
                <div className="mt-3 grid gap-2">
                  {craftTraditions.map((tradition) => (
                    <button
                      key={tradition}
                      type="button"
                      onClick={() => setSearchTerm(tradition)}
                      className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm font-medium text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50"
                    >
                      {tradition}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <main className="space-y-6">
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <div className="rounded-[2rem] border border-slate-200/80 bg-emerald-50 p-6 shadow-sm shadow-slate-200/40">
                <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">Featured</p>
                <h2 className="mt-3 text-xl font-semibold text-slate-950">Premium picks</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">Curated products with verified provenance and artisan stories.</p>
              </div>
              <div className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40">
                <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">AI recommendations</p>
                <h2 className="mt-3 text-xl font-semibold text-slate-950">Tailored for you</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">Smart selections based on your interest in handcrafted heritage goods.</p>
              </div>
              <div className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40">
                <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">Connected community</p>
                <h2 className="mt-3 text-xl font-semibold text-slate-950">Artisan-first design</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">Every product is sourced from an artisan collective with ethical craft practices.</p>
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">Featured products</p>
                  <h2 className="mt-2 text-3xl font-semibold text-slate-950">Limited-time highlights</h2>
                </div>
                <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700">
                  <Sparkles size={18} /> View all
                </button>
              </div>
              <div className="grid gap-5 md:grid-cols-3">
                {featuredProducts.map((product) => (
                  <div key={product._id} className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm shadow-slate-200/40 transition hover:-translate-y-1 hover:shadow-lg">
                    <Link to={`/customer-dashboard/product /${product._id}`}> className="block"
                      <div className="relative overflow-hidden">
                        <img src={product.image} alt={product.name} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
                        {!imageMatchesCategory(product) ? (
                          <div className="absolute left-4 top-4 rounded-md bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                            This image may not match the selected craft category.
                          </div>
                        ) : null}
                        <span className="absolute left-4 top-4 rounded-full bg-emerald-700 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white">
                          {product.category}
                        </span>
                      </div>
                    </Link>
                    <div className="space-y-3 p-5">
                      <Link to={`/customer-dashboard/product/${product._id}`}>
                        <h3 className="text-xl font-semibold text-slate-950">{product.title}</h3>
                        <p className="mt-2 text-sm text-slate-600">by {product.artisan}</p>
                      </Link>
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-lg font-semibold text-slate-950">₹{product.price.toLocaleString()}</p>
                        <button className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-600">
                          <Heart size={14} /> Wishlist
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">Customer orders</p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-950">Track your recent purchases</h2>
                </div>
                <Link
                  to="/customer-dashboard/orders"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
                >
                  View orders
                </Link>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Review your verified order history, download invoices, or connect with artisans directly from your dashboard.
              </p>
            </section>

            <section className="grid gap-5 xl:grid-cols-3">
              {aiRecommended.map((product) => (
                <div key={product._id} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/40">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-emerald-700/90">AI Recommended</p>
                      <h3 className="mt-2 text-lg font-semibold text-slate-950">{product.title}</h3>
                    </div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                      <Sparkles size={18} />
                    </span>
                  </div>
                  <div className="relative mt-5">
                    <img
  src={
    product.image ||
    "https://via.placeholder.com/300x300?text=Artisan+Product"
  }
  alt={product.title}
  className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
/>
                    {!imageMatchesCategory(product) ? (
                      <div className="absolute left-3 top-3 rounded-md bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                        This image may not match the selected craft category.
                      </div>
                    ) : null}
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-600">Handmade with heritage craft detail and curated for your home.</p>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-slate-950">₹{product.price.toLocaleString()}</p>
                    <Link
  to={`/customer-dashboard/product/${product._id}`}
  className="block"
>
                      className="rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-600"
                  
                      Shop
                    </Link>
                  </div>
                </div>
              ))}
            </section>

            <section className="space-y-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">Marketplace</p>
                  <h2 className="mt-2 text-3xl font-semibold text-slate-950">Explore all products</h2>
                </div>
                <div className="rounded-full bg-slate-50 px-4 py-3 text-sm text-slate-600 shadow-sm shadow-slate-200/50">
                  {filteredProducts.length} items found
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <div key={product._id} className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm shadow-slate-200/40 transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="relative overflow-hidden">
                      <Link to={`/customer-dashboard/product/${product._id}`} className="block">
                        <img src={product.image} alt={product.title} className="h-64 w-full object-cover transition duration-500 group-hover:scale-105" />
                      </Link>
                      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-700 shadow-sm">
                        {product.category}
                      </span>
                      <button className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-slate-900 shadow-lg shadow-slate-200/50 transition hover:bg-emerald-50">
                        <Heart size={18} />
                      </button>
                    </div>
                    <div className="space-y-3 p-5">
                     <Link to={`/customer-dashboard/product/${product._id}`} className="block">
  <h3 className="text-xl font-semibold text-slate-950">
    {product.title}
  </h3>

  <p className="mt-1 text-sm text-slate-600">
    {product.category}
  </p>
</Link>
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-lg font-semibold text-slate-950">₹{product.price.toLocaleString()}</p>
                        <button className="rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-600">
                          <ShoppingCart size={16} /> Add
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
