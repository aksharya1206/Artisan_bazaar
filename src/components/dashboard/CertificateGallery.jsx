import { useState } from "react";
import { Download } from "lucide-react";

function downloadJSON(obj, filename = "certificate.json") {
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export default function CertificateGallery({ certificates = [] }) {
  const [selected, setSelected] = useState(null);

  if (!certificates.length) {
    return <div className="rounded-2xl border border-slate-200/80 bg-white p-6 text-slate-600">No certificates issued yet.</div>;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {certificates.map((c) => (
        <div key={c.id} className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="h-16 w-16 overflow-hidden rounded-lg bg-slate-100">
              {c.image ? <img src={c.image} className="h-full w-full object-cover" alt="thumb" /> : <div className="flex h-full w-full items-center justify-center">🎫</div>}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm text-slate-500">{c.itemName}</p>
                  <p className="text-xs text-slate-400">{c.issueDate}</p>
                </div>
                <div className="text-xs font-semibold text-emerald-700">✓ Verified Handmade</div>
              </div>
              <p className="mt-2 text-sm text-slate-700">ID: {c.id}</p>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <button onClick={() => setSelected(c)} className="rounded-full bg-slate-100 px-3 py-2 text-xs">View</button>
            <button onClick={() => downloadJSON(c, `${c.itemName}_${c.id}.json`)} className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-3 py-2 text-xs text-white"><Download size={12} /> Download</button>
          </div>
        </div>
      ))}

      {selected ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="max-w-2xl rounded-2xl bg-white p-6">
            <button onClick={() => setSelected(null)} className="mb-4 text-sm text-slate-500">Close</button>
            <pre className="whitespace-pre-wrap text-sm">{JSON.stringify(selected, null, 2)}</pre>
          </div>
        </div>
      ) : null}
    </div>
  );
}
