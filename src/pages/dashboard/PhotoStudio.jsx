import DashboardLayout from "../../components/dashboard/DashboardLayout.jsx";
import PageHeader from "../../components/dashboard/PageHeader.jsx";
import { ImagePlus, Trash2, Sparkles, Download } from "lucide-react";

export default function PhotoStudio() {
  return (
    <DashboardLayout>
      <PageHeader
        title="AI Photo Studio"
        subtitle="Enhance product images, remove backgrounds, and create polished visuals for your store."
      />

      <div className="grid gap-6 xl:grid-cols-[1.2fr,0.8fr]">
        <div className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-sm shadow-slate-200/50">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">Upload Product Image</p>
              <h2 className="mt-3 text-2xl font-semibold text-slate-950">Start with a clear product shot</h2>
            </div>
            <button className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">
              <ImagePlus size={18} /> Upload Image
            </button>
          </div>

          <div className="mt-10 rounded-[2rem] border border-dashed border-slate-300 bg-slate-50 p-12 text-center text-slate-500">
            <div className="mx-auto max-w-md">
              <p className="text-5xl">📷</p>
              <p className="mt-5 text-lg font-semibold text-slate-900">Drag product photos here</p>
              <p className="mt-2 text-sm">Upload your item, remove background, swap studio backgrounds, or boost clarity instantly.</p>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {[
              { label: "Remove Background", icon: Trash2 },
              { label: "Studio Background", icon: Sparkles },
              { label: "Enhance Image", icon: ImagePlus },
              { label: "Download Image", icon: Download },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button key={item.label} className="flex items-center gap-3 rounded-[1.75rem] border border-slate-200 bg-white px-5 py-5 text-left transition hover:border-emerald-300">
                  <span className="grid h-12 w-12 place-items-center rounded-3xl bg-emerald-100 text-emerald-700">
                    <Icon size={20} />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-950">{item.label}</p>
                    <p className="text-sm text-slate-500">Enhance visual quality with smart editing tools.</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-sm shadow-slate-200/50">
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">Preview</p>
            <div className="mt-6 rounded-[2rem] overflow-hidden bg-slate-100">
              <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=900&auto=format&fit=crop" alt="Product preview" className="h-80 w-full object-cover" />
            </div>
            <div className="mt-5 flex items-center justify-between text-sm text-slate-600">
              <p>Ready to export your final studio image.</p>
              <button className="rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-600">Download</button>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-sm shadow-slate-200/50">
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">Studio Settings</p>
            <div className="mt-6 space-y-4">
              {[
                "White Background",
                "Natural Light",
                "Soft Contrast",
                "Auto Crop",
              ].map((item) => (
                <div key={item} className="flex items-center justify-between rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4">
                  <span className="text-sm text-slate-700">{item}</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-500">Enabled</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
