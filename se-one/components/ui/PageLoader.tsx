export function PageLoader() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="w-8 h-8 border-3 border-[#1a3a6e]/20 border-t-[#1a3a6e] rounded-full animate-spin" />
    </div>
  );
}

export function ApiBanner({ message, source }: { message?: string | null; source?: "api" | "mock" }) {
  if (!message && source !== "mock") return null;

  return (
    <div className="mx-4 mt-2 px-3 py-2 rounded-xl bg-amber-50 border border-amber-100 text-[11px] text-amber-700">
      {message ?? "حالت offline — داده mock"}
    </div>
  );
}
