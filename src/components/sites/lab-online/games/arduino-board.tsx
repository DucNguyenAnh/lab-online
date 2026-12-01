"use client";

import { Cpu, Lightbulb, Radar, Volume2 } from "lucide-react";
import type { ArduinoScenario, BoardComponent } from "@/lib/sites/lab-online/arduino-scenarios";
import { cn } from "@/lib/utils";

function ledBrightness(raw: number | undefined): number {
  if (!raw) return 0;
  return raw > 1 ? Math.min(1, raw / 255) : Math.min(1, raw);
}

function LedComponent({ comp, value }: { comp: BoardComponent; value: number | undefined }) {
  const brightness = ledBrightness(value);
  const on = brightness > 0.03;
  const color = comp.color ?? "#f59e0b";

  return (
    <div className="flex items-center gap-2.5">
      <span
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-[#211d35] bg-white shadow-[2px_2px_0px_#211d35] transition"
        )}
        style={
          on
            ? {
                backgroundColor: color,
                boxShadow: `2px 2px 0px #211d35, 0 0 ${8 + brightness * 20}px ${2 + brightness * 10}px ${color}99`,
                opacity: 0.55 + brightness * 0.45,
              }
            : undefined
        }
      >
        <Lightbulb className={cn("size-5", on ? "text-white" : "text-[#c8c2d6]")} />
      </span>
      <div className="min-w-0">
        <p className="truncate text-xs font-bold text-[#211d35]">{comp.label}</p>
        <p className="text-[10px] font-semibold text-[#8a8396]">
          {on ? `Đang sáng${brightness < 0.95 ? ` (${Math.round(brightness * 100)}%)` : ""}` : "Đang tắt"}
        </p>
      </div>
    </div>
  );
}

function ButtonComponent({
  comp,
  value,
  onToggle,
  icon,
  activeLabel,
  idleLabel,
}: {
  comp: BoardComponent;
  value: number;
  onToggle: () => void;
  icon: React.ComponentType<{ className?: string }>;
  activeLabel: string;
  idleLabel: string;
}) {
  const Icon = icon;
  const active = value === 1;
  return (
    <div className="flex items-center gap-2.5">
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={active}
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-[#211d35] shadow-[2px_2px_0px_#211d35] transition active:translate-y-0.5 active:shadow-[1px_1px_0px_#211d35]",
          active ? "bg-[#4f46e5]" : "bg-white hover:bg-[#f9f8fc]"
        )}
      >
        <Icon className={cn("size-5", active ? "text-white" : "text-[#5b5568]")} />
      </button>
      <div className="min-w-0">
        <p className="truncate text-xs font-bold text-[#211d35]">{comp.label}</p>
        <button
          type="button"
          onClick={onToggle}
          className="text-[10px] font-black text-[#4f46e5] underline decoration-dotted underline-offset-2"
        >
          {active ? activeLabel : idleLabel}
        </button>
      </div>
    </div>
  );
}

export function ArduinoBoard({
  scenario,
  pinValues,
  onToggleInput,
}: {
  scenario: ArduinoScenario;
  pinValues: Record<number, number>;
  onToggleInput: (pin: number) => void;
}) {
  return (
    <div className="rounded-xl border-2 border-[#211d35] bg-[#f6f5fb] p-4">
      <div className="flex items-center gap-3">
        <div className="flex h-20 w-28 shrink-0 flex-col items-center justify-center gap-1 rounded-xl border-2 border-[#211d35] bg-[#2563eb] shadow-[3px_3px_0px_#211d35]">
          <Cpu className="size-6 text-white" />
          <span className="text-[9px] font-black tracking-wide text-white uppercase">Arduino Uno</span>
        </div>
        <svg width="28" height="2" className="shrink-0">
          <line x1="0" y1="1" x2="28" y2="1" stroke="#211d35" strokeWidth="2" strokeDasharray="4 3" />
        </svg>
        <div className="flex min-w-0 flex-1 flex-col gap-3 rounded-xl border-2 border-dashed border-[#211d35]/30 bg-white p-3">
          {scenario.components.map((comp) => {
            const value = pinValues[comp.pin] ?? 0;
            if (comp.kind === "led" || comp.kind === "buzzer") {
              return (
                <LedComponent
                  key={comp.pin}
                  comp={comp}
                  value={value}
                />
              );
            }
            if (comp.kind === "button") {
              return (
                <ButtonComponent
                  key={comp.pin}
                  comp={comp}
                  value={value}
                  onToggle={() => onToggleInput(comp.pin)}
                  icon={Cpu}
                  activeLabel="Đang nhấn — bấm để nhả"
                  idleLabel="Bấm để nhấn nút"
                />
              );
            }
            // pir
            return (
              <ButtonComponent
                key={comp.pin}
                comp={comp}
                value={value}
                onToggle={() => onToggleInput(comp.pin)}
                icon={Radar}
                activeLabel="Đang có chuyển động — bấm để dừng"
                idleLabel="Bấm để giả lập chuyển động"
              />
            );
          })}
        </div>
      </div>
      {scenario.id === "pir" && (
        <p className="mt-2 flex items-center gap-1.5 text-[10px] font-semibold text-[#8a8396]">
          <Volume2 className="size-3" />
          Mẹo: nhấn nút cảm biến vài lần liên tiếp để kiểm tra độ nhạy của mã lệnh.
        </p>
      )}
    </div>
  );
}
