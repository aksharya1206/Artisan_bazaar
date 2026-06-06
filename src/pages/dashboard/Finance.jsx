import DashboardLayout from "../../components/dashboard/DashboardLayout.jsx";
import PageHeader from "../../components/dashboard/PageHeader.jsx";
import CampaignCard from "../../components/dashboard/CampaignCard.jsx";

export default function Finance() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Finance Hub"
        subtitle="Track artisan campaigns, funding progress, and operational goals in one place."
      />

      <div className="grid gap-6 xl:grid-cols-[1.07fr,0.93fr]">
        <div className="space-y-6">
          <CampaignCard title="New Kiln for Pottery Collective" raised={75000} target={100000} />
          <CampaignCard title="Sustainable Dyes for Weavers" raised={42000} target={60000} />
        </div>

        <div className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-sm shadow-slate-200/50">
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">Create New Campaign</p>
          <div className="mt-6 space-y-4">
            <label className="block text-sm font-semibold text-slate-700">Purpose</label>
            <select className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100">
              <option>New Collection</option>
              <option>Purchase Equipment</option>
              <option>Expand Workshop</option>
              <option>Raw Materials</option>
            </select>
            <label className="block text-sm font-semibold text-slate-700">Target Amount</label>
            <input className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100" placeholder="₹0.00" />
          </div>
          <button className="mt-8 w-full rounded-full bg-emerald-700 px-6 py-4 text-sm font-semibold text-white transition hover:bg-emerald-600">
            Create Campaign
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
