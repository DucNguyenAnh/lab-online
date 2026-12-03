"use client";

import { useMemo, useState } from "react";
import {
  Power,
  PowerOff,
  RotateCcw,
  CircleCheck,
  TriangleAlert,
  Info,
  Activity,
  ListPlus,
  MousePointerClick,
} from "lucide-react";
import { cn } from "@/lib/utils";

const CELL_VOLTAGE = 1.5;
const GAIN = 2.2;
const CLAMP = 10.5;
const U_IN_MAX = 3 * CELL_VOLTAGE;

const W = 640;
const H = 256;
const RAIL_PLUS_Y = 18;
const RAIL_GND_Y = 36;
const RAIL_MINUS_Y = 54;
const IC_X = 350;
const IC_Y = 128;
const PIN2 = { x: IC_X - 11, y: IC_Y - 33 };
const PIN3 = { x: IC_X + 11, y: IC_Y - 33 };
const PIN4 = { x: IC_X + 33, y: IC_Y - 33 };
const PIN7 = { x: IC_X - 11, y: IC_Y + 33 };
const PIN6 = { x: IC_X + 11, y: IC_Y + 33 };
const MM_X = 545;
const MM_Y = 128;

interface Measurement {
  uVao: number;
  uRa: number;
}

function fmt(n: number): string {
  const v = Object.is(n, -0) ? 0 : n;
  return v.toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

export function InvertingAmpBreadboard() {
  const [active, setActive] = useState<boolean[]>([false, false, false]);
  const [polarity, setPolarity] = useState<"+" | "-">("+");
  const [powered, setPowered] = useState(false);
  const [measurements, setMeasurements] = useState<Measurement[]>([]);

  const cellCount = active.filter(Boolean).length;
  const uVao = cellCount * CELL_VOLTAGE * (polarity === "+" ? 1 : -1);
  const uRaRaw = -GAIN * uVao;
  const clamped = Math.abs(uRaRaw) > CLAMP;
  const uRa = Math.max(-CLAMP, Math.min(CLAMP, uRaRaw));

  function toggleCell(i: number) {
    setActive((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
  }

  function reset() {
    setActive([false, false, false]);
    setPolarity("+");
    setPowered(false);
    setMeasurements([]);
  }

  function recordMeasurement() {
    setMeasurements((prev) => [...prev, { uVao, uRa }].slice(-12));
  }

  const graph = useMemo(() => {
    const w = 300;
    const h = 170;
    const padL = 30;
    const padR = 10;
    const padT = 10;
    const padB = 22;
    const toX = (v: number) => padL + ((v + U_IN_MAX) / (2 * U_IN_MAX)) * (w - padL - padR);
    const toY = (v: number) => h - padB - ((v + CLAMP) / (2 * CLAMP)) * (h - padT - padB);
    const theoreticalPath = `M ${toX(-U_IN_MAX)} ${toY(Math.max(-CLAMP, Math.min(CLAMP, -GAIN * -U_IN_MAX)))} L ${toX(
      U_IN_MAX
    )} ${toY(Math.max(-CLAMP, Math.min(CLAMP, -GAIN * U_IN_MAX)))}`;
    return {
      w,
      h,
      padL,
      padT,
      padB,
      toX,
      toY,
      theoreticalPath,
      zeroX: toX(0),
      zeroY: toY(0),
    };
  }, []);

  const holeDots = useMemo(() => {
    const dots: { x: number; y: number }[] = [];
    for (let row = 0; row < 7; row++) {
      for (let col = 0; col < 42; col++) {
        dots.push({ x: 18 + col * 14.6, y: 70 + row * 18 });
      }
    }
    return dots;
  }, []);

  return (
    <div className="rounded-2xl border-2 border-[#211d35] bg-white p-4 shadow-[4px_4px_0px_#211d35] sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-black tracking-wide text-[#5b5568] uppercase">
          Bo mạch thử — Mạch khuếch đại đảo (LM741)
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#211d35] bg-white px-3 py-1.5 text-xs font-bold text-[#211d35] shadow-[2px_2px_0px_#211d35] transition hover:bg-[#f9f8fc]"
          >
            <RotateCcw className="size-3.5" />
            Làm lại
          </button>
          <button
            type="button"
            onClick={() => setPowered((p) => !p)}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl border-2 border-[#211d35] px-4 py-2 text-sm font-bold text-[#211d35] shadow-[3px_3px_0px_#211d35] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#211d35] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#211d35]",
              powered ? "bg-[#fee2e2]" : "bg-[#4f46e5]"
            )}
          >
            {powered ? <PowerOff className="size-4" /> : <Power className="size-4" />}
            {powered ? "Ngắt nguồn" : "Cấp nguồn"}
          </button>
        </div>
      </div>

      <div className="relative mt-3 overflow-hidden rounded-2xl border-2 border-[#211d35] bg-[#ddd3b0]">
        <svg viewBox={`0 0 ${W} ${H}`} className="block w-full">
          {/* Power rails */}
          <line x1={0} y1={RAIL_PLUS_Y} x2={W} y2={RAIL_PLUS_Y} stroke="#dc2626" strokeWidth={2.5} opacity={powered ? 1 : 0.35} />
          <text x={6} y={RAIL_PLUS_Y - 4} fontSize={9} fontWeight={700} fill="#dc2626">+12V</text>
          <line x1={0} y1={RAIL_GND_Y} x2={W} y2={RAIL_GND_Y} stroke="#211d35" strokeWidth={2.5} opacity={powered ? 1 : 0.35} />
          <text x={6} y={RAIL_GND_Y - 4} fontSize={9} fontWeight={700} fill="#211d35">GND</text>
          <line x1={0} y1={RAIL_MINUS_Y} x2={W} y2={RAIL_MINUS_Y} stroke="#2563eb" strokeWidth={2.5} opacity={powered ? 1 : 0.35} />
          <text x={6} y={RAIL_MINUS_Y - 4} fontSize={9} fontWeight={700} fill="#2563eb">−12V</text>

          {/* Breadboard hole texture */}
          {holeDots.map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r={1.6} fill="#ffffff" opacity={0.55} />
          ))}

          {/* Wiring */}
          <path d={`M ${PIN3.x} ${PIN3.y} L ${PIN3.x} ${RAIL_GND_Y}`} fill="none" stroke="#211d35" strokeWidth={2} />
          <path d={`M ${PIN4.x} ${PIN4.y} L ${PIN4.x} ${RAIL_MINUS_Y}`} fill="none" stroke="#2563eb" strokeWidth={2} />
          <path
            d={`M ${PIN7.x} ${PIN7.y} L ${PIN7.x} 192 L 270 192 L 270 ${RAIL_PLUS_Y}`}
            fill="none"
            stroke="#dc2626"
            strokeWidth={2}
          />
          <path
            d={`M 162 ${IC_Y} L 233 ${IC_Y} L 233 ${PIN2.y} L ${PIN2.x} ${PIN2.y}`}
            fill="none"
            stroke="#f59e0b"
            strokeWidth={2}
          />
          <path
            d={`M ${PIN6.x} ${PIN6.y} L ${PIN6.x} 208 L ${MM_X - 18} 208 L ${MM_X - 18} ${MM_Y + 42}`}
            fill="none"
            stroke="#4f46e5"
            strokeWidth={2}
          />
          <path
            d={`M 480 ${RAIL_GND_Y} L 480 216 L ${MM_X + 18} 216 L ${MM_X + 18} ${MM_Y + 42}`}
            fill="none"
            stroke="#211d35"
            strokeWidth={2}
          />

          {/* Battery holder */}
          <g>
            <rect x={28} y={IC_Y - 24} width={156} height={48} rx={8} fill="#b9ad84" stroke="#211d35" strokeWidth={1.5} />
            {[0, 1, 2].map((i) => (
              <BatteryCell
                key={i}
                x={36 + i * 50}
                y={IC_Y - 14}
                active={active[i]}
                onToggle={() => toggleCell(i)}
              />
            ))}
            <text x={106} y={IC_Y + 38} fontSize={10} fontWeight={700} fill="#211d35" textAnchor="middle">
              Pin 1,5V × 3 — bấm để lắp/tháo
            </text>
            <g transform={`translate(184, ${IC_Y})`}>
              <circle r={10} fill={polarity === "+" ? "#fee2e2" : "#dbeafe"} stroke="#211d35" strokeWidth={1.5} />
              <text y={4} fontSize={11} fontWeight={900} fill={polarity === "+" ? "#dc2626" : "#2563eb"} textAnchor="middle">
                {polarity}
              </text>
            </g>
          </g>

          {/* R1 — input resistor */}
          <ResistorGlyph x={200} y={IC_Y} label="R1 1 kΩ" bands={["#92400e", "#1f2937", "#dc2626", "#d4af37"]} />

          {/* R2 — feedback resistor, looped below the IC to stay clear of the power pins */}
          <path
            d={`M ${PIN6.x} ${PIN6.y} L 400 ${PIN6.y} L 400 228 L 280 228 L 280 70 L ${PIN2.x} 70 L ${PIN2.x} ${PIN2.y}`}
            fill="none"
            stroke="#9c94ab"
            strokeWidth={1.5}
          />
          <ResistorGlyph x={340} y={228} label="R2 2,2 kΩ" bands={["#dc2626", "#dc2626", "#dc2626", "#d4af37"]} />

          {/* IC LM741 */}
          <IcGlyph />

          {/* Multimeter */}
          <MultimeterGlyph x={MM_X} y={MM_Y} reading={powered ? `${fmt(uRa)} V` : "— V"} />
        </svg>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[#5b5568]">
        <span className="inline-flex items-center gap-1.5">
          <MousePointerClick className="size-3.5 text-[#4f46e5]" />
          Bấm vào từng viên pin để lắp vào mạch, bấm huy hiệu cực tính để đảo chiều.
        </span>
        <button
          type="button"
          onClick={() => setPolarity((p) => (p === "+" ? "-" : "+"))}
          className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#211d35] bg-white px-2.5 py-1 text-[11px] font-black text-[#211d35] shadow-[2px_2px_0px_#211d35] transition hover:bg-[#f1eefa]"
        >
          Đảo cực tính pin
        </button>
      </div>
      <p className="mt-1 text-xs font-bold text-[#211d35]">
        Tổng U_vào đưa vào chân 2: <span className="text-[#4f46e5]">{fmt(uVao)} V</span> ({cellCount}{" "}
        pin × 1,5 V, cực {polarity})
      </p>

      <div className="mt-3 flex justify-center">
        <button
          type="button"
          onClick={recordMeasurement}
          disabled={!powered}
          className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#211d35] bg-white px-4 py-2 text-xs font-bold text-[#211d35] shadow-[2px_2px_0px_#211d35] transition hover:bg-[#f1eefa] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ListPlus className="size-3.5" />
          Ghi lại số đo ({fmt(uVao)} V → {fmt(uRa)} V)
        </button>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,200px)]">
        <div className="rounded-xl border-2 border-[#211d35] bg-white p-3">
          <p className="flex items-center gap-1.5 text-xs font-black tracking-wide text-[#5b5568] uppercase">
            <Activity className="size-3.5" />
            Biểu đồ đo — U_ra theo U_vào
          </p>
          <svg width={graph.w} height={graph.h} viewBox={`0 0 ${graph.w} ${graph.h}`} className="mt-2 w-full">
            <line
              x1={graph.padL}
              y1={graph.h - graph.padB}
              x2={graph.w - 10}
              y2={graph.h - graph.padB}
              stroke="#211d35"
              strokeWidth={1.5}
            />
            <line
              x1={graph.padL}
              y1={graph.padT}
              x2={graph.padL}
              y2={graph.h - graph.padB}
              stroke="#211d35"
              strokeWidth={1.5}
            />
            <line
              x1={graph.zeroX}
              y1={graph.padT}
              x2={graph.zeroX}
              y2={graph.h - graph.padB}
              stroke="#d8d4e3"
              strokeWidth={1}
            />
            <line
              x1={graph.padL}
              y1={graph.zeroY}
              x2={graph.w - 10}
              y2={graph.zeroY}
              stroke="#d8d4e3"
              strokeWidth={1}
            />
            <text x={2} y={graph.padT + 8} fontSize={9} fill="#5b5568">
              +{CLAMP}V
            </text>
            <text x={2} y={graph.h - graph.padB} fontSize={9} fill="#5b5568">
              −{CLAMP}V
            </text>
            <text x={graph.w - 30} y={graph.h - 6} fontSize={9} fill="#5b5568">
              U_vào
            </text>
            <path d={graph.theoreticalPath} fill="none" stroke="#9c94ab" strokeWidth={2} strokeDasharray="5 3" />
            {measurements.map((m, i) => (
              <circle
                key={i}
                cx={graph.toX(m.uVao)}
                cy={graph.toY(m.uRa)}
                r={4}
                fill="#4f46e5"
                stroke="#211d35"
                strokeWidth={1}
              />
            ))}
            {powered && (
              <circle
                cx={graph.toX(uVao)}
                cy={graph.toY(uRa)}
                r={5}
                fill={clamped ? "#d97706" : "#16a34a"}
                stroke="#211d35"
                strokeWidth={1.5}
              />
            )}
          </svg>
          <p className="mt-1 text-center text-[11px] font-semibold text-[#9c94ab]">
            Đường nét đứt: lí thuyết U_ra = −2,2 × U_vào — chấm xanh dương: số đo đã ghi lại
          </p>
        </div>

        <div className="rounded-xl border-2 border-dashed border-[#211d35]/30 bg-[#f9f8fc] p-3">
          <p className="text-[11px] font-black tracking-wide text-[#5b5568] uppercase">
            Bảng số đo
          </p>
          {measurements.length === 0 ? (
            <p className="mt-2 text-[11px] font-semibold text-[#9c94ab]">
              Chưa có số đo nào. Cấp nguồn rồi bấm &quot;Ghi lại số đo&quot;.
            </p>
          ) : (
            <table className="mt-2 w-full text-[11px] font-bold text-[#211d35]">
              <thead>
                <tr className="text-[#8a8396]">
                  <th className="pb-1 text-left font-bold">U_vào</th>
                  <th className="pb-1 text-right font-bold">U_ra</th>
                </tr>
              </thead>
              <tbody>
                {measurements.map((m, i) => (
                  <tr key={i} className="border-t border-[#e4e1ee]">
                    <td className="py-1">{fmt(m.uVao)} V</td>
                    <td className="py-1 text-right">{fmt(m.uRa)} V</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <div
        className={cn(
          "mt-4 flex items-center justify-center gap-2 rounded-xl border-2 border-[#211d35] px-5 py-2.5 text-center text-sm font-bold text-[#211d35] shadow-[3px_3px_0px_#211d35]",
          !powered && "bg-[#f2f0f8]",
          powered && !clamped && "bg-[#dcfce7]",
          powered && clamped && "bg-[#fef3c7]"
        )}
      >
        {!powered && (
          <>
            <Info className="size-4 text-[#5b5568]" />
            Chọn số pin và cực tính, sau đó bấm &quot;Cấp nguồn&quot; để đo U_ra.
          </>
        )}
        {powered && !clamped && (
          <>
            <CircleCheck className="size-4 text-[#16a34a]" />
            U_ra = −2,2 × U_vào = {fmt(uRa)} V — ngược pha với U_vào, đúng với lí thuyết mạch khuếch
            đại đảo.
          </>
        )}
        {powered && clamped && (
          <>
            <TriangleAlert className="size-4 text-[#d97706]" />
            Đã bão hoà do giới hạn nguồn nuôi ±12V — tính theo công thức U_ra sẽ là {fmt(uRaRaw)} V,
            nhưng thực tế IC chỉ xuất tối đa khoảng {fmt(uRa)} V.
          </>
        )}
      </div>
    </div>
  );
}

function BatteryCell({
  x,
  y,
  active,
  onToggle,
}: {
  x: number;
  y: number;
  active: boolean;
  onToggle: () => void;
}) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-pressed={active}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onToggle();
      }}
      className="cursor-pointer outline-none"
      transform={`translate(${x}, ${y})`}
    >
      {active ? (
        <>
          <rect x={0} y={-10} width={38} height={20} rx={3} fill="#eab308" stroke="#211d35" strokeWidth={1.5} />
          <rect x={38} y={-5} width={5} height={10} fill="#211d35" />
          <text x={19} y={4} fontSize={8} fontWeight={700} fill="#211d35" textAnchor="middle">
            1,5V
          </text>
        </>
      ) : (
        <>
          <rect
            x={0}
            y={-10}
            width={38}
            height={20}
            rx={3}
            fill="#e7e2d1"
            stroke="#211d35"
            strokeWidth={1.5}
            strokeDasharray="5 3"
          />
          <text x={19} y={4} fontSize={13} fontWeight={900} fill="#9c94ab" textAnchor="middle">
            +
          </text>
        </>
      )}
    </g>
  );
}

function ResistorGlyph({
  x,
  y,
  label,
  bands,
}: {
  x: number;
  y: number;
  label?: string;
  bands: [string, string, string, string];
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <line x1={-34} y1={0} x2={-23} y2={0} stroke="#8a8396" strokeWidth={2} />
      <line x1={23} y1={0} x2={34} y2={0} stroke="#8a8396" strokeWidth={2} />
      <rect x={-23} y={-11} width={46} height={22} rx={9} fill="#e8d9b5" stroke="#211d35" strokeWidth={1.5} />
      <rect x={-11} y={-11} width={4} height={22} fill={bands[0]} />
      <rect x={-3} y={-11} width={4} height={22} fill={bands[1]} />
      <rect x={5} y={-11} width={4} height={22} fill={bands[2]} />
      <rect x={15} y={-11} width={4} height={22} fill={bands[3]} />
      {label && (
        <text x={0} y={-16} fontSize={9} fontWeight={700} fill="#5b5568" textAnchor="middle">
          {label}
        </text>
      )}
    </g>
  );
}

function IcGlyph() {
  return (
    <g transform={`translate(${IC_X}, ${IC_Y})`}>
      <rect x={-45} y={-23} width={90} height={46} rx={4} fill="#27272a" stroke="#111018" strokeWidth={1.5} />
      <path d="M -8 -23 A 8 8 0 0 0 8 -23 Z" fill="#111018" />
      {[
        { dx: -33, label: "1" },
        { dx: -11, label: "2" },
        { dx: 11, label: "3" },
        { dx: 33, label: "4" },
      ].map((p) => (
        <g key={`t${p.label}`}>
          <line x1={p.dx} y1={-23} x2={p.dx} y2={-33} stroke="#c9a227" strokeWidth={2.5} />
          <text x={p.dx} y={-14} fontSize={8} fontWeight={700} fill="#94a3b8" textAnchor="middle">
            {p.label}
          </text>
        </g>
      ))}
      {[
        { dx: -33, label: "8" },
        { dx: -11, label: "7" },
        { dx: 11, label: "6" },
        { dx: 33, label: "5" },
      ].map((p) => (
        <g key={`b${p.label}`}>
          <line x1={p.dx} y1={23} x2={p.dx} y2={33} stroke="#c9a227" strokeWidth={2.5} />
          <text x={p.dx} y={18} fontSize={8} fontWeight={700} fill="#94a3b8" textAnchor="middle">
            {p.label}
          </text>
        </g>
      ))}
      <text x={0} y={5} fontSize={10} fontWeight={900} fill="white" textAnchor="middle">
        LM741
      </text>
      <text x={-11} y={44} fontSize={8} fontWeight={700} fill="#dc2626" textAnchor="middle">
        +12V
      </text>
      <text x={11} y={44} fontSize={8} fontWeight={700} fill="#4f46e5" textAnchor="middle">
        U_ra
      </text>
    </g>
  );
}

function MultimeterGlyph({ x, y, reading }: { x: number; y: number; reading: string }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x={-55} y={-42} width={110} height={84} rx={10} fill="#f4f4f5" stroke="#211d35" strokeWidth={1.5} />
      <rect x={-45} y={-34} width={90} height={32} rx={4} fill="#0b1220" stroke="#211d35" strokeWidth={1.5} />
      <text x={0} y={-12} fontSize={13} fontWeight={900} fill="#86efac" textAnchor="middle" fontFamily="monospace">
        {reading}
      </text>
      <circle cx={0} cy={14} r={14} fill="#d4d4d8" stroke="#211d35" strokeWidth={1.5} />
      <line x1={0} y1={14} x2={0} y2={4} stroke="#211d35" strokeWidth={2} />
      <text x={0} y={32} fontSize={7} fontWeight={700} fill="#5b5568" textAnchor="middle">
        V
      </text>
      <circle cx={-18} cy={42} r={3.5} fill="#dc2626" stroke="#211d35" strokeWidth={1} />
      <circle cx={18} cy={42} r={3.5} fill="#1f2937" stroke="#211d35" strokeWidth={1} />
      <text x={0} y={-50} fontSize={9} fontWeight={700} fill="#5b5568" textAnchor="middle">
        Đồng hồ vạn năng
      </text>
    </g>
  );
}
