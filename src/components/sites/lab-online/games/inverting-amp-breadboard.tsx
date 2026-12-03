"use client";

import { useMemo, useState } from "react";
import {
  Battery,
  Cpu,
  Gauge,
  Plug,
  Power,
  PowerOff,
  RotateCcw,
  CircleCheck,
  TriangleAlert,
  Info,
  Activity,
  ListPlus,
} from "lucide-react";
import { cn } from "@/lib/utils";

const CELL_VOLTAGE = 1.5;
const GAIN = 2.2;
const CLAMP = 10.5;
const U_IN_MAX = 3 * CELL_VOLTAGE;

interface Measurement {
  uVao: number;
  uRa: number;
}

function fmt(n: number): string {
  const v = Object.is(n, -0) ? 0 : n;
  return v.toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

function ComponentBox({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex min-w-[96px] flex-1 flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-[#211d35] bg-white px-3 py-3 shadow-[2px_2px_0px_#211d35]">
      {children}
      <span className="px-1 text-center text-xs font-bold text-[#5b5568]">{label}</span>
    </div>
  );
}

function IcBox() {
  return (
    <div className="flex min-w-[150px] flex-1 flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-[#211d35] bg-white px-3 py-3 shadow-[2px_2px_0px_#211d35]">
      <Cpu className="size-6 text-[#4f46e5]" />
      <span className="text-xs font-black text-[#211d35]">IC LM741</span>
      <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 text-[10px] font-bold text-[#5b5568]">
        <span>2: U_vào</span>
        <span>6: U_ra</span>
        <span>3: GND</span>
        <span>7: +12V</span>
      </div>
      <span className="text-[10px] font-bold text-[#5b5568]">4: −12V</span>
    </div>
  );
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

      <div className="mt-4 flex flex-wrap items-stretch gap-3">
        <ComponentBox label="Nguồn ±12V">
          <Plug className="size-7 text-[#4f46e5]" />
        </ComponentBox>
        <ComponentBox label="R1 = 1 kΩ">
          <span className="text-lg font-black text-[#211d35]">R1</span>
        </ComponentBox>
        <ComponentBox label="R2 = 2,2 kΩ">
          <span className="text-lg font-black text-[#211d35]">R2</span>
        </ComponentBox>
        <IcBox />
      </div>

      <div className="mt-5 rounded-xl border-2 border-dashed border-[#211d35]/30 bg-[#f9f8fc] p-4">
        <p className="text-xs font-bold text-[#5b5568]">
          Chọn số pin 1,5 V mắc nối tiếp làm nguồn U_vào (bấm để thêm/bớt từng pin):
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {active.map((on, i) => (
            <button
              key={i}
              type="button"
              onClick={() => toggleCell(i)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-xl border-2 border-[#211d35] px-3 py-2 text-xs font-black shadow-[2px_2px_0px_#211d35] transition",
                on ? "bg-[#4f46e5] text-white" : "bg-white text-[#211d35] hover:bg-[#f1eefa]"
              )}
            >
              <Battery className="size-3.5" />
              Pin {i + 1} (1,5 V)
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPolarity((p) => (p === "+" ? "-" : "+"))}
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#211d35] bg-white px-3 py-2 text-xs font-black text-[#211d35] shadow-[2px_2px_0px_#211d35] transition hover:bg-[#f1eefa]"
          >
            Cực tính: {polarity === "+" ? "+ (thuận)" : "− (đảo chiều pin)"}
          </button>
        </div>
        <p className="mt-2 text-xs font-bold text-[#211d35]">
          Tổng U_vào đưa vào chân 2:{" "}
          <span className="text-[#4f46e5]">{fmt(uVao)} V</span> ({cellCount} pin × 1,5 V, cực{" "}
          {polarity})
        </p>
      </div>

      <div className="mt-4 flex items-center justify-center">
        <div className="rounded-xl border-2 border-[#211d35] bg-[#0b1220] px-6 py-4 text-center shadow-[3px_3px_0px_#211d35]">
          <div className="flex items-center justify-center gap-1.5 text-[10px] font-bold text-[#94a3b8]">
            <Gauge className="size-3.5" />
            ĐỒNG HỒ VẠN NĂNG — ĐO U_ra TẠI CHÂN 6
          </div>
          <div className="mt-1 font-mono text-3xl font-black text-[#86efac]">
            {powered ? `${fmt(uRa)} V` : "—"}
          </div>
        </div>
      </div>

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
