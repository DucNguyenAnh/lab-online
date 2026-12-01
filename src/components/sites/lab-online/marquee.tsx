import { Pencil, BookOpen } from "lucide-react";

const ITEMS = [
  { icon: Pencil, label: "MỞ VỞ RA MÀ HỌC BÀI ĐI CÁC EM ƠI" },
  { icon: BookOpen, label: "BẮT ĐẦU HỌC" },
];

function Segment() {
  return (
    <div className="flex shrink-0 items-center gap-10 px-5">
      {ITEMS.map(({ icon: Icon, label }) => (
        <span
          key={label}
          className="flex items-center gap-2.5 text-sm font-extrabold tracking-wide text-[#151515] sm:text-base"
        >
          <Icon className="size-4 shrink-0" />
          {label}
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div className="overflow-hidden rounded-xl border-2 border-[#151515] bg-[#f4d77c] shadow-[4px_4px_0px_#151515]">
      <div className="flex animate-[marquee_18s_linear_infinite] py-3">
        <Segment />
        <Segment />
        <Segment />
        <Segment />
      </div>
    </div>
  );
}
