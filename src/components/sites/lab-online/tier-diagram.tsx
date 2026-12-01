import {
  Zap,
  Wrench,
  Leaf,
  Cpu,
  Package,
  CircleCheck,
  GraduationCap,
  Palette,
} from "lucide-react";
import type { Tier, TierBlock } from "@/lib/sites/lab-online/curriculum";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  bolt: Zap,
  tool: Wrench,
  leaf: Leaf,
  cpu: Cpu,
  check: CircleCheck,
  palette: Palette,
};

function Block({ block }: { block: TierBlock }) {
  const toneClass =
    block.tone === "highlight"
      ? "bg-[#fefce8] border-[#f9a8d4]"
      : block.tone === "stat"
        ? "bg-[#f0fdf4] border-[#16a34a]/30"
        : "bg-[#f9f8fc] border-[#211d35]/10";

  return (
    <div className={`rounded-lg border px-2.5 py-2 ${toneClass}`}>
      <div className="text-[10px] font-extrabold tracking-wide text-[#211d35] uppercase">
        {block.label}
      </div>
      <ul className="mt-1 space-y-0.5">
        {block.items.map((item) => (
          <li key={item} className="text-[10.5px] leading-snug text-[#5b5568]">
            • {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TierDiagram({
  tiers,
  bannerTitle,
  bannerBadge,
}: {
  tiers: Tier[];
  bannerTitle: string;
  bannerBadge: string;
}) {
  return (
    <div className="min-w-[1000px] rounded-2xl border-2 border-[#211d35] bg-white p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-[#211d35] bg-[#211d35] px-4 py-2.5">
        <span className="flex items-center gap-2 text-sm font-extrabold text-white">
          <GraduationCap className="size-4 shrink-0 text-[#4f46e5]" />
          {bannerTitle}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-bold text-white">
          <span className="size-1.5 rounded-full bg-[#16a34a]" />
          {bannerBadge}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {tiers.map((tier) => (
          <div key={tier.title} className="flex flex-col gap-3">
            <div
              className={`rounded-lg border-2 border-[#211d35] ${tier.headerBg} px-2.5 py-1.5 text-center text-[11px] font-black tracking-wide text-[#211d35]`}
            >
              {tier.title}
            </div>

            {tier.boxes.map((box) => {
              const Icon = ICONS[box.icon] ?? Package;
              return (
                <div
                  key={box.title}
                  className="rounded-xl border-2 border-[#211d35] bg-white p-2.5 shadow-[2px_2px_0px_#211d35]"
                >
                  <div className="mb-2 flex items-center gap-2">
                    <span
                      className={`flex size-7 shrink-0 items-center justify-center rounded-lg border border-[#211d35] ${box.iconBg}`}
                    >
                      <Icon className="size-3.5 text-white" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-[11px] font-extrabold text-[#211d35]">
                        {box.title}
                      </div>
                      <div className="truncate font-mono text-[9.5px] text-[#8a8396]">
                        {box.subtitle}
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    {box.blocks.map((block) => (
                      <Block key={block.label} block={block} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
