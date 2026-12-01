"use client";

import { useState } from "react";
import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const SQRT3 = Math.sqrt(3);

function fmt(n: number, digits = 1) {
  return n.toLocaleString("vi-VN", { minimumFractionDigits: 0, maximumFractionDigits: digits });
}

export function ThreePhaseCalculator() {
  const [connection, setConnection] = useState<"sao" | "tam-giac">("sao");
  const [uPha, setUPha] = useState(220);
  const [iPha, setIPha] = useState(5);

  const uDay = connection === "sao" ? uPha * SQRT3 : uPha;
  const iDay = connection === "sao" ? iPha : iPha * SQRT3;
  const s = SQRT3 * uDay * iDay; // công suất biểu kiến 3 pha (VA), tải đối xứng

  return (
    <div className="rounded-2xl border-2 border-[#211d35] bg-white p-5 shadow-[4px_4px_0px_#211d35] sm:p-6">
      <p className="text-xs font-bold tracking-wide text-[#4f46e5] uppercase">Minigame thực hành</p>
      <h3 className="mt-0.5 text-lg font-extrabold text-[#211d35]">
        Máy tính thông số mạch điện ba pha đối xứng
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[#5b5568]">
        Chọn cách nối và chỉnh điện áp pha, dòng điện pha để xem các đại lượng dây thay đổi theo
        đúng công thức đã học.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {(["sao", "tam-giac"] as const).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setConnection(c)}
            className={cn(
              "rounded-xl border-2 border-[#211d35] px-4 py-2 text-sm font-black transition",
              connection === c
                ? "bg-[#4f46e5] text-white shadow-[2px_2px_0px_#211d35]"
                : "bg-white text-[#211d35] hover:bg-[#f9f8fc]"
            )}
          >
            {c === "sao" ? "Nối hình sao (Y)" : "Nối hình tam giác (Δ)"}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <div className="flex items-center justify-between text-sm font-bold text-[#211d35]">
            <span>Điện áp pha U_pha</span>
            <span>{fmt(uPha, 0)} V</span>
          </div>
          <input
            type="range"
            min={100}
            max={400}
            step={10}
            value={uPha}
            onChange={(e) => setUPha(Number(e.target.value))}
            className="mt-1.5 w-full accent-[#4f46e5]"
          />
        </div>
        <div>
          <div className="flex items-center justify-between text-sm font-bold text-[#211d35]">
            <span>Dòng điện pha I_pha</span>
            <span>{fmt(iPha, 1)} A</span>
          </div>
          <input
            type="range"
            min={1}
            max={20}
            step={0.5}
            value={iPha}
            onChange={(e) => setIPha(Number(e.target.value))}
            className="mt-1.5 w-full accent-[#4f46e5]"
          />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border-2 border-[#211d35] bg-[#f6f5fb] px-3 py-3 text-center">
          <div className="text-[10px] font-bold text-[#8a8396]">U_pha</div>
          <div className="font-black text-[#211d35]">{fmt(uPha, 0)} V</div>
        </div>
        <div className="rounded-xl border-2 border-[#211d35] bg-[#eef2ff] px-3 py-3 text-center">
          <div className="text-[10px] font-bold text-[#8a8396]">U_dây</div>
          <div className="font-black text-[#4f46e5]">{fmt(uDay, 0)} V</div>
        </div>
        <div className="rounded-xl border-2 border-[#211d35] bg-[#f6f5fb] px-3 py-3 text-center">
          <div className="text-[10px] font-bold text-[#8a8396]">I_pha</div>
          <div className="font-black text-[#211d35]">{fmt(iPha, 1)} A</div>
        </div>
        <div className="rounded-xl border-2 border-[#211d35] bg-[#eef2ff] px-3 py-3 text-center">
          <div className="text-[10px] font-bold text-[#8a8396]">I_dây</div>
          <div className="font-black text-[#4f46e5]">{fmt(iDay, 1)} A</div>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-xl border-2 border-[#211d35] bg-[#fef3c7] px-4 py-3 text-sm font-bold text-[#211d35]">
        <Zap className="size-4 shrink-0 text-[#d97706]" />
        Công suất biểu kiến ba pha S = √3 · U_dây · I_dây ≈ {fmt(s / 1000, 2)} kVA
      </div>

      <p className="mt-3 text-xs leading-relaxed text-[#8a8396]">
        Ghi nhớ: nối sao có U_dây = √3 · U_pha và I_dây = I_pha; nối tam giác có U_dây = U_pha và
        I_dây = √3 · I_pha.
      </p>
    </div>
  );
}
