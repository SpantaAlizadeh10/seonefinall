import Link from "next/link";

type Action = {
  label: string;
  href: string;
  color: string;
};

const actionIcons: Record<string, React.ReactNode> = {
  "کلاس‌ها": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  "تکالیف": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  ),
  "هوش مصنوعی": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2a4 4 0 0 1 4 4c0 1.5-.8 2.8-2 3.4V11h3a3 3 0 0 1 3 3v1h-2v3h-2v-3H9v3H7v-3H5v-1a3 3 0 0 1 3-3h3V9.4A4 4 0 0 1 12 2z" />
    </svg>
  ),
  "پیشرفت": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 20V10" />
      <path d="M12 20V4" />
      <path d="M6 20v-6" />
    </svg>
  ),
};

export default function QuickActions({ actions }: { actions: Action[] }) {
  return (
    <section className="px-4 mt-5">
      <h2 className="text-sm font-bold text-[#1a1a1a] mb-3">دسترسی سریع</h2>
      <div className="grid grid-cols-4 gap-2">
        {actions.map((action) => (
          <Link
            key={action.label}
            href={action.href}
            className="flex flex-col items-center gap-2 py-3 rounded-xl hover:bg-gray-50 transition-colors group"
          >
            <div
              className="w-11 h-11 rounded-2xl flex items-center justify-center text-white transition-transform group-active:scale-95"
              style={{ backgroundColor: action.color }}
            >
              {actionIcons[action.label]}
            </div>
            <span className="text-[10px] font-medium text-gray-500 text-center leading-tight">
              {action.label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
