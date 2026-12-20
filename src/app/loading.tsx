export default function GlobalLoading() {
  return (
    <div className="min-h-[65vh] bg-[#F8FAFC] flex items-center justify-center px-4">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 rounded-full border-2 border-[#E4E7EC] border-t-[#2563EB] animate-spin" />
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#667085]">
          Loading SR SOLUTIONS...
        </p>
      </div>
    </div>
  );
}
