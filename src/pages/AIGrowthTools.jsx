import StepPageTemplate from "./StepPageTemplate.jsx";

export default function AIGrowthTools() {
  return (
    <StepPageTemplate
      title="Use AI Growth Tools"
      subtitle="Boost your listings and social reach with creative AI assistance."
      description="Generate product descriptions, social media posts, and enhanced images that reflect your craft.">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
        <h3 className="text-xl font-semibold text-slate-900">Copy Assistance</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">Get AI-powered text for product details, captions, and storytelling.</p>
      </div>
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
        <h3 className="text-xl font-semibold text-slate-900">Image Enhancements</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">Future tools will help improve visual presentation for every artisan product.</p>
      </div>
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
        <h3 className="text-xl font-semibold text-slate-900">Campaign Ideas</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">Discover suggested marketing themes and social strategies for your craft brand.</p>
      </div>
    </StepPageTemplate>
  );
}
