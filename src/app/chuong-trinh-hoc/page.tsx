import Link from "next/link";
import { ArrowLeft, Sparkles, BookOpen, FlaskConical } from "lucide-react";
import { Navbar } from "@/components/sites/lab-online/navbar";
import { Footer } from "@/components/sites/lab-online/footer";
import { TierDiagram } from "@/components/sites/lab-online/tier-diagram";
import { tiers } from "@/lib/sites/lab-online/curriculum";

export const metadata = {
  title: "Chương trình học | Lab Online",
  description:
    "Lộ trình thực hành môn Công nghệ trên Lab Online: Điện - Điện tử, Cơ khí, Nông nghiệp & Môi trường, Công nghệ thông tin — bám sát chương trình GDPT 2018.",
};

export default function CurriculumPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 bg-dot-grid">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#211d35] bg-white px-3.5 py-1.5 text-sm font-bold text-[#211d35] shadow-[2px_2px_0px_#211d35] transition hover:bg-[#f9f8fc]"
          >
            <ArrowLeft className="size-4" />
            Về trang chủ
          </Link>

          <div className="mt-6 rounded-2xl border-2 border-[#211d35] bg-white p-6 shadow-[4px_4px_0px_#211d35] sm:p-8">
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#211d35] bg-[#e0e7ff] px-3 py-1 text-xs font-bold text-[#211d35]">
              <Sparkles className="size-3.5" />
              CHƯƠNG TRÌNH THỰC HÀNH
            </span>
            <h1 className="mt-4 text-2xl font-extrabold text-[#211d35] sm:text-3xl">
              Cấu Trúc Chương Trình Học
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5b5568] sm:text-base">
              Lộ trình thực hành môn Công nghệ trên Lab Online, chia theo các mạch nội dung
              chính trong chương trình GDPT 2018: Điện – Điện tử, Cơ khí, Nông nghiệp & Môi
              trường và Công nghệ thông tin.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <div className="rounded-xl border-2 border-[#211d35] bg-[#f0fdf4] px-5 py-3 text-center">
                <div className="text-xl font-extrabold text-[#16a34a]">2</div>
                <div className="text-[11px] font-semibold text-[#5b5568]">
                  Dạng sơ đồ: nguyên lí &amp; lắp đặt
                </div>
              </div>
              <div className="rounded-xl border-2 border-[#211d35] bg-[#eef2ff] px-5 py-3 text-center">
                <div className="text-xl font-extrabold text-[#4f46e5]">4</div>
                <div className="text-[11px] font-semibold text-[#5b5568]">
                  Bài thực hành đã sẵn sàng
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[6px_6px_0px_#211d35]">
            <div className="flex items-center justify-between gap-2 bg-[#f2f0f8] px-4 py-2.5">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#ef4444]" />
                  <span className="size-2.5 rounded-full bg-[#f59e0b]" />
                  <span className="size-2.5 rounded-full bg-[#16a34a]" />
                </div>
                <span className="font-mono text-xs font-semibold text-[#5b5568]">
                  chuong-trinh-hoc.svg
                </span>
              </div>
              <span className="hidden items-center gap-1.5 rounded-full border border-[#211d35] bg-white px-2.5 py-1 text-[10px] font-bold text-[#211d35] sm:inline-flex">
                <FlaskConical className="size-3" />
                Cập nhật theo học kì
              </span>
            </div>
            <div className="overflow-x-auto bg-[#f9f8fc] p-4">
              <TierDiagram
                tiers={tiers}
                bannerTitle="Lab Online — Lộ trình thực hành môn Công nghệ"
                bannerBadge="Chương trình GDPT 2018 • Đang mở rộng"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-col flex-wrap gap-3 sm:flex-row">
            <Link
              href="/bai-hoc/bai-8-he-thong-dien-trong-gia-dinh"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-[#211d35] bg-[#4f46e5] px-5 py-3 text-sm font-bold text-[#211d35] shadow-[3px_3px_0px_#211d35] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#211d35]"
            >
              <BookOpen className="size-4" />
              Xem bài học: Hệ thống điện trong gia đình
            </Link>
            <Link
              href="/labs/mach-dien-cau-thang"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-[#211d35] bg-[#16a34a] px-5 py-3 text-sm font-bold text-white shadow-[3px_3px_0px_#211d35] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#211d35]"
            >
              <FlaskConical className="size-4" />
              Vào thực hành: Mạch điện cầu thang
            </Link>
            <Link
              href="/labs/dinh-luat-ohm"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-[#211d35] bg-[#f472b6] px-5 py-3 text-sm font-bold text-[#211d35] shadow-[3px_3px_0px_#211d35] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#211d35]"
            >
              <FlaskConical className="size-4" />
              Vào thực hành: Định luật Ohm
            </Link>
            <Link
              href="/labs/dien-tu-so"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-[#211d35] bg-[#a78bfa] px-5 py-3 text-sm font-bold text-[#211d35] shadow-[3px_3px_0px_#211d35] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#211d35]"
            >
              <FlaskConical className="size-4" />
              Vào thực hành: Điện tử số &amp; Cổng logic
            </Link>
            <Link
              href="/labs/lap-trinh-arduino"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-[#211d35] bg-[#60a5fa] px-5 py-3 text-sm font-bold text-[#211d35] shadow-[3px_3px_0px_#211d35] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#211d35]"
            >
              <FlaskConical className="size-4" />
              Vào thực hành: Lập trình Arduino
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
