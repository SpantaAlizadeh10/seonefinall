import type { PendingTask } from "@/lib/mock-classes";

export default function PendingTasks({ tasks }: { tasks: PendingTask[] }) {
  if (tasks.length === 0) return null;

  return (
    <section className="mx-4 mt-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold text-[#1a1a1a]">تکالیف در انتظار</h3>
        <span className="text-[11px] text-gray-400">{tasks.length} مورد</span>
      </div>

      <div className="space-y-2">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center gap-3 rounded-xl border border-gray-100 px-3.5 py-3 hover:bg-gray-50/80 transition-colors"
          >
            <div
              className={`w-2 h-2 rounded-full shrink-0 ${
                task.urgent ? "bg-red-400" : "bg-gray-300"
              }`}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[#1a1a1a] truncate">
                {task.title}
              </p>
              <p className="text-[11px] text-gray-400">
                {task.classTitle} · مهلت: {task.dueDate}
              </p>
            </div>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#9ca3af"
              strokeWidth="2"
              className="shrink-0 rotate-180"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </div>
        ))}
      </div>
    </section>
  );
}
