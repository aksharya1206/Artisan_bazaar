import StepPageTemplate from "./StepPageTemplate.jsx";

export default function CommunitySupport() {
  return (
    <StepPageTemplate
      title="Get Community Support"
      subtitle="Connect with volunteers, photographers, marketers, and designers."
      description="Build a support network around your craft with the right specialists and collaborators.">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
        <h3 className="text-xl font-semibold text-slate-900">Volunteer Match</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">Find creative helpers who understand artisan goals and community values.</p>
      </div>
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
        <h3 className="text-xl font-semibold text-slate-900">Collaboration Tools</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">Coordinate with photographers, designers, and social experts to polish your offerings.</p>
      </div>
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
        <h3 className="text-xl font-semibold text-slate-900">Community Events</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">Share and learn through mentor sessions, workshops, and artisan showcases.</p>
      </div>
    </StepPageTemplate>
  );
}
