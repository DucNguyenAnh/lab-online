"use client";

import { Volume2 } from "lucide-react";
import {
  componentLabel,
  PIN_LABELS,
  type ArduinoScenario,
  type BoardComponent,
} from "@/lib/sites/lab-online/arduino-scenarios";
import { cn } from "@/lib/utils";

function ledBrightness(raw: number | undefined): number {
  if (!raw) return 0;
  return raw > 1 ? Math.min(1, raw / 255) : Math.min(1, raw);
}

// Pin 14 is the internal number for A0 (real Arduino Uno numbering continues
// right after the digital pins), shown on the header as "A0" via PIN_LABELS.
const DIGITAL_PINS: (number | "GND")[] = ["GND", 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 14];
const WIRE_COLORS = ["#3b82f6", "#ec4899", "#a855f7", "#f97316", "#14b8a6", "#eab308"];

const HEADER_X0 = 70;
const HEADER_X1 = 330;
const HEADER_STEP = (HEADER_X1 - HEADER_X0) / (DIGITAL_PINS.length - 1);

function padX(pin: number): number {
  const i = DIGITAL_PINS.indexOf(pin);
  return HEADER_X0 + Math.max(0, i) * HEADER_STEP;
}

function compX(i: number, n: number): number {
  return 95 + ((430 - 95) * (i + 0.5)) / n;
}

function Wire({ fromX, toX, toY, color }: { fromX: number; toX: number; toY: number; color: string }) {
  return (
    <g>
      <path
        d={`M ${fromX} 4 C ${fromX} 100, ${toX} 150, ${toX} ${toY}`}
        fill="none"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
      />
      <circle cx={fromX} cy={4} r={2.5} fill={color} />
      <circle cx={toX} cy={toY} r={2.5} fill={color} />
    </g>
  );
}

function LedPart({ comp, x, value }: { comp: BoardComponent; x: number; value: number | undefined }) {
  const brightness = ledBrightness(value);
  const on = brightness > 0.03;
  const color = comp.color ?? "#f59e0b";

  return (
    <g>
      {/* leads */}
      <line x1={x} y1={215} x2={x} y2={240} stroke="#78716c" strokeWidth={1.5} />
      <line x1={x} y1={262} x2={x} y2={272} stroke="#78716c" strokeWidth={1.5} />
      {/* resistor */}
      <rect x={x - 4} y={240} width={8} height={22} rx={2} fill="#e8d9b5" stroke="#78716c" strokeWidth={1} />
      <rect x={x - 4} y={246} width={8} height={2.6} fill="#92400e" />
      <rect x={x - 4} y={252} width={8} height={2.6} fill="#1c1917" />
      {/* bulb */}
      {on && <circle cx={x} cy={212} r={14} fill={color} opacity={0.35 + brightness * 0.3} style={{ filter: "blur(4px)" }} />}
      <circle cx={x} cy={212} r={9} fill={on ? color : "#d4d4d8"} stroke="#1c1917" strokeWidth={1} opacity={on ? 0.6 + brightness * 0.4 : 1} />
    </g>
  );
}

function ButtonPart({ x, active }: { x: number; active: boolean }) {
  return (
    <g>
      <line x1={x} y1={215} x2={x} y2={226} stroke="#78716c" strokeWidth={1.5} />
      <rect
        x={x - 10}
        y={226}
        width={20}
        height={20}
        rx={3}
        fill={active ? "#4f46e5" : "#e5e7eb"}
        stroke="#78716c"
        strokeWidth={1}
      />
      <circle cx={x} cy={236} r={5} fill={active ? "#ffffff" : "#9ca3af"} />
    </g>
  );
}

function PirPart({ x, active }: { x: number; active: boolean }) {
  return (
    <g>
      <line x1={x} y1={213} x2={x} y2={224} stroke="#78716c" strokeWidth={1.5} />
      <path
        d={`M ${x - 11} 224 A 11 11 0 0 1 ${x + 11} 224 Z`}
        fill={active ? "#fde68a" : "#f3f4f6"}
        stroke="#78716c"
        strokeWidth={1}
      />
      <rect x={x - 13} y={224} width={26} height={14} rx={2} fill="#e5e7eb" stroke="#78716c" strokeWidth={1} />
    </g>
  );
}

function LdrPart({ x, value }: { x: number; value: number }) {
  const brightness = Math.min(1, Math.max(0, value / 1023));
  return (
    <g>
      <line x1={x} y1={213} x2={x} y2={224} stroke="#78716c" strokeWidth={1.5} />
      <circle
        cx={x}
        cy={232}
        r={11}
        fill={`rgba(253, 230, 138, ${0.25 + brightness * 0.6})`}
        stroke="#78716c"
        strokeWidth={1}
      />
      <path
        d={`M ${x - 5} 227 L ${x + 5} 237 M ${x - 5} 237 L ${x + 5} 227`}
        stroke="#78716c"
        strokeWidth={1.3}
      />
      {[-1, 0, 1].map((k) => (
        <line
          key={k}
          x1={x + k * 6}
          y1={218}
          x2={x + k * 9}
          y2={210}
          stroke="#f59e0b"
          strokeWidth={1.2}
          opacity={0.3 + brightness * 0.7}
        />
      ))}
    </g>
  );
}

export function ArduinoBoard({
  scenario,
  pinValues,
  onToggleInput,
  onSetAnalogInput,
}: {
  scenario: ArduinoScenario;
  pinValues: Record<number, number>;
  onToggleInput: (pin: number) => void;
  onSetAnalogInput?: (pin: number, value: number) => void;
}) {
  const n = scenario.components.length;

  return (
    <div className="rounded-xl border-2 border-[#211d35] bg-[#0b1220] p-3">
      <svg viewBox="0 0 520 300" className="h-auto w-full" role="img" aria-label="Sơ đồ mạch Arduino và breadboard">
        {/* wires (drawn first, so they sit under the board/breadboard edges) */}
        {scenario.components.map((comp, i) => (
          <Wire
            key={comp.pin}
            fromX={padX(comp.pin)}
            toX={compX(i, n)}
            toY={comp.kind === "led" || comp.kind === "buzzer" ? 215 : comp.kind === "pir" || comp.kind === "ldr" ? 213 : 215}
            color={WIRE_COLORS[i % WIRE_COLORS.length]}
          />
        ))}
        {/* power wires: 5V -> top red rail, GND -> top blue rail */}
        <path d="M 110 150 C 110 180, 60 190, 60 202" fill="none" stroke="#ef4444" strokeWidth={2.5} strokeLinecap="round" />
        <path d="M 140 150 C 140 185, 70 195, 70 210" fill="none" stroke="#111827" strokeWidth={2.5} strokeLinecap="round" />

        {/* Arduino Uno board */}
        <rect x={50} y={14} width={300} height={136} rx={10} fill="#0b6e5c" stroke="#043d32" strokeWidth={2} />
        <rect x={50} y={14} width={300} height={24} rx={6} fill="#064e3f" />
        {DIGITAL_PINS.map((p, i) => {
          const x = HEADER_X0 + i * HEADER_STEP;
          const used = typeof p === "number" && scenario.components.some((c) => c.pin === p);
          return (
            <g key={String(p)}>
              <line x1={x} y1={6} x2={x} y2={14} stroke="#d4d4d8" strokeWidth={1.5} />
              <circle cx={x} cy={4} r={used ? 3 : 2} fill={used ? "#fde68a" : "#d4d4d8"} />
              <text x={x} y={30} fontSize={6.5} fill="#d1fae5" textAnchor="middle" fontWeight={used ? 800 : 400}>
                {typeof p === "number" ? (PIN_LABELS[p] ?? p) : p}
              </text>
            </g>
          );
        })}
        <rect x={58} y={44} width={28} height={18} rx={2} fill="#b0b8c1" />
        <circle cx={330} cy={44} r={6} fill="#1f2937" stroke="#9ca3af" strokeWidth={1} />
        <text x={210} y={112} fontSize={22} fill="#eafff8" opacity={0.85} fontWeight={800} fontStyle="italic">
          UNO
        </text>
        {/* small 5V/GND power header */}
        <rect x={95} y={138} width={60} height={12} rx={2} fill="#064e3f" />
        <circle cx={110} cy={144} r={2.5} fill="#fecaca" />
        <circle cx={140} cy={144} r={2.5} fill="#cbd5e1" />
        <text x={110} y={156} fontSize={6.5} fill="#d1fae5" textAnchor="middle">5V</text>
        <text x={140} y={156} fontSize={6.5} fill="#d1fae5" textAnchor="middle">GND</text>

        {/* Breadboard */}
        <rect x={40} y={190} width={440} height={100} rx={8} fill="#fafaf9" stroke="#d6d3d1" strokeWidth={2} />
        <line x1={55} y1={202} x2={465} y2={202} stroke="#ef4444" strokeWidth={2} />
        <line x1={55} y1={210} x2={465} y2={210} stroke="#3b82f6" strokeWidth={2} />
        <line x1={55} y1={270} x2={465} y2={270} stroke="#3b82f6" strokeWidth={2} />
        <line x1={55} y1={278} x2={465} y2={278} stroke="#ef4444" strokeWidth={2} />
        <text
          x={260}
          y={246}
          fontSize={15}
          fill="#e7e5e4"
          textAnchor="middle"
          fontWeight={900}
          letterSpacing={2}
        >
          BREADBOARD
        </text>

        {scenario.components.map((comp, i) => {
          const x = compX(i, n);
          const value = pinValues[comp.pin] ?? 0;
          if (comp.kind === "led" || comp.kind === "buzzer") {
            return <LedPart key={comp.pin} comp={comp} x={x} value={value} />;
          }
          if (comp.kind === "button") {
            return <ButtonPart key={comp.pin} x={x} active={value === 1} />;
          }
          if (comp.kind === "ldr") {
            return <LdrPart key={comp.pin} x={x} value={value} />;
          }
          return <PirPart key={comp.pin} x={x} active={value === 1} />;
        })}
      </svg>

      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 px-1">
        {scenario.components.map((comp, i) => {
          const value = pinValues[comp.pin] ?? (comp.kind === "ldr" ? 512 : 0);
          const isOutput = comp.kind === "led" || comp.kind === "buzzer";
          const brightness = ledBrightness(value);
          const on = isOutput ? brightness > 0.03 : value === 1;
          return (
            <div key={comp.pin} className="flex items-center gap-1.5 text-[11px]">
              <span
                className="size-2 shrink-0 rounded-full"
                style={{ backgroundColor: WIRE_COLORS[i % WIRE_COLORS.length] }}
              />
              <span className="font-bold text-[#cbd5e1]">{componentLabel(comp)}</span>
              {isOutput ? (
                <span className={cn("font-semibold", on ? "text-[#86efac]" : "text-[#64748b]")}>
                  {on ? `đang sáng${brightness < 0.95 ? ` (${Math.round(brightness * 100)}%)` : ""}` : "đang tắt"}
                </span>
              ) : comp.kind === "ldr" ? (
                <span className="flex items-center gap-1.5">
                  <span className="text-[10px] font-semibold text-[#64748b]">Tối</span>
                  <input
                    type="range"
                    min={0}
                    max={1023}
                    value={value}
                    onChange={(e) => onSetAnalogInput?.(comp.pin, Number(e.target.value))}
                    className="h-1.5 w-28 accent-[#f59e0b]"
                  />
                  <span className="text-[10px] font-semibold text-[#64748b]">Sáng</span>
                  <span className="font-mono font-semibold text-[#cbd5e1]">{value}</span>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => onToggleInput(comp.pin)}
                  className={cn(
                    "rounded-full border px-2 py-0.5 font-black transition",
                    on
                      ? "border-[#4f46e5] bg-[#4f46e5] text-white"
                      : "border-[#39465c] bg-[#132033] text-[#cbd5e1] hover:bg-[#1b2a3f]"
                  )}
                >
                  {comp.kind === "pir"
                    ? on
                      ? "Đang có chuyển động — bấm để dừng"
                      : "Bấm để giả lập chuyển động"
                    : on
                      ? "Đang nhấn — bấm để nhả"
                      : "Bấm để nhấn nút"}
                </button>
              )}
            </div>
          );
        })}
      </div>

      {scenario.id === "pir" && (
        <p className="mt-2 flex items-center gap-1.5 text-[10px] font-semibold text-[#64748b]">
          <Volume2 className="size-3" />
          Mẹo: nhấn nút cảm biến vài lần liên tiếp để kiểm tra độ nhạy của mã lệnh.
        </p>
      )}
    </div>
  );
}
