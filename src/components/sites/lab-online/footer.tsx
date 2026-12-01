import { FlaskConical, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t-2 border-[#211d35] bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 text-sm font-medium text-[#5b5568]">
          <span className="flex size-7 items-center justify-center rounded-lg border-2 border-[#211d35] bg-[#4f46e5]">
            <FlaskConical className="size-4 text-white" />
          </span>
          Lab Online © 2026 — Nền tảng thực hành Công nghệ cho học sinh
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="mailto:contact@lab-online.vn"
            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#211d35] bg-[#f9f8fc] px-3 py-1.5 text-xs font-bold text-[#211d35] shadow-[2px_2px_0px_#211d35] transition hover:bg-[#f9a8d4]"
          >
            <Mail className="size-3.5" /> Liên hệ giáo viên
          </a>
          <span className="rounded-lg border border-[#211d35] bg-[#f1eefa] px-2.5 py-1.5 font-mono text-[11px] font-bold text-[#211d35]">
            Công nghệ 8 • Kết nối tri thức
          </span>
        </div>
      </div>
    </footer>
  );
}
