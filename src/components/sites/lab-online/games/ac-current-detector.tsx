"use client";

import { useState } from "react";
import {
  Plug,
  Cpu,
  Lightbulb,
  Zap,
  Cable,
  RotateCcw,
  Power,
  PowerOff,
  PartyPopper,
  Info,
} from "lucide-react";
import { cn } from "@/lib/utils";

const CLOSE_THRESHOLD = 70;

export function ACCurrentDetector() {
  const [currentOn, setCurrentOn] = useState(false);
  const [distance, setDistance] = useState(0);

  const closeEnough = distance >= CLOSE_THRESHOLD;
  const lit = currentOn && closeEnough;

  function reset() {
    setCurrentOn(false);
    setDistance(0);
  }

  return (
    <div className="rounded-2xl border-2 border-[#211d35] bg-white p-4 shadow-[4px_4px_0px_#211d35] sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-bold text-[#5b5568]">
          Mạch phát hiện dòng điện xoay chiều trong dây dẫn
        </p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#211d35] bg-white px-3 py-1.5 text-xs font-bold text-[#211d35] shadow-[2px_2px_0px_#211d35] transition hover:bg-[#f9f8fc]"
        >
          <RotateCcw className="size-3.5" />
          Làm lại
        </button>
      </div>

      <div className="relative mt-3 overflow-x-auto rounded-2xl border-2 border-[#211d35] bg-[#f6f5fb] p-5">
        <div className="flex min-w-[720px] flex-wrap items-center justify-between gap-3">
          <ComponentBox label="Nguồn 12V DC">
            <Plug className="size-7 text-[#4f46e5]" />
          </ComponentBox>
          <ComponentBox label="T1 (NPN C1815)">
            <Cpu className="size-7 text-[#5b5568]" />
          </ComponentBox>
          <ComponentBox label="T2 (NPN C1815)">
            <Cpu className="size-7 text-[#5b5568]" />
          </ComponentBox>
          <ComponentBox label="Rc (330 Ω)">
            <Zap className="size-7 text-[#f59e0b]" />
          </ComponentBox>
          <div className="flex flex-col items-center gap-1.5">
            {lit && (
              <span
                className="absolute size-16 -translate-y-1 rounded-full bg-[#fde68a]"
                style={{ animation: "glow-pulse 1.4s ease-in-out infinite" }}
              />
            )}
            <span
              className={cn(
                "flex size-14 items-center justify-center rounded-full border-2 border-[#211d35] bg-white",
                lit && "bg-[#fef3c7]"
              )}
            >
              <Lightbulb
                className={cn("size-8", lit ? "fill-[#f59e0b] text-[#f59e0b]" : "text-[#9c94ab]")}
              />
            </span>
            <span className="text-xs font-bold text-[#5b5568]">LED Đ</span>
          </div>
        </div>

        <div className="mt-6 min-w-[720px]">
          <p className="mb-2 text-center text-xs font-bold text-[#5b5568]">
            Dây dẫn điện xoay chiều 220V
          </p>
          <div className="relative flex items-center gap-3">
            <Cable
              className={cn(
                "size-5 shrink-0",
                currentOn ? "text-[#f59e0b]" : "text-[#9c94ab]"
              )}
            />
            <div className="relative h-1.5 flex-1 rounded-full bg-[#211d35]">
              {currentOn && (
                <span
                  className="absolute inset-0 rounded-full bg-[#fde68a] lab-current-flow"
                  style={{ animationDuration: "0.5s" }}
                />
              )}
            </div>
            <div
              className="absolute flex flex-col items-center transition-all duration-200"
              style={{ left: `${10 + distance * 0.75}%`, top: distance >= 50 ? -6 : -34 }}
            >
              <span className="rounded-lg border-2 border-[#211d35] bg-white px-2 py-1 text-[11px] font-bold whitespace-nowrap shadow-[2px_2px_0px_#211d35]">
                Cuộn cảm L (13 µH)
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <button
            type="button"
            onClick={() => setCurrentOn((v) => !v)}
            className={cn(
              "inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#211d35] px-4 py-2 text-sm font-bold text-[#211d35] shadow-[3px_3px_0px_#211d35] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#211d35] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#211d35]",
              currentOn ? "bg-[#fee2e2]" : "bg-[#4f46e5] text-white"
            )}
          >
            {currentOn ? <PowerOff className="size-4" /> : <Power className="size-4" />}
            Dòng điện xoay chiều trong dây dẫn: {currentOn ? "Bật" : "Tắt"}
          </button>
        </div>

        <div>
          <div className="flex items-center justify-between text-sm font-bold text-[#211d35]">
            <span>Khoảng cách cuộn cảm L tới dây dẫn</span>
          </div>
          <div className="mt-1.5 flex items-center gap-2">
            <span className="text-[11px] font-bold text-[#8a8396]">Xa</span>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={distance}
              onChange={(e) => setDistance(Number(e.target.value))}
              className="w-full accent-[#4f46e5]"
            />
            <span className="text-[11px] font-bold text-[#8a8396]">Gần</span>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "mt-4 flex items-center justify-center gap-2 rounded-xl border-2 border-[#211d35] px-5 py-2.5 text-center text-sm font-bold text-[#211d35] shadow-[3px_3px_0px_#211d35]",
          lit && "bg-[#dcfce7]",
          !currentOn && "bg-[#f2f0f8]",
          currentOn && !closeEnough && "bg-[#fef3c7]"
        )}
      >
        {lit && (
          <>
            <PartyPopper className="size-4 text-[#16a34a]" />
            LED sáng! Cuộn cảm L đã đủ gần dây dẫn đang mang dòng điện xoay chiều để phát hiện ra nó.
          </>
        )}
        {!currentOn && (
          <>
            <Info className="size-4 text-[#5b5568]" />
            LED chưa sáng — dây dẫn chưa có dòng điện xoay chiều chạy qua.
          </>
        )}
        {currentOn && !closeEnough && (
          <>
            <Info className="size-4 text-[#d97706]" />
            LED chưa sáng — cuộn cảm L còn quá xa dây dẫn. Trong thực tế, muốn phát hiện dòng điện
            phải đưa L đến đủ gần dây dẫn để suất điện động cảm ứng đủ lớn làm mở hai transistor.
          </>
        )}
      </div>
    </div>
  );
}

function ComponentBox({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-[#211d35] bg-white px-3 py-2.5 shadow-[2px_2px_0px_#211d35]">
      {children}
      <span className="px-1 text-center text-xs font-bold text-[#5b5568]">{label}</span>
    </div>
  );
}
