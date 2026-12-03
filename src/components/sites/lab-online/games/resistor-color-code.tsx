"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface ColorSwatch {
  name: string;
  hex: string;
  border?: string;
}

const DIGITS: (ColorSwatch & { value: number })[] = [
  { name: "Đen", hex: "#1c1917", value: 0 },
  { name: "Nâu", hex: "#78350f", value: 1 },
  { name: "Đỏ", hex: "#dc2626", value: 2 },
  { name: "Cam", hex: "#f97316", value: 3 },
  { name: "Vàng", hex: "#eab308", value: 4 },
  { name: "Lục", hex: "#16a34a", value: 5 },
  { name: "Lam", hex: "#2563eb", value: 6 },
  { name: "Tím", hex: "#7c3aed", value: 7 },
  { name: "Xám", hex: "#6b7280", value: 8 },
  { name: "Trắng", hex: "#f9fafb", value: 9, border: "#211d35" },
];

const MULTIPLIERS: (ColorSwatch & { mult: number })[] = [
  ...DIGITS.map((d) => ({ name: d.name, hex: d.hex, border: d.border, mult: Math.pow(10, d.value) })),
  { name: "Vàng kim", hex: "#eab308", mult: 0.1 },
  { name: "Bạc", hex: "#cbd5e1", mult: 0.01, border: "#211d35" },
];

const TOLERANCES: (ColorSwatch & { pct: number })[] = [
  { name: "Nâu", hex: "#78350f", pct: 1 },
  { name: "Đỏ", hex: "#dc2626", pct: 2 },
  { name: "Vàng kim", hex: "#eab308", pct: 5 },
  { name: "Bạc", hex: "#cbd5e1", pct: 10, border: "#211d35" },
];

function formatOhm(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toLocaleString("vi-VN", { maximumFractionDigits: 2 })} MΩ`;
  if (value >= 1_000) return `${(value / 1_000).toLocaleString("vi-VN", { maximumFractionDigits: 2 })} kΩ`;
  return `${value.toLocaleString("vi-VN", { maximumFractionDigits: 2 })} Ω`;
}

function SwatchRow<T extends ColorSwatch>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: T[];
  value: number;
  onChange: (i: number) => void;
}) {
  return (
    <div>
      <p className="text-xs font-bold text-[#5b5568]">{label}</p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {options.map((opt, i) => (
          <button
            key={`${opt.name}-${i}`}
            type="button"
            onClick={() => onChange(i)}
            title={opt.name}
            className={cn(
              "flex size-9 items-center justify-center rounded-lg border-2 shadow-[2px_2px_0px_#211d35] transition",
              value === i
                ? "-translate-x-0.5 -translate-y-0.5 border-[#211d35] shadow-[3px_3px_0px_#211d35] ring-2 ring-[#4f46e5] ring-offset-1"
                : "border-[#211d35]/40 hover:border-[#211d35]"
            )}
            style={{ backgroundColor: opt.hex, borderColor: value === i ? "#211d35" : opt.border }}
          >
            <span className="sr-only">{opt.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function ResistorColorCode() {
  // Mặc định tái hiện đúng ví dụ R1 trong SGK: xanh lục, xanh lam, cam, nhũ vàng = 56 kΩ ± 5%.
  const [d1, setD1] = useState(5);
  const [d2, setD2] = useState(6);
  const [mult, setMult] = useState(3);
  const [tol, setTol] = useState(2);

  const value = (DIGITS[d1].value * 10 + DIGITS[d2].value) * MULTIPLIERS[mult].mult;

  return (
    <div className="rounded-2xl border-2 border-[#211d35] bg-white p-5 shadow-[4px_4px_0px_#211d35] sm:p-6">
      <p className="text-xs font-bold tracking-wide text-[#4f46e5] uppercase">Minigame thực hành</p>
      <h3 className="mt-0.5 text-lg font-extrabold text-[#211d35]">Đọc mã màu điện trở</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#5b5568]">
        Chọn màu cho từng vạch (vạch 1 và 2 là hai chữ số, vạch 3 là hệ số nhân, vạch 4 là sai số) để
        xem giá trị điện trở được tính ra ngay lập tức, giống cách tra Hình 15.3 trong bài học.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <SwatchRow label="Vạch 1 — hàng chục" options={DIGITS} value={d1} onChange={setD1} />
        <SwatchRow label="Vạch 2 — hàng đơn vị" options={DIGITS} value={d2} onChange={setD2} />
        <SwatchRow label="Vạch 3 — hệ số nhân" options={MULTIPLIERS} value={mult} onChange={setMult} />
        <SwatchRow label="Vạch 4 — sai số" options={TOLERANCES} value={tol} onChange={setTol} />
      </div>

      <div className="mt-5 flex items-center justify-center">
        <div className="flex items-center gap-1 rounded-xl border-2 border-[#211d35] bg-[#f3eee0] px-4 py-3 shadow-[3px_3px_0px_#211d35]">
          {[DIGITS[d1], DIGITS[d2], MULTIPLIERS[mult], TOLERANCES[tol]].map((c, i) => (
            <span
              key={i}
              className="h-8 w-3 rounded-sm border border-[#211d35]/30"
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </div>

      <div className="mt-5 rounded-xl border-2 border-[#211d35] bg-[#eef2ff] px-4 py-3 text-center">
        <p className="text-[11px] font-bold text-[#8a8396]">Giá trị điện trở</p>
        <p className="text-2xl font-black text-[#4f46e5]">
          {formatOhm(value)} ± {TOLERANCES[tol].pct}%
        </p>
      </div>
    </div>
  );
}
