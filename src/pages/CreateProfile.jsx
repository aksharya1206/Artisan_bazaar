import StepPageTemplate from "./StepPageTemplate.jsx";

export default function CreateProfile() {
  return (
    <StepPageTemplate
      title="Create Your Artisan Profile"
      subtitle="Build a digital presence that honors your craft."
      description="Tell your story, define your craft category, and start building a polished profile for your handmade business."
    >
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
        <h3 className="text-xl font-semibold text-slate-900">Profile Builder</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">Create a professional artisan showcase with visuals, biography, and craft values.</p>
      </div>
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
        <h3 className="text-xl font-semibold text-slate-900">Category Setup</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">Select the right craft categories so customers can find your work with ease.</p>
      </div>
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
        <h3 className="text-xl font-semibold text-slate-900">Storytelling Tools</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">Future tools will help you frame your origin story and the meaning behind each product.</p>
      </div>
    </StepPageTemplate>
  );
}
