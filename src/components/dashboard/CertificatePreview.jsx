import { forwardRef } from "react";
import { Download, Share2, Eye } from "lucide-react";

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

export default forwardRef(function CertificatePreview({ cert, fallback = {} }, ref) {
  const data = cert ?? {
    id: "—",
    itemName: fallback.itemName || "Untitled",
    artisanName: "Asha Singh",
    tradition: fallback.tradition || "—",
    issueDate: "—",
    story: fallback.story || "",
    image: fallback.image || "",
    verified: cert ? cert.verified : false,
  };

  const handleDownload = () => {
    downloadJSON(data, `${data.itemName || "certificate"}_${data.id || "id"}.json`);
  };

  const handleShare = async () => {
    const text = `${data.itemName} — Certificate ${data.id}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "Artisan Bazaar Certificate", text });
      } catch (e) {}
    } else {
      await navigator.clipboard.writeText(text);
      alert("Certificate info copied to clipboard");
    }
  };

  const viewFull = () => {
    const w = window.open("", "_blank", "noopener,noreferrer");
    if (!w) return;
    w.document.write(`<html><head><title>Certificate ${data.id}</title><meta name=viewport content=\"width=device-width,initial-scale=1\"></head><body style=\"font-family:Inter,system-ui,Arial,sans-serif;margin:0;padding:40px;background:#0f1724;color:#fff\">`);
    w.document.write(`<div style=\"max-width:720px;margin:0 auto;padding:32px;background:#0b1220;border-radius:16px\">`);
    w.document.write(`<h2 style=\"margin:0 0 8px;color:#86efac\">ARTISAN BAZAAR DIGITAL CERTIFICATE</h2>`);
    w.document.write(`<h1 style=\"margin:0 0 12px;font-size:22px;color:#fff\">Certificate of Authenticity</h1>`);
    w.document.write(`<p style=\"margin:8px 0;color:#cbd5e1\">Certificate ID: ${data.id}</p>`);
    w.document.write(`<p style=\"margin:8px 0;color:#cbd5e1\">Artwork: ${data.itemName}</p>`);
    w.document.write(`<p style=\"margin:8px 0;color:#cbd5e1\">Artisan: ${data.artisanName}</p>`);
    w.document.write(`<p style=\"margin:8px 0;color:#cbd5e1\">Tradition: ${data.tradition}</p>`);
    w.document.write(`<p style=\"margin:8px 0;color:#cbd5e1\">Issued: ${data.issueDate || "—"}</p>`);
    w.document.write(`<div style=\"margin-top:16px;color:#e2e8f0\">${(data.story || "").replace(/\n/g, "<br />")}</div>`);
    w.document.write(`</div></body></html>`);
    w.document.close();
  };

  return (
    <div ref={ref} className="rounded-[1.25rem] overflow-hidden bg-[#061226] p-6 text-white">
      <div className="flex items-start gap-6">
        <div className="h-24 w-24 overflow-hidden rounded-lg bg-slate-800">
          {data.image ? <img src={data.image} className="h-full w-full object-cover" alt="cert" /> : <div className="flex h-full w-full items-center justify-center text-3xl">🎫</div>}
        </div>
        <div className="flex-1">
          <p className="text-xs uppercase text-emerald-300">ARTISAN BAZAAR DIGITAL CERTIFICATE</p>
          <h3 className="mt-2 text-xl font-semibold">Certificate of Authenticity</h3>
          <p className="mt-2 text-sm text-slate-200">Artwork: <span className="font-medium">{data.itemName}</span></p>
          <p className="mt-1 text-sm text-slate-200">Artisan: <span className="font-medium">{data.artisanName}</span></p>
          <p className="mt-1 text-sm text-slate-200">Tradition: <span className="font-medium">{data.tradition}</span></p>
          <p className="mt-1 text-sm text-slate-200">Issued: <span className="font-medium">{data.issueDate || "—"}</span></p>
        </div>
        <div className="flex flex-col items-end gap-3">
          <div className={`rounded-full px-3 py-1 text-xs font-semibold ${data.verified ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-800"}`}>{data.verified ? "Verified ✓" : "Unverified"}</div>
          <div className="flex gap-2">
            <button onClick={handleDownload} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs transition hover:bg-white/20">
              <Download size={14} /> Download
            </button>
            <button onClick={handleShare} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs transition hover:bg-white/20">
              <Share2 size={14} /> Share
            </button>
            <button onClick={viewFull} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs transition hover:bg-white/20">
              <Eye size={14} /> View
            </button>
          </div>
        </div>
      </div>

      {data.story ? <div className="mt-4 text-sm text-slate-200">{data.story}</div> : null}
    </div>
  );
});
