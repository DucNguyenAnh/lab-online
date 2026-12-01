import Link from "next/link";
import { GraduationCap, BookOpen, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/sites/lab-online/navbar";
import { Footer } from "@/components/sites/lab-online/footer";
import { lessons } from "@/lib/sites/lab-online/lessons";

export const metadata = {
  title: "Bài học Công nghệ | Lab Online",
  description:
    "Danh sách bài học lý thuyết môn Công nghệ trên Lab Online: khái niệm, sơ đồ, bảng kí hiệu theo đúng chương trình GDPT 2018.",
};

export default function LessonsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 bg-dot-grid">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <h1 className="flex items-center gap-2.5 text-2xl font-extrabold text-[#211d35] sm:text-3xl">
            <GraduationCap className="size-6" />
            Bài học Công nghệ
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#5b5568] sm:text-base">
            Lý thuyết, sơ đồ và bảng kí hiệu theo từng bài học — giáo viên đang bổ sung thêm bài
            mới mỗi tuần.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {lessons.map((lesson) => (
              <Link
                key={lesson.slug}
                href={`/bai-hoc/${lesson.slug}`}
                className="group flex h-full flex-col rounded-2xl border-2 border-[#211d35] bg-white p-5 shadow-[3px_3px_0px_#211d35] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#211d35]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border-2 border-[#211d35] bg-[#f1eefa] px-2.5 py-1 text-xs font-bold text-[#211d35]">
                    {lesson.subject} • {lesson.grade}
                  </span>
                  <span className="flex size-9 items-center justify-center rounded-lg border-2 border-[#211d35] bg-[#4f46e5]">
                    <BookOpen className="size-4 text-white" />
                  </span>
                </div>
                <h3 className="mt-3 text-[15px] font-extrabold leading-snug text-[#211d35]">
                  Bài {lesson.number}: {lesson.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5b5568]">
                  {lesson.summary}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[#211d35]/10 pt-3 text-xs text-[#5b5568]">
                  <span>{lesson.curriculum}</span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#211d35] opacity-0 transition-opacity group-hover:opacity-100">
                    Vào học <ArrowRight className="size-3.5" />
                  </span>
                </div>
              </Link>
            ))}

            <div className="flex h-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#211d35]/30 bg-white/60 p-5 text-center text-sm text-[#8a8396]">
              Bài học tiếp theo đang được biên soạn.
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
