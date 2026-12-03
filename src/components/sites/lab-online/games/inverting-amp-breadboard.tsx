"use client";

import { useState } from "react";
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
} from "lucide-react";
import { cn } from "@/lib/utils";

const CELL_VOLTAGE = 1.5;
const GAIN = 2.2;
const CLAMP = 10.5;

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
  }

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
