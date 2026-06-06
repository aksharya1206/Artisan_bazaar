import StepPageTemplate from "./StepPageTemplate.jsx";

export default function UploadProducts() {
  return (
    <StepPageTemplate
      title="Showcase Your Products"
      subtitle="Create polished listings that highlight your handmade creations."
      description="Upload product photos, write descriptions, and set pricing to make your work stand out." 
    >
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
        <h3 className="text-xl font-semibold text-slate-900">Product Gallery</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">Future uploads will include intuitive tools for photography and product arrangement.</p>
      </div>
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
        <h3 className="text-xl font-semibold text-slate-900">Smart Pricing</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">Set pricing with guidance so your craft is valued fairly and competitively.</p>
      </div>
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
        <h3 className="text-xl font-semibold text-slate-900">Product Descriptions</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">Write compelling descriptions that tell the story behind each handmade piece.</p>
      </div>
    </StepPageTemplate>
  );
}
