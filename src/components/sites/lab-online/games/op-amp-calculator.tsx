"use client";

import { useState } from "react";
import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";

function fmt(n: number, digits = 2) {
  return n.toLocaleString("vi-VN", { minimumFractionDigits: 0, maximumFractionDigits: digits });
}

export function OpAmpCalculator() {
  const [mode, setMode] = useState<"dao" | "khong-dao">("dao");
  const [r1, setR1] = useState(1);
  const [r2, setR2] = useState(10);
  const [uVao, setUVao] = useState(1);

  const gain = mode === "dao" ? r2 / r1 : 1 + r2 / r1;
  const uRa = mode === "dao" ? -gain * uVao : gain * uVao;

  return (
    <div className="rounded-2xl border-2 border-[#211d35] bg-white p-5 shadow-[4px_4px_0px_#211d35] sm:p-6">
      <p className="text-xs font-bold tracking-wide text-[#4f46e5] uppercase">Minigame thực hành</p>
      <h3 className="mt-0.5 text-lg font-extrabold text-[#211d35]">Máy tính mạch khuếch đại thuật toán</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#5b5568]">
        Chọn mạch khuếch đại đảo hoặc không đảo, chỉnh R₁, R₂ và điện áp lối vào U_vào để xem hệ số
        khuếch đại G và điện áp lối ra U_ra thay đổi theo đúng công thức đã học.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {(["dao", "khong-dao"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={cn(
              "rounded-xl border-2 border-[#211d35] px-4 py-2 text-sm font-black transition",
              mode === m
                ? "bg-[#4f46e5] text-white shadow-[2px_2px_0px_#211d35]"
                : "bg-white text-[#211d35] hover:bg-[#f9f8fc]"
            )}
          >
            {m === "dao" ? "Khuếch đại đảo" : "Khuếch đại không đảo"}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-3">
        <div>
          <div className="flex items-center justify-between text-sm font-bold text-[#211d35]">
            <span>R₁</span>
            <span>{fmt(r1, 1)} kΩ</span>
          </div>
          <input
            type="range"
            min={1}
            max={20}
            step={0.5}
            value={r1}
            onChange={(e) => setR1(Number(e.target.value))}
            className="mt-1.5 w-full accent-[#4f46e5]"
          />
        </div>
        <div>
          <div className="flex items-center justify-between text-sm font-bold text-[#211d35]">
            <span>R₂</span>
            <span>{fmt(r2, 1)} kΩ</span>
          </div>
          <input
            type="range"
            min={1}
            max={50}
            step={0.5}
            value={r2}
            onChange={(e) => setR2(Number(e.target.value))}
            className="mt-1.5 w-full accent-[#4f46e5]"
          />
        </div>
        <div>
          <div className="flex items-center justify-between text-sm font-bold text-[#211d35]">
            <span>U_vào</span>
            <span>{fmt(uVao, 1)} V</span>
          </div>
          <input
            type="range"
            min={-5}
            max={5}
            step={0.5}
            value={uVao}
            onChange={(e) => setUVao(Number(e.target.value))}
            className="mt-1.5 w-full accent-[#4f46e5]"
          />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-xl border-2 border-[#211d35] bg-[#f6f5fb] px-3 py-3 text-center">
          <div className="text-[10px] font-bold text-[#8a8396]">Hệ số khuếch đại G</div>
          <div className="font-black text-[#211d35]">
            {mode === "dao" ? "−" : ""}
            {fmt(gain)}
          </div>
        </div>
        <div className="rounded-xl border-2 border-[#211d35] bg-[#eef2ff] px-3 py-3 text-center">
          <div className="text-[10px] font-bold text-[#8a8396]">U_ra</div>
          <div className="font-black text-[#4f46e5]">{fmt(uRa)} V</div>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-xl border-2 border-[#211d35] bg-[#fef3c7] px-4 py-3 text-sm font-bold text-[#211d35]">
        <Zap className="size-4 shrink-0 text-[#d97706]" />
        {mode === "dao" ? "U_ra = −(R₂/R₁)·U_vào, cùng công thức (19.1)" : "U_ra = (1 + R₂/R₁)·U_vào, cùng công thức (19.3)"}
      </div>

      <p className="mt-3 text-xs leading-relaxed text-[#8a8396]">
        Ghi nhớ: mạch khuếch đại đảo cho tín hiệu lối ra ngược pha với lối vào (dấu trừ); mạch khuếch
        đại không đảo cho tín hiệu lối ra cùng pha với lối vào.
      </p>
    </div>
  );
}
