import StepPageTemplate from "./StepPageTemplate.jsx";

export default function SellGlobally() {
  return (
    <StepPageTemplate
      title="Sell & Grow Globally"
      subtitle="Reach new customers and expand your brand beyond local markets."
      description="Grow your craft business with global visibility, trusted connections, and reliable commerce tools.">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
        <h3 className="text-xl font-semibold text-slate-900">Global Exposure</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">Access customers across new regions with curated marketplace support.</p>
      </div>
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
        <h3 className="text-xl font-semibold text-slate-900">Brand Growth</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">Build your artisan identity with tools that elevate your story and quality signals.</p>
      </div>
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
        <h3 className="text-xl font-semibold text-slate-900">Customer Trust</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">Showcase reviews, provenance, and community feedback to build confidence.</p>
      </div>
    </StepPageTemplate>
  );
}
