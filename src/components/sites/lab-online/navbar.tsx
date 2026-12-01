"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FlaskConical, BookOpen, Zap, GraduationCap, LayoutGrid, Bell, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { lessons } from "@/lib/sites/lab-online/lessons";
import { practices } from "@/lib/sites/lab-online/practices";

const links = [
  { href: "/", label: "Trang chủ", icon: null },
  { href: "/bai-hoc", label: "Bài học", icon: BookOpen, badge: String(lessons.length), color: "text-[#4f46e5]" },
  { href: "/labs", label: "Bài thực hành", icon: Zap, badge: String(practices.length), color: "text-[#16a34a]" },
  { href: "/about", label: "Giáo viên", icon: GraduationCap, color: "text-[#f59e0b]" },
  { href: "/chuong-trinh-hoc", label: "Chương trình học", icon: LayoutGrid, color: "text-[#a855f7]" },
];

export function Navbar() {
  const pathname = usePathname();
  const [notifOpen, setNotifOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-[#211d35] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex min-w-0 items-center gap-2.5" onClick={() => setMenuOpen(false)}>
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border-2 border-[#211d35] bg-[#4f46e5] shadow-[2px_2px_0px_#211d35] transition group-hover:-translate-y-0.5 group-hover:shadow-[3px_3px_0px_#211d35] sm:size-10">
            <FlaskConical className="size-4 text-white sm:size-5" />
          </span>
          <span className="flex min-w-0 flex-col leading-none">
            <span className="flex items-center gap-1.5">
              <span className="text-[15px] font-extrabold text-[#211d35] sm:text-[17px]">Lab Online</span>
              <span className="rounded-full border-2 border-[#211d35] bg-[#211d35] px-1.5 py-0.5 text-[10px] font-black text-[#f9a8d4]">
                THCS
              </span>
            </span>
            <span className="mt-0.5 hidden truncate font-mono text-[10px] font-medium text-[#8a8396] sm:block">
              Nền tảng thực hành Công nghệ
            </span>
          </span>
          <span className="ml-1 hidden items-center gap-1.5 rounded-full border border-[#211d35] bg-[#f1eefa] px-2 py-0.5 text-[10px] font-bold text-[#211d35] shadow-[1px_1px_0px_#211d35] lg:inline-flex">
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
                  "relative flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-1.5 text-sm font-bold text-[#211d35] transition",
                  active
                    ? "border-[#211d35] bg-[#ece9f7] shadow-[2px_2px_0px_#211d35]"
                    : "border-transparent hover:border-[#211d35] hover:bg-[#ece9f7] hover:shadow-[2px_2px_0px_#211d35]"
                )}
              >
                {link.icon && <link.icon className={cn("size-4", link.color)} />}
                {link.label}
                {link.badge && (
                  <span className="absolute -top-1.5 -right-2 inline-flex h-[18px] min-w-[20px] items-center justify-center rounded-full border-2 border-[#211d35] bg-[#f9a8d4] px-1.5 text-[10px] font-black text-[#211d35] shadow-[1px_1px_0px_#211d35]">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setNotifOpen((v) => !v);
                setMenuOpen(false);
              }}
              className="relative flex size-9 items-center justify-center rounded-xl border-2 border-[#211d35] bg-white text-[#211d35] shadow-[2px_2px_0px_#211d35] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#f9a8d4] hover:shadow-[3px_3px_0px_#211d35] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#211d35]"
              aria-label="Thông báo"
            >
              <Bell className="size-4" />
              <span className="absolute -top-1.5 -right-1.5 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full border-2 border-[#211d35] bg-[#f9a8d4] px-1 text-[10px] font-black text-[#211d35] shadow-[1px_1px_0px_#211d35]">
                1
              </span>
            </button>

            {notifOpen && (
              <div className="absolute right-0 z-50 mt-3 w-72 rounded-2xl border-2 border-[#211d35] bg-white p-4 shadow-[6px_6px_0px_#211d35] sm:w-80">
                <div className="mb-3 flex items-center justify-between border-b-2 border-[#211d35]/10 pb-3">
                  <span className="text-sm font-extrabold text-[#211d35]">Thông báo</span>
                </div>
                <p className="py-4 text-center text-xs text-[#5b5568]">
                  Thực hành mới: Mạch điện cầu thang.
                </p>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setMenuOpen((v) => !v);
              setNotifOpen(false);
            }}
            aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={menuOpen}
            className="flex size-9 items-center justify-center rounded-xl border-2 border-[#211d35] bg-white text-[#211d35] shadow-[2px_2px_0px_#211d35] transition hover:bg-[#f1eefa] md:hidden"
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t-2 border-[#211d35] bg-white px-4 py-3 md:hidden">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "relative flex items-center gap-2 rounded-xl border-2 px-3.5 py-2.5 text-sm font-bold text-[#211d35]",
                  active ? "border-[#211d35] bg-[#ece9f7]" : "border-transparent hover:bg-[#f1eefa]"
                )}
              >
                {link.icon && <link.icon className={cn("size-4", link.color)} />}
                {link.label}
                {link.badge && (
                  <span className="ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-[#211d35] bg-[#f9a8d4] px-1.5 text-[10px] font-black text-[#211d35]">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
