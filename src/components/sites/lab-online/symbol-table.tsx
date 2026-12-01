import {
  Gauge,
  Minus,
  X,
  Dot,
  Bell,
  Fan,
  ToggleLeft,
  ToggleRight,
  Zap,
  Shield,
  Plug,
  Lightbulb,
  PlugZap,
  Snowflake,
} from "lucide-react";
import type { ElectricalSymbol } from "@/lib/sites/lab-online/electrical-symbols";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  gauge: Gauge,
  minus: Minus,
  x: X,
  dot: Dot,
  bell: Bell,
  fan: Fan,
  "toggle-left": ToggleLeft,
  "toggle-right": ToggleRight,
  zap: Zap,
  shield: Shield,
  plug: Plug,
  lightbulb: Lightbulb,
  "plug-zap": PlugZap,
  snowflake: Snowflake,
};

export function SymbolTable({ symbols }: { symbols: ElectricalSymbol[] }) {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
      {symbols.map((s) => {
        const Icon = ICONS[s.icon] ?? Minus;
        return (
          <div
            key={s.name}
            className="flex items-center gap-2.5 rounded-xl border-2 border-[#151515] bg-white px-3 py-2.5 shadow-[2px_2px_0px_#151515]"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#151515] bg-[#eef2f6] text-[#151515]">
              <Icon className="size-4" />
            </span>
            <span className="text-xs font-bold leading-tight text-[#151515]">{s.name}</span>
          </div>
        );
      })}
    </div>
  );
}
