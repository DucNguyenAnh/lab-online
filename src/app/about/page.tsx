import Link from "next/link";
import { ArrowLeft, Sparkles, CircleDot, Award, GraduationCap } from "lucide-react";
import { Navbar } from "@/components/sites/lab-online/navbar";
import { Footer } from "@/components/sites/lab-online/footer";

export const metadata = {
  title: "Giáo viên phụ trách | Lab Online",
  description: "Thông tin giáo viên phụ trách xây dựng nội dung và bài thực hành trên Lab Online.",
};

const badges = [
  { icon: Sparkles, label: "Giáo viên Công nghệ", tone: "bg-[#fef3c7]" },
  { icon: null, label: "Thiết kế bài thực hành", tone: "bg-[#f1eefa]" },
  { icon: CircleDot, label: "Phụ trách nội dung Lab Online", tone: "bg-[#dcfce7]" },
];

const focusAreas = [
  "Công nghệ - Điện tử 12 — Hệ thống điện trong gia đình",
  "Thiết kế sơ đồ nguyên lí & sơ đồ lắp đặt",
  "Xây dựng bài thực hành trực tuyến cho học sinh",
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 bg-dot-grid">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#211d35] bg-white px-3.5 py-1.5 text-sm font-bold text-[#211d35] shadow-[2px_2px_0px_#211d35] transition hover:bg-[#f9f8fc]"
            >
              <ArrowLeft className="size-4" />
              Về trang chủ
            </Link>
            <span className="font-mono text-xs font-semibold text-[#8a8396]">
              Giáo viên phụ trách
            </span>
          </div>

          <div className="mt-6 flex flex-col items-start gap-6 rounded-2xl border-2 border-[#211d35] bg-white p-6 shadow-[6px_6px_0px_#211d35] sm:flex-row sm:p-8">
            <div className="mx-auto shrink-0 sm:mx-0">
              <div className="flex size-28 items-center justify-center rounded-2xl border-2 border-[#211d35] bg-[#f1eefa] text-3xl font-black text-[#211d35]">
                PS
              </div>
            </div>

            <div className="text-center sm:text-left">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                {badges.map((b) => (
                  <span
                    key={b.label}
                    className={`inline-flex items-center gap-1.5 rounded-full border-2 border-[#211d35] px-2.5 py-1 text-[11px] font-bold text-[#211d35] ${b.tone}`}
                  >
                    {b.icon && <b.icon className="size-3.5" />}
                    {b.label}
                  </span>
                ))}
              </div>

              <h1 className="mt-4 text-3xl font-black tracking-tight text-[#211d35] sm:text-4xl">
                PHẠM THỊ TUYẾT SƯƠNG
              </h1>
              <p className="mt-1 text-lg font-bold text-[#4f46e5]">Giáo viên Công nghệ</p>

              <div className="mt-3 inline-flex items-center gap-2 rounded-xl border-2 border-[#211d35] bg-white px-3.5 py-2 text-xs font-semibold text-[#211d35]">
                <GraduationCap className="size-4 shrink-0 text-[#f59e0b]" />
                Trường THPT Hoàng Diệu – Thành phố Đà Nẵng
              </div>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5b5568]">
                Phụ trách xây dựng nội dung và bài thực hành cho Lab Online, đồng hành cùng học
                sinh trong các giờ học Công nghệ — từ lý thuyết đến sơ đồ ứng dụng thực tế.
              </p>
            </div>
          </div>

          <div className="mt-12 flex items-center gap-2 text-xs font-bold tracking-wide text-[#f59e0b] uppercase">
            <Award className="size-4" />
            Phụ trách chuyên môn
          </div>
          <h2 className="mt-1 text-2xl font-extrabold text-[#211d35] sm:text-3xl">
            Lĩnh vực giảng dạy
          </h2>

          <div className="mt-6 flex flex-wrap gap-3">
            {focusAreas.map((area) => (
              <span
                key={area}
                className="rounded-xl border-2 border-[#211d35] bg-white px-4 py-2.5 text-sm font-semibold text-[#211d35] shadow-[2px_2px_0px_#211d35]"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
