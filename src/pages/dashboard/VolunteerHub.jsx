import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, Sparkles } from "lucide-react";
import VolunteerSidebar from "../../components/volunteer/VolunteerSidebar.jsx";
import ArtisanCard from "../../components/volunteer/ArtisanCard.jsx";
import ConnectModal from "../../components/volunteer/ConnectModal.jsx";

const artisans = [
  {
    name: "A. Kumar",
    location: "Jaipur, Rajasthan",
    craft: "Terracotta Pottery",
    years: 18,
    bio: "A seasoned artisan shaping heritage pottery with modern storytelling and deep connection to craft.",
    tags: ["Pottery", "Terracotta", "Handmade"],
    avatar: "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=400&auto=format&fit=crop",
    connected: 28,
    joined: "2024-01-15",
  },
  {
    name: "Rina S.",
    location: "Kutch, Gujarat",
    craft: "Textile Weaving",
    years: 12,
    bio: "Fusing traditional handloom patterns with vibrant regional storytelling for sustainable fashion.",
    tags: ["Weaving", "Embroidery", "Traditional Art"],
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop",
    connected: 18,
    joined: "2024-03-05",
  },
  {
    name: "Mohan Das",
    location: "Varanasi",
    craft: "Wooden Crafts",
    years: 15,
    bio: "Creates timeless wooden home pieces inspired by heritage rituals and artisanal precision.",
    tags: ["Woodwork", "Carving", "Heritage"],
    avatar: "https://images.unsplash.com/photo-1506863530036-1efeddceb993?q=80&w=400&auto=format&fit=crop",
    connected: 22,
    joined: "2024-04-22",
  },
  {
    name: "Kavita Devi",
    location: "Rajasthan",
    craft: "Block Printing",
    years: 10,
    bio: "Expert in hand-block prints that celebrate natural dyes, regional motifs and modern design.",
    tags: ["Printing", "Textiles", "Surface Design"],
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
    connected: 14,
    joined: "2024-05-02",
  },
];

const filters = ["All Crafts", "Pottery", "Weaving", "Painting", "Jewelry", "Woodwork"];
const sortOptions = ["Experience", "Newest", "Most Connected"];
const tabs = ["Available Projects", "My Applications & Collaborations", "My Certifications", "Meet the Artisans"];

export default function VolunteerHub() {
  const [activeTab, setActiveTab] = useState("Meet the Artisans");
  const [activeFilter, setActiveFilter] = useState("All Crafts");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("Experience");
  const [selectedArtisan, setSelectedArtisan] = useState(null);
  const [toastMessage, setToastMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 700);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = window.setTimeout(() => setToastMessage(""), 3000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const filteredArtisans = useMemo(() => {
    const lowerQuery = searchQuery.toLowerCase();
    return artisans
      .filter((artisan) => {
        const matchesFilter =
          activeFilter === "All Crafts" ||
          artisan.craft.toLowerCase().includes(activeFilter.toLowerCase()) ||
          artisan.tags.some((tag) => tag.toLowerCase() === activeFilter.toLowerCase());
        const matchesSearch =
          artisan.name.toLowerCase().includes(lowerQuery) ||
          artisan.location.toLowerCase().includes(lowerQuery) ||
          artisan.craft.toLowerCase().includes(lowerQuery) ||
          artisan.tags.some((tag) => tag.toLowerCase().includes(lowerQuery));
        return matchesFilter && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === "Experience") return b.years - a.years;
        if (sortBy === "Newest") return new Date(b.joined) - new Date(a.joined);
        if (sortBy === "Most Connected") return b.connected - a.connected;
        return 0;
      });
  }, [activeFilter, searchQuery, sortBy]);

  const handleSendRequest = () => {
    setSelectedArtisan(null);
    setToastMessage("Connection request sent successfully.");
  };

  const stats = [
    { label: "Total Artisans", value: artisans.length },
    { label: "Connected Artisans", value: 34 },
    { label: "Pending Requests", value: 3 },
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(6,95,70,0.16),_transparent_28%),linear-gradient(to_bottom,_#f7f3ed,_#eef9f2)] text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-[1700px] flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 xl:flex-row">
        <aside className="hidden xl:block xl:w-[360px]">
          <VolunteerSidebar />
        </aside>

        <main className="flex-1 space-y-6">
          <div className="xl:hidden">
            <VolunteerSidebar />
          </div>

          <section className="rounded-[2rem] border border-slate-200/80 bg-white/95 p-6 shadow-sm shadow-slate-200/40 sm:p-8">
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">The Collaboration Hub</p>
            <h1 className="mt-4 text-3xl font-semibold text-slate-950 sm:text-4xl">The Collaboration Hub</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
              This is the heart of Artisan Bazaar. A dynamic space where artisans find expertise to grow and volunteers find meaningful opportunities to create impact.
            </p>
          </section>

          <section className="grid gap-4 xl:grid-cols-[1fr,0.8fr]">
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ y: -4 }}
                  className="rounded-[1.75rem] border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40"
                >
                  <p className="text-xs uppercase tracking-[0.35em] text-emerald-700/80">{item.label}</p>
                  <p className="mt-4 text-3xl font-semibold text-slate-950">{item.value}</p>
                </motion.div>
              ))}
            </div>
            <div className="rounded-[1.75rem] border border-slate-200/80 bg-emerald-50 p-5 shadow-sm shadow-emerald-200/40">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-emerald-900/90">Meet the Artisans</p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-950">A curated volunteer network</h2>
                </div>
                <Sparkles className="text-emerald-700" size={26} />
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-700">
                Connect directly with talented artisans and support community-led craft initiatives.
              </p>
            </div>
          </section>

          <section className="rounded-[2rem] border border-slate-200/80 bg-white/95 p-5 shadow-sm shadow-slate-200/40 sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-3">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                      activeTab === tab ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="grid gap-4 xl:grid-cols-[1.2fr,0.8fr]">
            <div className="rounded-[2rem] border border-slate-200/80 bg-white/95 p-5 shadow-sm shadow-slate-200/40 sm:p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <label className="relative flex-1">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search artisans by craft, location, or skill..."
                    className="w-full rounded-full border border-slate-200 bg-slate-50 px-12 py-3 text-sm text-slate-700 outline-none transition focus:border-emerald-300"
                  />
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  {filters.map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setActiveFilter(filter)}
                      className={`rounded-full px-4 py-3 text-sm font-medium transition ${
                        activeFilter === filter ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                  <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                    <SlidersHorizontal size={16} />
                    <select
                      value={sortBy}
                      onChange={(event) => setSortBy(event.target.value)}
                      className="bg-transparent text-sm text-slate-700 outline-none"
                    >
                      {sortOptions.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <aside className="space-y-4">
              <div className="rounded-[2rem] border border-slate-200/80 bg-emerald-50 p-5 shadow-sm shadow-emerald-200/40">
                <p className="text-sm uppercase tracking-[0.35em] text-emerald-900/90">Quick Actions</p>
                <div className="mt-4 grid gap-3">
                  <button className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                    Explore Crafts
                  </button>
                  <button className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                    Review Requests
                  </button>
                </div>
              </div>
              <div className="rounded-[2rem] border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40">
                <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Featured Story</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Volunteer collaboration is the heartbeat of our craft ecosystem. Every connection adds value for artisans.
                </p>
              </div>
            </aside>
          </section>

          <section className="space-y-6">
            {loading ? (
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-2">
                {[1, 2, 3, 4].map((item) => (
                  <div key={item} className="animate-pulse rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40">
                    <div className="h-48 rounded-[1.5rem] bg-slate-100" />
                    <div className="mt-5 space-y-3">
                      <div className="h-5 w-1/2 rounded-full bg-slate-100" />
                      <div className="h-4 w-1/3 rounded-full bg-slate-100" />
                      <div className="grid gap-2">
                        <div className="h-3 w-full rounded-full bg-slate-100" />
                        <div className="h-3 w-5/6 rounded-full bg-slate-100" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : activeTab === "Meet the Artisans" ? (
              <div className="grid gap-5 lg:grid-cols-2">
                {filteredArtisans.map((artisan) => (
                  <ArtisanCard key={artisan.name} artisan={artisan} onConnect={setSelectedArtisan} />
                ))}
                {filteredArtisans.length === 0 && (
                  <div className="rounded-[2rem] border border-slate-200/80 bg-slate-50 p-8 text-center text-slate-600">
                    No artisans match that search. Try broadening your filters.
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-sm shadow-slate-200/40">
                <h2 className="text-2xl font-semibold text-slate-950">{activeTab}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  This space is ready for curated volunteer workflow content. For now, explore the artisan network and create connection requests.
                </p>
              </div>
            )}
          </section>

          <ConnectModal
            open={Boolean(selectedArtisan)}
            artisan={selectedArtisan}
            onClose={() => setSelectedArtisan(null)}
            onSend={handleSendRequest}
          />

          {toastMessage ? (
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              className="fixed right-4 top-4 z-50 w-full max-w-sm rounded-[1.75rem] border border-emerald-100/80 bg-white p-4 shadow-2xl shadow-slate-900/10"
            >
              <p className="text-sm font-semibold text-emerald-700">Success</p>
              <p className="mt-2 text-sm text-slate-700">{toastMessage}</p>
            </motion.div>
          ) : null}
        </main>
      </div>
    </div>
  );
}
