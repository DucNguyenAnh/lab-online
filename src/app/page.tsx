import Link from "next/link";
import { BookOpen, Sparkles, Layers, FlaskConical, ArrowRight, Zap } from "lucide-react";
import { Navbar } from "@/components/sites/lab-online/navbar";
import { Footer } from "@/components/sites/lab-online/footer";
import { Marquee } from "@/components/sites/lab-online/marquee";
import { MagneticLink } from "@/components/sites/lab-online/magnetic-link";
import { lessons } from "@/lib/sites/lab-online/lessons";
import { practices } from "@/lib/sites/lab-online/practices";

export default function Home() {
  const lesson = lessons[0];
  const practice = practices[0];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="bg-dot-grid">
          <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 sm:py-24">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#211d35] bg-[#fef3c7] px-4 py-1.5 text-xs font-bold text-[#211d35] shadow-[2px_2px_0px_#211d35]">
              <Sparkles className="size-3.5" />
              Nền tảng bài học &amp; thực hành Công nghệ dành cho học sinh
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-[#211d35] sm:text-6xl">
              Học Công Nghệ qua
              <br />
              <span className="relative inline-block rotate-[-1deg] rounded-xl border-2 border-[#211d35] bg-[#f9a8d4] px-4 py-1 shadow-[4px_4px_0px_#211d35]">
                Thực Hành Trực Tuyến
              </span>
            </h1>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <MagneticLink
                href="/bai-hoc"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-[#211d35] bg-[#4f46e5] px-5 py-3 text-sm font-bold text-[#211d35] shadow-[3px_3px_0px_#211d35] transition hover:bg-[#4338ca] hover:shadow-[4px_4px_0px_#211d35] active:shadow-[1px_1px_0px_#211d35]"
              >
                <BookOpen className="size-4" />
                Xem bài học
                <ArrowRight className="size-4" />
              </MagneticLink>
              <MagneticLink
                href="/labs"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-[#211d35] bg-white px-5 py-3 text-sm font-bold text-[#211d35] shadow-[3px_3px_0px_#211d35] transition hover:bg-[#f9f8fc] hover:shadow-[4px_4px_0px_#211d35] active:shadow-[1px_1px_0px_#211d35]"
              >
                <FlaskConical className="size-4 text-[#16a34a]" />
                Vào thực hành
              </MagneticLink>
            </div>

            <div className="mx-auto mt-10 h-px w-full max-w-3xl bg-[#211d35]/10" />

            <div className="mt-8">
              <Marquee />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex items-start gap-3">
              <BookOpen className="mt-0.5 size-6 text-[#211d35]" />
              <div className="text-left">
                <h2 className="text-xl font-extrabold text-[#211d35] sm:text-2xl">
                  Bài học mới nhất
                </h2>
                <p className="mt-1 text-sm text-[#5b5568]">Lý thuyết, sơ đồ và bảng kí hiệu</p>
              </div>
            </div>
            <Link
              href="/bai-hoc"
              className="inline-flex items-center gap-1 text-sm font-bold text-[#211d35] hover:underline"
            >
              Xem tất cả bài học <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <Link
            href={`/bai-hoc/${lesson.slug}`}
            className="group mt-6 flex flex-col gap-4 rounded-2xl border-2 border-[#211d35] bg-white p-6 shadow-[6px_6px_0px_#211d35] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0px_#211d35] sm:flex-row sm:items-center"
          >
            <span className="flex size-14 shrink-0 items-center justify-center rounded-xl border-2 border-[#211d35] bg-[#4f46e5] shadow-[2px_2px_0px_#211d35]">
              <BookOpen className="size-7 text-white" />
            </span>
            <div className="flex-1">
              <span className="rounded-full border-2 border-[#211d35] bg-[#f1eefa] px-2 py-0.5 text-[10px] font-black text-[#211d35]">
                {lesson.subject} • {lesson.grade}
              </span>
              <h3 className="mt-2 text-lg font-extrabold text-[#211d35]">
                Bài {lesson.number}: {lesson.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#5b5568]">{lesson.summary}</p>
            </div>
            <span className="inline-flex items-center gap-1 self-start rounded-xl border-2 border-[#211d35] bg-[#f9f8fc] px-4 py-2 text-sm font-bold text-[#211d35] shadow-[2px_2px_0px_#211d35] transition group-hover:bg-[#f9a8d4] sm:self-center">
              Vào học <ArrowRight className="size-3.5" />
            </span>
          </Link>

          <div className="mt-14 flex flex-wrap items-end justify-between gap-3">
            <div className="flex items-start gap-3">
              <Layers className="mt-0.5 size-6 text-[#211d35]" />
              <div className="text-left">
                <h2 className="text-xl font-extrabold text-[#211d35] sm:text-2xl">
                  Bài thực hành nổi bật
                </h2>
                <p className="mt-1 text-sm text-[#5b5568]">
                  Lắp mạch, nối dây, cấp nguồn — mô phỏng ngay trên trình duyệt
                </p>
              </div>
            </div>
            <Link
              href="/labs"
              className="inline-flex items-center gap-1 text-sm font-bold text-[#211d35] hover:underline"
            >
              Xem tất cả bài thực hành <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <Link
            href={`/labs/${practice.slug}`}
            className="group mt-6 flex flex-col gap-4 rounded-2xl border-2 border-[#211d35] bg-white p-6 shadow-[6px_6px_0px_#211d35] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0px_#211d35] sm:flex-row sm:items-center"
          >
            <span className="flex size-14 shrink-0 items-center justify-center rounded-xl border-2 border-[#211d35] bg-[#16a34a] shadow-[2px_2px_0px_#211d35]">
              <Zap className="size-7 text-white" />
            </span>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border-2 border-[#211d35] bg-[#f1eefa] px-2 py-0.5 text-[10px] font-black text-[#211d35]">
                  {practice.subject} • {practice.grade}
                </span>
                <span className="rounded-full border-2 border-[#211d35] bg-[#dcfce7] px-2 py-0.5 text-[10px] font-black text-[#211d35]">
                  Đã sẵn sàng
                </span>
              </div>
              <h3 className="mt-2 text-lg font-extrabold text-[#211d35]">{practice.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#5b5568]">{practice.summary}</p>
            </div>
            <span className="inline-flex items-center gap-1 self-start rounded-xl border-2 border-[#211d35] bg-[#f9f8fc] px-4 py-2 text-sm font-bold text-[#211d35] shadow-[2px_2px_0px_#211d35] transition group-hover:bg-[#f9a8d4] sm:self-center">
              Vào thực hành <ArrowRight className="size-3.5" />
            </span>
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
