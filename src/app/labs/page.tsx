import Link from "next/link";
import { FlaskConical, Zap, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/sites/lab-online/navbar";
import { Footer } from "@/components/sites/lab-online/footer";
import { practices } from "@/lib/sites/lab-online/practices";

export const metadata = {
  title: "Bài thực hành (Mô phỏng) | Lab Online",
  description:
    "Phòng thực hành mô phỏng môn Công nghệ: lắp mạch, nối dây, bật nguồn kiểm tra — trực tiếp trên trình duyệt.",
};

export default function PracticesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 bg-dot-grid">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <h1 className="flex items-center gap-2.5 text-2xl font-extrabold text-[#211d35] sm:text-3xl">
            <FlaskConical className="size-6" />
            Bài thực hành (Mô phỏng)
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#5b5568] sm:text-base">
            Phòng thực hành ảo: tự tay lắp linh kiện, nối dây và cấp nguồn để kiểm tra — không cần
            thiết bị thật, sai cũng không sao, cứ làm lại.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {practices.map((practice) => (
              <Link
                key={practice.slug}
                href={`/labs/${practice.slug}`}
                className="group flex h-full flex-col rounded-2xl border-2 border-[#211d35] bg-white p-5 shadow-[3px_3px_0px_#211d35] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#211d35]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border-2 border-[#211d35] bg-[#f1eefa] px-2.5 py-1 text-xs font-bold text-[#211d35]">
                    {practice.subject} • {practice.grade}
                  </span>
                  <span className="flex size-9 items-center justify-center rounded-lg border-2 border-[#211d35] bg-[#16a34a]">
                    <Zap className="size-4 text-white" />
                  </span>
                </div>
                <h3 className="mt-3 text-[15px] font-extrabold leading-snug text-[#211d35]">
                  {practice.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5b5568]">
                  {practice.summary}
                </p>
                <div className="mt-4 flex items-center justify-end border-t border-[#211d35]/10 pt-3 text-xs text-[#5b5568]">
                  <span className="inline-flex items-center gap-1 font-bold text-[#211d35] opacity-0 transition-opacity group-hover:opacity-100">
                    Vào thực hành <ArrowRight className="size-3.5" />
                  </span>
                </div>
              </Link>
            ))}

            <div className="flex h-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#211d35]/30 bg-white/60 p-5 text-center text-sm text-[#8a8396]">
              Bài thực hành tiếp theo đang được biên soạn.
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
