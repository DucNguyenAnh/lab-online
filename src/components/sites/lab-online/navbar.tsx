"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FlaskConical, BookOpen, Zap, GraduationCap, LayoutGrid, Bell, LogIn } from "lucide-react";
import { cn } from "@/lib/utils";
import { lessons } from "@/lib/sites/lab-online/lessons";
import { practices } from "@/lib/sites/lab-online/practices";

const links = [
  { href: "/", label: "Trang chủ", icon: null },
  { href: "/bai-hoc", label: "Bài học", icon: BookOpen, badge: String(lessons.length), color: "text-[#5294ff]" },
  { href: "/labs", label: "Bài thực hành", icon: Zap, badge: String(practices.length), color: "text-[#16a34a]" },
  { href: "/about", label: "Giáo viên", icon: GraduationCap, color: "text-[#f59e0b]" },
  { href: "/chuong-trinh-hoc", label: "Chương trình học", icon: LayoutGrid, color: "text-[#a855f7]" },
];

export function Navbar() {
  const pathname = usePathname();
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-[#151515] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex size-10 items-center justify-center rounded-xl border-2 border-[#151515] bg-[#5294ff] shadow-[2px_2px_0px_#151515] transition group-hover:-translate-y-0.5 group-hover:shadow-[3px_3px_0px_#151515]">
            <FlaskConical className="size-5 text-white" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="flex items-center gap-1.5">
              <span className="text-[17px] font-extrabold text-[#151515]">Lab Online</span>
              <span className="rounded-full border-2 border-[#151515] bg-[#151515] px-1.5 py-0.5 text-[10px] font-black text-[#f4d77c]">
                THCS
              </span>
            </span>
            <span className="mt-0.5 font-mono text-[10px] font-medium text-[#808b96]">
              Nền tảng thực hành Công nghệ
            </span>
          </span>
          <span className="ml-1 hidden items-center gap-1.5 rounded-full border border-[#151515] bg-[#eef2f6] px-2 py-0.5 text-[10px] font-bold text-[#151515] shadow-[1px_1px_0px_#151515] sm:inline-flex">
            <span className="size-1.5 animate-pulse rounded-full bg-[#16a34a]" />
            2450 học sinh đã tham gia
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-1.5 text-sm font-bold text-[#151515] transition",
                  active
                    ? "border-[#151515] bg-[#e7ebf1] shadow-[2px_2px_0px_#151515]"
                    : "border-transparent hover:border-[#151515] hover:bg-[#e7ebf1] hover:shadow-[2px_2px_0px_#151515]"
                )}
              >
                {link.icon && <link.icon className={cn("size-4", link.color)} />}
                {link.label}
                {link.badge && (
                  <span className="absolute -top-1.5 -right-2 inline-flex h-[18px] min-w-[20px] items-center justify-center rounded-full border-2 border-[#151515] bg-[#f4d77c] px-1.5 text-[10px] font-black text-[#151515] shadow-[1px_1px_0px_#151515]">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((v) => !v)}
              className="relative flex size-9 items-center justify-center rounded-xl border-2 border-[#151515] bg-white text-[#151515] shadow-[2px_2px_0px_#151515] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#f4d77c] hover:shadow-[3px_3px_0px_#151515] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#151515]"
              aria-label="Thông báo"
            >
              <Bell className="size-4" />
              <span className="absolute -top-1.5 -right-1.5 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full border-2 border-[#151515] bg-[#f4d77c] px-1 text-[10px] font-black text-[#151515] shadow-[1px_1px_0px_#151515]">
                1
              </span>
            </button>

            {notifOpen && (
              <div className="absolute right-0 z-50 mt-3 w-72 rounded-2xl border-2 border-[#151515] bg-white p-4 shadow-[6px_6px_0px_#151515] sm:w-80">
                <div className="mb-3 flex items-center justify-between border-b-2 border-[#151515]/10 pb-3">
                  <span className="text-sm font-extrabold text-[#151515]">Thông báo</span>
                </div>
                <p className="py-4 text-center text-xs text-[#505a68]">
                  Thực hành mới: Mạch điện cầu thang.
                </p>
              </div>
            )}
          </div>

          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#151515] bg-[#5294ff] px-4 py-2 text-sm font-bold text-[#151515] shadow-[3px_3px_0px_#151515] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#3b82f6] hover:shadow-[4px_4px_0px_#151515] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#151515]"
          >
            <LogIn className="size-4" />
            Đăng nhập
          </button>
        </div>
      </div>
    </header>
  );
}
