import Link from "next/link";
import {
  BookOpen,
  Sparkles,
  FlaskConical,
  ArrowRight,
  Zap,
  ShieldCheck,
  MousePointerClick,
  Target,
} from "lucide-react";
import { Navbar } from "@/components/sites/lab-online/navbar";
import { Footer } from "@/components/sites/lab-online/footer";
import { Marquee } from "@/components/sites/lab-online/marquee";
import { MagneticLink } from "@/components/sites/lab-online/magnetic-link";
import { lessons } from "@/lib/sites/lab-online/lessons";
import { practices } from "@/lib/sites/lab-online/practices";

const highlights = [
  {
    icon: ShieldCheck,
    title: "Miễn phí, không cần tài khoản",
    desc: "Vào học và thực hành ngay, không phải đăng ký hay đăng nhập.",
  },
  {
    icon: MousePointerClick,
    title: "Học qua mô phỏng tương tác",
    desc: "Kéo thả, nối dây, bấm công tắc — thực hành như trên thiết bị thật.",
  },
  {
    icon: Target,
    title: "Bám sát chương trình GDPT 2018",
    desc: "Nội dung đối chiếu đúng sách giáo khoa Công nghệ hiện hành.",
  },
];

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
          </div>
        </section>

        <section className="border-y-2 border-[#211d35] bg-white">
          <div className="mx-auto grid max-w-5xl gap-6 px-4 py-10 sm:grid-cols-3 sm:px-6">
            {highlights.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#211d35] bg-[#f1eefa]">
                  <Icon className="size-5 text-[#4f46e5]" />
                </span>
                <div>
                  <h3 className="font-extrabold text-[#211d35]">{title}</h3>
                  <p className="mt-0.5 text-sm text-[#5b5568]">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold text-[#211d35] sm:text-3xl">Bắt đầu ngay</h2>
            <p className="mt-2 text-sm text-[#5b5568] sm:text-base">
              Chọn một bài học để đọc lý thuyết, hoặc vào thẳng phòng thực hành để bắt tay vào làm.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <Link
              href={`/bai-hoc/${lesson.slug}`}
              className="group flex h-full flex-col gap-3 rounded-2xl border-2 border-[#211d35] bg-white p-6 shadow-[6px_6px_0px_#211d35] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0px_#211d35]"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border-2 border-[#211d35] bg-[#4f46e5] shadow-[2px_2px_0px_#211d35]">
                  <BookOpen className="size-6 text-white" />
                </span>
                <span className="rounded-full border-2 border-[#211d35] bg-[#f1eefa] px-2 py-0.5 text-[10px] font-black text-[#211d35]">
                  {lesson.subject} • {lesson.grade}
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-[#211d35]">
                Bài {lesson.number}: {lesson.title}
              </h3>
              <p className="flex-1 text-sm leading-relaxed text-[#5b5568]">{lesson.summary}</p>
              <span className="inline-flex items-center gap-1 self-start rounded-xl border-2 border-[#211d35] bg-[#f9f8fc] px-4 py-2 text-sm font-bold text-[#211d35] shadow-[2px_2px_0px_#211d35] transition group-hover:bg-[#f9a8d4]">
                Vào học <ArrowRight className="size-3.5" />
              </span>
            </Link>

            <Link
              href={`/labs/${practice.slug}`}
              className="group flex h-full flex-col gap-3 rounded-2xl border-2 border-[#211d35] bg-white p-6 shadow-[6px_6px_0px_#211d35] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0px_#211d35]"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border-2 border-[#211d35] bg-[#16a34a] shadow-[2px_2px_0px_#211d35]">
                  <Zap className="size-6 text-white" />
                </span>
                <div className="flex flex-wrap items-center justify-end gap-1.5">
                  <span className="rounded-full border-2 border-[#211d35] bg-[#f1eefa] px-2 py-0.5 text-[10px] font-black text-[#211d35]">
                    {practice.subject} • {practice.grade}
                  </span>
                  <span className="rounded-full border-2 border-[#211d35] bg-[#dcfce7] px-2 py-0.5 text-[10px] font-black text-[#211d35]">
                    Đã sẵn sàng
                  </span>
                </div>
              </div>
              <h3 className="text-lg font-extrabold text-[#211d35]">{practice.title}</h3>
              <p className="flex-1 text-sm leading-relaxed text-[#5b5568]">{practice.summary}</p>
              <span className="inline-flex items-center gap-1 self-start rounded-xl border-2 border-[#211d35] bg-[#f9f8fc] px-4 py-2 text-sm font-bold text-[#211d35] shadow-[2px_2px_0px_#211d35] transition group-hover:bg-[#f9a8d4]">
                Vào thực hành <ArrowRight className="size-3.5" />
              </span>
            </Link>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 pb-16 sm:px-6">
          <Marquee />
        </section>
      </main>

      <Footer />
    </div>
  );
}
