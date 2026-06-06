export default function QRCodeSection({ data }) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
      <p className="text-sm text-slate-500">Verification QR</p>
      <div className="mt-3 flex items-center gap-4">
        <div className="h-24 w-24 rounded-md bg-slate-100 p-3 text-center text-slate-500">QR</div>
        <div>
          {data ? (
            <>
              <p className="text-sm font-medium text-slate-900">ID: {data.id}</p>
              <p className="text-xs text-slate-500">Issued: {data.issueDate}</p>
            </>
          ) : (
            <p className="text-sm text-slate-500">No certificate minted yet. QR will appear here after issuance.</p>
          )}
        </div>
      </div>
    </div>
  );
}
