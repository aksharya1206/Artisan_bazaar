import DashboardLayout from "../../components/dashboard/DashboardLayout.jsx";
import PageHeader from "../../components/dashboard/PageHeader.jsx";
import ProductCard from "../../components/dashboard/ProductCard.jsx";

export default function Marketplace() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Marketplace"
        subtitle="Manage featured products, categories, and collections for your artisan storefront."
      />

      <div className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-3">
          <ProductCard title="Clay Vase" category="Pottery" price={1200} badge="Featured" image="https://images.unsplash.com/photo-1516893845614-9433453f4347?q=80&w=900&auto=format&fit=crop" />
          <ProductCard title="Silver Ring" category="Jewelry" price={2600} badge="Featured" image="https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=900&auto=format&fit=crop" />
          <ProductCard title="Wall Art" category="Paintings" price={1800} badge="Featured" image="https://images.unsplash.com/photo-1481349518771-20055b2a7b24?q=80&w=900&auto=format&fit=crop" />
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.1fr,0.9fr]">
          <div className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-sm shadow-slate-200/50">
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">Categories</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {["Pottery", "Jewelry", "Paintings", "Textiles", "Woodcraft", "Handmade Decor"].map((category) => (
                <button key={category} className="rounded-[1.75rem] border border-slate-200 bg-slate-50 px-5 py-4 text-left text-sm font-semibold text-slate-900 transition hover:border-emerald-300 hover:bg-emerald-50">
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-sm shadow-slate-200/50">
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">Upload Product</p>
            <div className="mt-6 space-y-4">
              {[
                { label: "Product Name", placeholder: "Handwoven Tote" },
                { label: "Description", placeholder: "Short product description" },
                { label: "Price", placeholder: "₹0.00" },
                { label: "Category", placeholder: "Choose category" },
              ].map((field) => (
                <label key={field.label} className="block text-sm font-semibold text-slate-700">
                  <span>{field.label}</span>
                  <input className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100" placeholder={field.placeholder} />
                </label>
              ))}
              <label className="block text-sm font-semibold text-slate-700">
                Upload Image
                <input type="file" className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none" />
              </label>
              <button className="mt-4 w-full rounded-full bg-emerald-700 px-6 py-4 text-sm font-semibold text-white transition hover:bg-emerald-600">
                Save Product
              </button>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-sm shadow-slate-200/50">
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">AI Integration</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Generate Product Description",
                "Generate Caption",
                "Generate Hashtags",
                "Create Marketing Post",
              ].map((label) => (
                <button key={label} className="rounded-[1.75rem] border border-slate-200 bg-slate-50 px-5 py-4 text-left text-sm font-semibold text-slate-900 transition hover:border-emerald-300 hover:bg-emerald-50">
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-sm shadow-slate-200/50">
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">My Collections</p>
            <div className="mt-6 space-y-4">
              {[
                { name: "Summer Textiles", count: 12, views: 1245 },
                { name: "Ceramic Homeware", count: 8, views: 987 },
              ].map((collection) => (
                <div key={collection.name} className="rounded-[1.75rem] border border-slate-200 bg-slate-50 px-5 py-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-950">{collection.name}</p>
                      <p className="text-sm text-slate-600">{collection.count} products • {collection.views} views</p>
                    </div>
                    <button className="rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-600">
                      Manage
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
