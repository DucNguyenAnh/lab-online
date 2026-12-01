import { Target, Search, PenLine, Globe2 } from "lucide-react";

const VARIANTS = {
  "muc-tieu": { icon: Target, bg: "bg-[#fef9c3]", iconBg: "bg-[#f9a8d4]", label: "Mục tiêu" },
  "kham-pha": { icon: Search, bg: "bg-[#e0e7ff]", iconBg: "bg-[#4f46e5]", label: "Khám phá" },
  "luyen-tap": { icon: PenLine, bg: "bg-[#fce7f3]", iconBg: "bg-[#ec4899]", label: "Luyện tập" },
  "van-dung": { icon: Globe2, bg: "bg-[#dcfce7]", iconBg: "bg-[#16a34a]", label: "Vận dụng" },
} as const;

export function Callout({
  variant,
  title,
  children,
}: {
  variant: keyof typeof VARIANTS;
  title?: string;
  children: React.ReactNode;
}) {
  const v = VARIANTS[variant];
  const Icon = v.icon;

  return (
    <div className={`rounded-2xl border-2 border-[#211d35] ${v.bg} p-4 shadow-[3px_3px_0px_#211d35] sm:p-5`}>
      <div className="flex items-center gap-2">
        <span className={`flex size-7 items-center justify-center rounded-lg border-2 border-[#211d35] ${v.iconBg}`}>
          <Icon className="size-3.5 text-white" />
        </span>
        <span className="text-sm font-extrabold text-[#211d35]">{title ?? v.label}</span>
      </div>
      <div className="mt-2.5 text-sm leading-relaxed text-[#211d35]">{children}</div>
    </div>
  );
}
