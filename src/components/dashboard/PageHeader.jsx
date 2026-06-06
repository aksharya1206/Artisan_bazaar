export default function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="mb-8 flex flex-col gap-5 rounded-[2rem] border border-slate-200/70 bg-white/90 px-6 py-6 shadow-sm shadow-slate-200/40 sm:px-8">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">{title}</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-950 sm:text-4xl">{subtitle}</h1>
      </div>
      {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
    </div>
  );
}
