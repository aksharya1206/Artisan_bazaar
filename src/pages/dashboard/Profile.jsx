import DashboardLayout from "../../components/dashboard/DashboardLayout.jsx";
import PageHeader from "../../components/dashboard/PageHeader.jsx";

export default function Profile() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Profile"
        subtitle="Update your artisan profile information, craft story, and public details."
      />

      <div className="space-y-6 rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-sm shadow-slate-200/50">
        <div className="grid gap-6 lg:grid-cols-2">
          {[
            { label: "Full Name", value: "Asha Singh" },
            { label: "Location", value: "Rajasthan, India" },
            { label: "Craft Category", value: "Pottery" },
            { label: "Short Bio", value: "I design heritage pottery with modern finishes for global homes." },
          ].map((field) => (
            <div key={field.label} className="space-y-2">
              <p className="text-sm font-semibold text-slate-700">{field.label}</p>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-900">{field.value}</div>
            </div>
          ))}
        </div>
        <button className="rounded-full bg-emerald-700 px-6 py-4 text-sm font-semibold text-white transition hover:bg-emerald-600">
          Edit Profile
        </button>
      </div>
    </DashboardLayout>
  );
}
