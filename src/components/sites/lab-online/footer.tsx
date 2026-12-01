import Link from "next/link";
import { FlaskConical } from "lucide-react";

const links = [
  { href: "/bai-hoc", label: "Bài học" },
  { href: "/labs", label: "Bài thực hành" },
  { href: "/about", label: "Giáo viên" },
  { href: "/chuong-trinh-hoc", label: "Chương trình học" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t-2 border-[#211d35] bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-lg border-2 border-[#211d35] bg-[#4f46e5]">
            <FlaskConical className="size-4 text-white" />
          </span>
          <span className="font-extrabold text-[#211d35]">Lab Online</span>
        </Link>

        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-semibold text-[#5b5568]">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-[#211d35]">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
