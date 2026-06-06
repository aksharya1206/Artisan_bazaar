import DashboardLayout from "../../components/dashboard/DashboardLayout.jsx";
import PageHeader from "../../components/dashboard/PageHeader.jsx";
import ProgressCard from "../../components/dashboard/ProgressCard.jsx";
import CourseCard from "../../components/dashboard/CourseCard.jsx";
import CertificateCard from "../../components/dashboard/CertificateCard.jsx";

export default function Training() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Training Lab"
        subtitle="Build digital skills, track progress, and earn certificates tailored to artisan growth."
      />

      <div className="grid gap-6 xl:grid-cols-[1.05fr,0.95fr]">
        <div className="space-y-6">
          <div className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-sm shadow-slate-200/50">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">Learning Progress</p>
                <h2 className="mt-3 text-2xl font-semibold text-slate-950">Overall completion</h2>
              </div>
              <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">65% Completed</span>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <ProgressCard title="Digital Marketing" progress={72} description="Craft compelling stories for your marketplace." />
              <ProgressCard title="Product Photography" progress={55} description="Create studio-ready visuals for your products." />
            </div>
          </div>

          <div className="grid gap-4">
            <CourseCard title="Digital Marketing" description="Learn how to launch artisan products online." progress={72} status="Continue" />
            <CourseCard title="Product Photography" description="Master visuals that convert shoppers." progress={55} status="Continue" />
            <CourseCard title="E-Commerce" description="Build a sales-ready artisan storefront." progress={34} status="Start" />
            <CourseCard title="Social Media Growth" description="Grow your brand with smart content." progress={18} status="Start" />
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-sm shadow-slate-200/50">
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">Certificates</p>
            <div className="mt-6 grid gap-4">
              <CertificateCard label="Completed Certificates" value="4" tone="positive" />
              <CertificateCard label="In Progress Certificates" value="2" tone="warning" />
              <CertificateCard label="Locked Certificates" value="3" tone="neutral" />
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
