import { getAuth } from "../lib/authClient";
import DashboardLayout from "../components/dashboard/DashboardLayout.jsx";
import PageHeader from "../components/dashboard/PageHeader.jsx";
import StatCard from "../components/dashboard/StatCard.jsx";
import DashboardCard from "../components/dashboard/DashboardCard.jsx";
import { ShoppingBag, Users, Eye, Sparkles } from "lucide-react";

export default function ArtisanDashboard() {
  const { user } = getAuth();
  const roleLabel = user?.role ? `${user.role.charAt(0).toUpperCase()}${user.role.slice(1)}` : "Artisan";

  return (
    <DashboardLayout>
      <PageHeader
        title={`Welcome Back, ${roleLabel} 👋`}
        subtitle="Empowering Your Craft Through Technology"
      />

      <div className="grid gap-6 xl:grid-cols-4">
        <StatCard
          label="Bargain Requests"
          value="0"
          icon={<Sparkles size={20} />}
          accent="bg-emerald-100 text-emerald-700"
        />
        <StatCard
          label="Connection Requests"
          value="0"
          icon={<Users size={20} />}
          accent="bg-emerald-100 text-emerald-700"
        />
        <StatCard
          label="Products Listed"
          value="24"
          icon={<ShoppingBag size={20} />}
          accent="bg-emerald-100 text-emerald-700"
        />
        <StatCard
          label="Marketplace Views"
          value="1.2k"
          icon={<Eye size={20} />}
          accent="bg-emerald-100 text-emerald-700"
        />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.35fr,0.95fr]">
        <DashboardCard
          title="Partner with Volunteers"
          description="Connect with photographers, marketers, designers and digital experts to grow your artisan business."
          action="Find Volunteers"
        />
        <div className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-sm shadow-slate-200/50">
          <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Switch View</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="rounded-full bg-slate-100 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200">
              Volunteer
            </button>
            <button className="rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">
              Customer
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
