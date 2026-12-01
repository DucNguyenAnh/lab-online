import { FlaskConical, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t-2 border-[#151515] bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 text-sm font-medium text-[#505a68]">
          <span className="flex size-7 items-center justify-center rounded-lg border-2 border-[#151515] bg-[#5294ff]">
            <FlaskConical className="size-4 text-white" />
          </span>
          Lab Online © 2026 — Nền tảng thực hành Công nghệ cho học sinh
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="mailto:contact@lab-online.vn"
            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#151515] bg-[#f8fafc] px-3 py-1.5 text-xs font-bold text-[#151515] shadow-[2px_2px_0px_#151515] transition hover:bg-[#f4d77c]"
          >
            <Mail className="size-3.5" /> Liên hệ giáo viên
          </a>
          <span className="rounded-lg border border-[#151515] bg-[#eef2f6] px-2.5 py-1.5 font-mono text-[11px] font-bold text-[#151515]">
            Công nghệ 8 • Kết nối tri thức
          </span>
        </div>
      </div>
    </footer>
  );
}
