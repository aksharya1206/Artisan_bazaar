import { useState } from "react";
import DashboardLayout from "../../components/dashboard/DashboardLayout.jsx";
import PageHeader from "../../components/dashboard/PageHeader.jsx";
import { ArrowRight, ImagePlus, Mic, Trash2 } from "lucide-react";

export default function AIMarketAssistant() {
  const [productName, setProductName] = useState("");
  const [productCategory, setProductCategory] = useState("Pottery");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const handleImageFile = (file) => {
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    handleImageFile(file);
  };

  const handleImageDrop = (event) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    handleImageFile(file);
  };

  const clearImage = () => {
    setImageFile(null);
    setImagePreview("");
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="AI Market Assistant"
        subtitle="Create product stories, social content and marketing assets with smart prompts."
      />

      <div className="grid gap-6 xl:grid-cols-[1.35fr,0.85fr]">
        <div className="space-y-6">
          <div className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-sm shadow-slate-200/50">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <label className="block text-sm font-semibold text-slate-700">Product Name</label>
                <input
                  value={productName}
                  onChange={(event) => setProductName(event.target.value)}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                  placeholder="Handcrafted Terracotta Vase"
                />
              </div>
              <div className="space-y-4">
                <label className="block text-sm font-semibold text-slate-700">Product Category</label>
                <select
                  value={productCategory}
                  onChange={(event) => setProductCategory(event.target.value)}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                >
                  <option>Pottery</option>
                  <option>Jewelry</option>
                  <option>Textiles</option>
                  <option>Woodcraft</option>
                </select>
              </div>
            </div>

            <div className="relative mt-6 rounded-[1.75rem] border border-dashed border-slate-200 bg-slate-50 p-6 text-center transition hover:border-emerald-300 hover:bg-white"
              onDrop={handleImageDrop}
              onDragOver={(event) => event.preventDefault()}
            >
              <div className="flex flex-col items-center justify-center gap-4">
                {imagePreview ? (
                  <div className="relative w-full overflow-hidden rounded-[1.5rem] bg-slate-100">
                    <img src={imagePreview} alt="Product preview" className="h-64 w-full object-cover" />
                    <button
                      type="button"
                      onClick={clearImage}
                      className="absolute right-3 top-3 inline-flex items-center gap-2 rounded-full bg-slate-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center gap-3 text-slate-500">
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <ImagePlus size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Upload product image</p>
                      <p className="text-sm text-slate-500">Drag & drop an image or click to select a file</p>
                    </div>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="absolute inset-0 h-full w-full opacity-0 cursor-pointer"
                />
                {imageFile && (
                  <p className="text-sm text-slate-600">Selected file: {imageFile.name}</p>
                )}
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <label className="block text-sm font-semibold text-slate-700">Product Description</label>
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                className="w-full rounded-[1.75rem] border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                rows="6"
                placeholder="Describe the product, materials, inspiration and story..."
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">
                <Mic size={18} /> Voice Prompt
              </button>
              <span className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-500">Format</span>
              <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700">Description</button>
              <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700">Social Post</button>
              <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700">Headline</button>
              <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700">Video Ad</button>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button className="rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">Generate Description</button>
              <button className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">Suggest Post</button>
              <button className="rounded-full border border-emerald-700 bg-white px-6 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50">Create Video Ad</button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "Instagram", color: "bg-gradient-to-br from-pink-500 to-rose-500" },
              { label: "Facebook", color: "bg-gradient-to-br from-blue-600 to-sky-500" },
              { label: "WhatsApp", color: "bg-gradient-to-br from-emerald-600 to-teal-500" },
            ].map((tool) => (
              <div key={tool.label} className="rounded-[1.75rem] border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/50">
                <div className={`${tool.color} inline-flex h-12 w-12 items-center justify-center rounded-3xl text-white`}>
                  <span className="text-lg font-bold">{tool.label[0]}</span>
                </div>
                <p className="mt-4 text-sm font-semibold text-slate-900">{tool.label}</p>
                <p className="mt-2 text-sm text-slate-500">Quick social toolkit for your product launch.</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-sm shadow-slate-200/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">Output</p>
                <h2 className="mt-3 text-2xl font-semibold text-slate-950">Generated Marketing Assets</h2>
              </div>
              <button className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200">
                Refresh <ArrowRight size={16} />
              </button>
            </div>

            {[
              { label: "Product Description", value: "A warm handcrafted terracotta vase inspired by heritage pottery. Perfect for modern homes and sustainable decor." },
              { label: "Social Media Caption", value: "Elevate your space with artisan-made terracotta. Designed with love, made with tradition. #Handmade #ArtisanBazaar" },
              { label: "Hashtags", value: "#Handmade #ArtisanCraft #EcoDecor #SmallBatch #ArtisanBazaar" },
              { label: "Marketing Headline", value: "Bring Ancient Clay Craft to Modern Homes" },
            ].map((item) => (
              <div key={item.label} className="mt-6 rounded-[1.75rem] border border-slate-200/70 bg-slate-50 p-5">
                <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                <p className="mt-3 text-sm leading-7 text-slate-700">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
