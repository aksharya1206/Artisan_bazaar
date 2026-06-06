import DashboardLayout from "../../components/dashboard/DashboardLayout.jsx";
import PageHeader from "../../components/dashboard/PageHeader.jsx";

export default function Settings() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Settings"
        subtitle="Manage notification preferences, account details, and dashboard personalization."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-sm shadow-slate-200/50">
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">Account Settings</p>
          <div className="mt-6 space-y-4">
            {[
              "Notification preferences",
              "Privacy controls",
              "Connected accounts",
            ].map((option) => (
              <button key={option} className="w-full rounded-[1.75rem] border border-slate-200 bg-slate-50 px-5 py-4 text-left text-sm font-semibold text-slate-900 transition hover:border-emerald-300 hover:bg-emerald-50">
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-sm shadow-slate-200/50">
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">Customize Dashboard</p>
          <div className="mt-6 space-y-4">
            {[
              "Dark mode",
              "Compact sidebar",
              "Email summaries",
            ].map((option) => (
              <div key={option} className="flex items-center justify-between rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4">
                <p className="text-sm text-slate-700">{option}</p>
                <button className="rounded-full bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-600">Toggle</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
