export default function HeritageStoryCard({ story }) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
      <p className="text-sm uppercase tracking-[0.25em] text-emerald-700/90">Heritage Story</p>
      {story ? (
        <div className="mt-3 text-sm text-slate-700">{story}</div>
      ) : (
        <div className="mt-3 text-sm text-slate-500">No story generated yet. Use "Generate Heritage Story" to create a sample narrative for your certificate.</div>
      )}
    </div>
  );
}
