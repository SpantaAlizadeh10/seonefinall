import type { TeacherComment } from "@/lib/mock-classes";

const typeLabels = {
  praise: "تشویق",
  feedback: "بازخورد",
  reminder: "یادآوری",
};

const typeColors = {
  praise: "bg-emerald-50 text-emerald-700",
  feedback: "bg-blue-50 text-blue-700",
  reminder: "bg-amber-50 text-amber-700",
};

export default function TeacherCommentCard({ comment }: { comment: TeacherComment }) {
  return (
    <section className="mx-4 mt-5">
      <h3 className="text-sm font-bold text-[#1a1a1a] mb-3">آخرین نظر استاد</h3>

      <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-[#1a3a6e] text-white flex items-center justify-center text-sm font-bold shrink-0">
            {comment.teacherAvatar}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="text-sm font-semibold text-[#1a1a1a]">
                {comment.teacher}
              </span>
              <span
                className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${typeColors[comment.type]}`}
              >
                {typeLabels[comment.type]}
              </span>
            </div>
            <p className="text-[11px] text-gray-400 mb-2">{comment.classTitle}</p>
            <p className="text-sm text-gray-600 leading-relaxed">{comment.message}</p>
            <p className="text-[11px] text-gray-400 mt-2">{comment.date}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
