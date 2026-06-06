import { CheckCircle, Download, Share2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function CertificateSuccess({ cert }) {
  const navigate = useNavigate();

  const download = () => {
    const blob = new Blob([JSON.stringify(cert, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${cert.itemName}_${cert.id}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const share = async () => {
    const t = `${cert.itemName} — Certificate ${cert.id}`;
    if (navigator.share) await navigator.share({ title: "Certificate", text: t });
    else {
      await navigator.clipboard.writeText(t);
      alert("Certificate info copied to clipboard");
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 w-[360px] rounded-2xl bg-white p-6 shadow-lg">
      <div className="flex items-start gap-4">
        <div className="mt-1 text-3xl text-emerald-600">
          <CheckCircle />
        </div>
        <div className="flex-1">
          <p className="text-sm text-slate-500">Certificate Issued</p>
          <h3 className="mt-1 text-lg font-semibold text-slate-900">{cert.itemName} — {cert.id}</h3>
          <p className="mt-1 text-sm text-slate-500">Status: Verified Handmade</p>
          <div className="mt-3 flex gap-2">
            <button onClick={download} className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-3 py-2 text-xs text-white"><Download size={12} /> Download</button>
            <button onClick={share} className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-xs"><Share2 size={12} /> Share</button>
            <button onClick={() => navigate('/marketplace')} className="ml-auto rounded-full bg-emerald-700 px-3 py-2 text-xs text-white">Go to Marketplace</button>
          </div>
        </div>
      </div>
    </div>
  );
}
