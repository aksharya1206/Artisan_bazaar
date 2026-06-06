import { useEffect, useState, useRef } from "react";
import DashboardLayout from "../../components/dashboard/DashboardLayout.jsx";
import PageHeader from "../../components/dashboard/PageHeader.jsx";
import CertificatePreview from "../../components/dashboard/CertificatePreview.jsx";
import CertificateGallery from "../../components/dashboard/CertificateGallery.jsx";
import CertificateSuccess from "../../components/dashboard/CertificateSuccess.jsx";
import HeritageStoryCard from "../../components/dashboard/HeritageStoryCard.jsx";
import QRCodeSection from "../../components/dashboard/QRCodeSection.jsx";
import { ShieldCheck } from "lucide-react";

function generateCertificateID() {
  const num = Math.floor(Math.random() * 900000) + 100000;
  return `AA-${num}`;
}

function formatDate(d = new Date()) {
  return d.toLocaleDateString(undefined, { day: "2-digit", month: "short", year: "numeric" });
}

export default function Provenance() {
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [itemName, setItemName] = useState("");
  const [tradition, setTradition] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [issuedCert, setIssuedCert] = useState(null);
  const [gallery, setGallery] = useState([]);
  const [story, setStory] = useState("");
  const areaRef = useRef(null);

  useEffect(() => {
    const raw = localStorage.getItem("artisan_certificates");
    if (raw) setGallery(JSON.parse(raw));
  }, []);

  useEffect(() => {
    if (imageFile) setImagePreview(URL.createObjectURL(imageFile));
  }, [imageFile]);

  useEffect(() => {
    localStorage.setItem("artisan_certificates", JSON.stringify(gallery));
  }, [gallery]);

  const handleFile = (e) => {
    const f = e.target.files?.[0] ?? null;
    setImageFile(f);
  };

  const generateStory = () => {
    const sample =
      "This handcrafted Terracotta Vase reflects generations of traditional pottery craftsmanship. Created using heritage techniques passed down through artisan families, it celebrates cultural identity, creativity, and sustainable handmade production.";
    setStory(sample);
  };

  const handleMint = async () => {
    if (!itemName || !tradition) return alert("Please provide item name and craft tradition.");
    setLoading(true);
    setIssuedCert(null);
    await new Promise((r) => setTimeout(r, 1200));

    const cert = {
      id: generateCertificateID(),
      itemName,
      artisanName: "Asha Singh",
      tradition,
      description,
      issueDate: formatDate(new Date()),
      verified: true,
      image: imagePreview || "",
      story: story || "",
    };

    setGallery((g) => [cert, ...g]);
    setIssuedCert(cert);
    setLoading(false);

    // mark product as verified in marketplace via localStorage tag
    const verified = JSON.parse(localStorage.getItem("verified_products") || "[]");
    if (!verified.includes(cert.itemName)) {
      verified.push(cert.itemName);
      localStorage.setItem("verified_products", JSON.stringify(verified));
    }
  };

  return (
    <DashboardLayout>
      <PageHeader title="Digital Provenance" subtitle="Mint certificates, verify authenticity, and preserve craft heritage with digital proof." />

      <div className="grid gap-6 xl:grid-cols-[1.05fr,0.95fr]">
        <div className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-sm shadow-slate-200/50">
          <div className="grid gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">Upload Craft Image</p>
              <div className="mt-4 rounded-[2rem] border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-slate-500">
                <div className="mx-auto max-w-md">
                  <input type="file" accept="image/*" onChange={handleFile} />
                  {imagePreview ? (
                    <div className="mt-4">
                      <img src={imagePreview} alt="preview" className="mx-auto h-48 w-auto rounded-xl object-cover shadow" />
                    </div>
                  ) : (
                    <div className="mt-5 text-center">
                      <p className="text-4xl">🖼️</p>
                      <p className="mt-4 text-lg font-semibold text-slate-900">Upload a product image to create a certificate.</p>
                      <p className="mt-2 text-sm">Supports PNG, JPG, and high-resolution craft photos.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2 text-sm text-slate-700">
                <span className="font-semibold">Item Name</span>
                <input value={itemName} onChange={(e) => setItemName(e.target.value)} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100" placeholder="Handcrafted Clay Vessel" />
              </label>
              <label className="space-y-2 text-sm text-slate-700">
                <span className="font-semibold">Craft Tradition</span>
                <input value={tradition} onChange={(e) => setTradition(e.target.value)} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100" placeholder="Terracotta Weaving" />
              </label>
            </div>

            <label className="space-y-2 text-sm text-slate-700">
              <span className="font-semibold">Description</span>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="5" className="w-full rounded-[1.75rem] border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100" placeholder="Describe the heritage, materials, and maker." />
            </label>

            <div className="flex flex-wrap items-center gap-3">
              <button onClick={generateStory} className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">Generate Heritage Story</button>
              <button onClick={handleMint} disabled={loading} className="ml-auto rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600 disabled:opacity-60">
                {loading ? "Minting Certificate..." : "Mint Certificate"}
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[2rem] border border-slate-200/80 bg-gradient-to-br from-emerald-700 to-emerald-500 p-6 text-white shadow-sm shadow-emerald-200/30">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-emerald-100/90">Authenticity</p>
                <h2 className="mt-2 text-2xl font-semibold">Certificate status</h2>
              </div>
              <ShieldCheck size={28} className="text-emerald-100" />
            </div>

            <div className="mt-6">
              <CertificatePreview ref={areaRef} cert={issuedCert} fallback={{ itemName, tradition, description, image: imagePreview, story }} />
            </div>
          </div>

          <HeritageStoryCard story={story} />

          <QRCodeSection data={issuedCert ?? null} />
        </div>
      </div>

      <div className="mt-8">
        <h3 className="mb-4 text-lg font-semibold text-slate-900">My Certificates</h3>
        <CertificateGallery certificates={gallery} />
      </div>

      {issuedCert ? <CertificateSuccess cert={issuedCert} /> : null}
    </DashboardLayout>
  );
}
