"use client";

import { useEffect, useMemo, useState } from "react";
import { Lightbulb, Plug, RotateCcw, Sparkles, TriangleAlert, PartyPopper, AlertCircle } from "lucide-react";
import {
  DIGIT_COLORS,
  MULTIPLIER_COLORS,
  TOLERANCE_COLORS,
  computeResistance,
  formatOhms,
  formatAmps,
  MAX_SAFE_AMPS,
} from "@/lib/sites/lab-online/ohm";
import { cn } from "@/lib/utils";

function SwatchRow({
  label,
  colors,
  selected,
  onSelect,
}: {
  label: string;
  colors: { name: string; hex: string; value: number }[];
  selected: number;
  onSelect: (i: number) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="w-28 shrink-0 text-xs font-bold text-[#5b5568]">{label}</span>
      <div className="flex flex-wrap gap-1.5">
        {colors.map((c, i) => (
          <button
            key={c.name}
            type="button"
            title={c.name}
            onClick={() => onSelect(i)}
            className={cn(
              "size-7 rounded-full border-2 border-[#211d35] transition",
              selected === i && "ring-2 ring-offset-1 ring-[#4f46e5] scale-110"
            )}
            style={{ backgroundColor: c.hex }}
          />
        ))}
      </div>
    </div>
  );
}

function randomTargetCurrent(maxAmps: number) {
  const target = Math.random() * Math.min(maxAmps, 0.4) + 0.01;
  return Math.round(target * 1000) / 1000;
}

export function OhmLawLab() {
  const [d1, setD1] = useState(4); // Vàng
  const [d2, setD2] = useState(7); // Tím
  const [mult, setMult] = useState(2); // Đỏ (×100)
  const [tol, setTol] = useState(0); // Nhũ vàng ±5%

  const resistance = computeResistance(DIGIT_COLORS[d1].value, DIGIT_COLORS[d2].value, MULTIPLIER_COLORS[mult].value);

  const [voltage, setVoltage] = useState(5);
  const current = voltage / resistance;
  const burnt = current > MAX_SAFE_AMPS;

  // Deterministic initial target (no Math.random) so server/client markup
  // match on first render; randomize client-side only, after hydration.
  const [target, setTarget] = useState(0.05);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTarget(randomTargetCurrent(12 / resistance));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const solved = Math.abs(current - target) / target < 0.05;

  function newChallenge() {
    setTarget(randomTargetCurrent(12 / resistance));
  }

  function reset() {
    setD1(4);
    setD2(7);
    setMult(2);
    setTol(0);
    setVoltage(5);
    setTarget(randomTargetCurrent(12 / computeResistance(4, 7, 100)));
  }

  // Log scale: with resistors ranging from a few ohms to megaohms, current can
  // span micro-amps to amps, so a linear brightness scale is either always
  // ~0 (typical kΩ resistors) or always maxed out (low-ohm resistors). A log
  // scale keeps the bulb visibly responsive across that whole range, maxing
  // out right at the overload threshold.
  const BRIGHTNESS_FLOOR_AMPS = 0.00005; // 50 µA reads as "off"
  const brightness =
    current <= 0
      ? 0
      : Math.min(
          1,
          Math.max(
            0,
            (Math.log10(current) - Math.log10(BRIGHTNESS_FLOOR_AMPS)) /
              (Math.log10(MAX_SAFE_AMPS) - Math.log10(BRIGHTNESS_FLOOR_AMPS))
          )
        );
  const nearOverload = !burnt && current > MAX_SAFE_AMPS * 0.75;
  const flowActive = voltage > 0.05;
  const flowDuration = Math.min(3, Math.max(0.2, 0.05 / Math.max(current, 0.0005)));
  const flowColor = burnt ? "#dc2626" : "#4f46e5";

  const CIRCUIT_PATH =
    "M 42.5 35 L 42.5 25 L 130 25 " +
    "M 200 25 L 277.5 25 L 277.5 35 " +
    "M 277.5 90 L 277.5 110 L 42.5 110 L 42.5 90";

  const graph = useMemo(() => {
    const vMax = 12;
    const iAtVMax = vMax / resistance;
    const yMax = Math.max(iAtVMax * 1.15, current * 1.15, 0.001);
    const w = 260;
    const h = 160;
    const toX = (v: number) => (v / vMax) * (w - 30) + 20;
    const toY = (i: number) => h - 20 - (i / yMax) * (h - 30);
    return {
      w,
      h,
      linePath: `M ${toX(0)} ${toY(0)} L ${toX(vMax)} ${toY(iAtVMax)}`,
      dotX: toX(voltage),
      dotY: toY(current),
      yMaxLabel: formatAmps(yMax),
    };
  }, [resistance, voltage, current]);

  return (
    <div className="rounded-2xl border-2 border-[#211d35] bg-white p-4 shadow-[4px_4px_0px_#211d35] sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-lg font-extrabold text-[#211d35]">Đọc điện trở &amp; khảo sát U = I·R</h3>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#211d35] bg-white px-3 py-1.5 text-xs font-bold text-[#211d35] shadow-[2px_2px_0px_#211d35] transition hover:bg-[#f9f8fc]"
        >
          <RotateCcw className="size-3.5" />
          Làm lại
        </button>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-2">
        {/* Resistor reader */}
        <div className="rounded-xl border-2 border-[#211d35] bg-[#f6f5fb] p-4">
          <p className="text-xs font-black tracking-wide text-[#5b5568] uppercase">
            Bước 1 — Đọc vạch màu điện trở
          </p>

          <div className="mt-4 flex items-center justify-center">
            <svg width="220" height="70" viewBox="0 0 220 70">
              <line x1="0" y1="35" x2="40" y2="35" stroke="#211d35" strokeWidth="3" />
              <line x1="180" y1="35" x2="220" y2="35" stroke="#211d35" strokeWidth="3" />
              <rect x="40" y="12" width="140" height="46" rx="12" fill="#e8d9b5" stroke="#211d35" strokeWidth="2.5" />
              <rect x="66" y="12" width="10" height="46" fill={DIGIT_COLORS[d1].hex} stroke="#211d35" strokeWidth="1" />
              <rect x="86" y="12" width="10" height="46" fill={DIGIT_COLORS[d2].hex} stroke="#211d35" strokeWidth="1" />
              <rect x="106" y="12" width="10" height="46" fill={MULTIPLIER_COLORS[mult].hex} stroke="#211d35" strokeWidth="1" />
              <rect x="150" y="12" width="10" height="46" fill={TOLERANCE_COLORS[tol].hex} stroke="#211d35" strokeWidth="1" />
            </svg>
          </div>

          <div className="mt-3 space-y-2">
            <SwatchRow label="Vạch 1" colors={DIGIT_COLORS} selected={d1} onSelect={setD1} />
            <SwatchRow label="Vạch 2" colors={DIGIT_COLORS} selected={d2} onSelect={setD2} />
            <SwatchRow label="Nhân" colors={MULTIPLIER_COLORS} selected={mult} onSelect={setMult} />
            <SwatchRow label="Sai số" colors={TOLERANCE_COLORS} selected={tol} onSelect={setTol} />
          </div>

          <div className="mt-4 rounded-xl border-2 border-[#211d35] bg-white px-4 py-3 text-center">
            <span className="text-2xl font-black text-[#4f46e5]">{formatOhms(resistance)}</span>
            <span className="ml-2 text-sm font-bold text-[#5b5568]">
              ± {TOLERANCE_COLORS[tol].value}%
            </span>
          </div>
        </div>

        {/* Circuit + slider + graph */}
        <div className={cn("rounded-xl border-2 border-[#211d35] bg-[#f6f5fb] p-4", burnt && "animate-[shake_0.4s_ease-in-out]")}>
          <p className="text-xs font-black tracking-wide text-[#5b5568] uppercase">
            Bước 2 — Thay đổi điện áp, quan sát dòng điện
          </p>

          <p className="mt-3 text-center text-[11px] font-bold text-[#8a8396]">
            Sơ đồ dòng điện — các dấu chấm di chuyển nhanh/chậm theo cường độ dòng điện I
          </p>
          <div className="relative mx-auto mt-2" style={{ width: 320, height: 130 }}>
            <svg width={320} height={130} className="absolute inset-0">
              {/* base wire */}
              <path d={CIRCUIT_PATH} fill="none" stroke="#b9b4c4" strokeWidth="3" strokeLinejoin="round" />
              {/* animated current flow */}
              {flowActive && (
                <path
                  d={CIRCUIT_PATH}
                  fill="none"
                  stroke={flowColor}
                  strokeWidth="3"
                  strokeLinejoin="round"
                  strokeDasharray="6 10"
                  className={cn("lab-current-flow", burnt && "lab-flicker-fast")}
                  style={{ animationDuration: `${flowDuration}s` }}
                />
              )}
            </svg>

            <div
              className="absolute flex flex-col items-center gap-1"
              style={{ left: 15, top: 35, width: 55, height: 55 }}
            >
              <span className="flex size-full items-center justify-center rounded-xl border-2 border-[#211d35] bg-[#4f46e5] shadow-[2px_2px_0px_#211d35]">
                <Plug className="size-6 text-white" />
              </span>
              <span className="absolute -bottom-5 text-[10px] font-bold text-[#5b5568]">Nguồn U</span>
            </div>

            <div
              className="absolute flex items-center justify-center rounded-xl border-2 border-[#211d35] bg-[#e8d9b5] text-sm font-black text-[#211d35] shadow-[2px_2px_0px_#211d35]"
              style={{ left: 130, top: 5, width: 70, height: 40 }}
            >
              R
            </div>

            <div
              className="absolute flex flex-col items-center gap-1"
              style={{ left: 250, top: 35, width: 55, height: 55 }}
            >
              <span
                className={cn(
                  "relative flex size-full items-center justify-center rounded-full border-2 border-[#211d35] shadow-[2px_2px_0px_#211d35]",
                  burnt
                    ? "bg-[#211d35]"
                    : brightness > 0.6
                      ? "bg-[#fde68a]"
                      : brightness > 0.25
                        ? "bg-[#fef3c7]"
                        : "bg-white",
                  nearOverload && "lab-flicker-warn"
                )}
                style={
                  !burnt
                    ? {
                        boxShadow: `2px 2px 0px #211d35, 0 0 ${10 + brightness * 26}px ${3 + brightness * 12}px rgba(250,204,21,${0.3 + brightness * 0.5})`,
                      }
                    : undefined
                }
              >
                <Lightbulb
                  className={cn("size-6", burnt ? "text-[#5b5568]" : "text-[#f59e0b]")}
                  style={!burnt ? { opacity: 0.5 + brightness * 0.5 } : undefined}
                />
                {burnt && (
                  <span className="lab-flicker-fast absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full border-2 border-[#211d35] bg-[#dc2626]">
                    <AlertCircle className="size-3 text-white" />
                  </span>
                )}
              </span>
              <span className="absolute -bottom-5 text-[10px] font-bold text-[#5b5568]">Bóng đèn</span>
            </div>
          </div>
          <div className="h-5" />
          {nearOverload && (
            <p className="mt-1 text-center text-[11px] font-bold text-[#d97706]">
              ⚡ Dòng điện sắp vượt ngưỡng an toàn — đèn bắt đầu nháy cảnh báo.
            </p>
          )}

          <div className="mt-5">
            <div className="flex items-center justify-between text-sm font-bold text-[#211d35]">
              <span>Điện áp U</span>
              <span>{voltage.toFixed(1)} V</span>
            </div>
            <input
              type="range"
              min={0}
              max={12}
              step={0.1}
              value={voltage}
              onChange={(e) => setVoltage(Number(e.target.value))}
              className="mt-1.5 w-full accent-[#4f46e5]"
            />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg border-2 border-[#211d35] bg-white px-2 py-2">
              <div className="text-[10px] font-bold text-[#8a8396]">U</div>
              <div className="font-black text-[#211d35]">{voltage.toFixed(1)} V</div>
            </div>
            <div className="rounded-lg border-2 border-[#211d35] bg-white px-2 py-2">
              <div className="text-[10px] font-bold text-[#8a8396]">R</div>
              <div className="font-black text-[#211d35]">{formatOhms(resistance)}</div>
            </div>
            <div className={cn("rounded-lg border-2 border-[#211d35] px-2 py-2", burnt ? "bg-[#fee2e2]" : "bg-white")}>
              <div className="text-[10px] font-bold text-[#8a8396]">I = U/R</div>
              <div className="font-black text-[#211d35]">{formatAmps(current)}</div>
            </div>
          </div>

          {burnt && (
            <div className="mt-3 flex items-center gap-2 rounded-xl border-2 border-[#211d35] bg-[#fee2e2] px-3 py-2 text-xs font-bold text-[#211d35]">
              <TriangleAlert className="size-4 shrink-0 text-[#dc2626]" />
              Dòng điện {formatAmps(current)} vượt ngưỡng an toàn {formatAmps(MAX_SAFE_AMPS)} — bóng
              đèn có thể cháy! Hãy tăng điện trở hoặc giảm điện áp.
            </div>
          )}

          <div className="mt-5">
            <p className="text-xs font-black tracking-wide text-[#5b5568] uppercase">
              Đồ thị U – I (R không đổi)
            </p>
            <svg width={graph.w} height={graph.h} className="mt-2 rounded-lg border-2 border-[#211d35] bg-white">
              <line x1="20" y1={graph.h - 20} x2={graph.w - 10} y2={graph.h - 20} stroke="#211d35" strokeWidth="1.5" />
              <line x1="20" y1="10" x2="20" y2={graph.h - 20} stroke="#211d35" strokeWidth="1.5" />
              <text x={graph.w - 14} y={graph.h - 6} fontSize="9" fill="#5b5568">U (V)</text>
              <text x="2" y="14" fontSize="9" fill="#5b5568">I</text>
              <path d={graph.linePath} fill="none" stroke="#4f46e5" strokeWidth="2" />
              <circle cx={graph.dotX} cy={graph.dotY} r="5" fill={burnt ? "#dc2626" : "#f472b6"} stroke="#211d35" strokeWidth="1.5" />
            </svg>
          </div>

          <div className="mt-5 rounded-xl border-2 border-[#211d35] bg-[#fef3c7] p-3">
            <div className="flex items-center gap-2 text-xs font-black text-[#211d35] uppercase">
              <Sparkles className="size-3.5" />
              Thử thách nhanh
            </div>
            <p className="mt-1 text-sm text-[#211d35]">
              Chỉnh U để dòng điện I đạt khoảng <strong>{formatAmps(target)}</strong>.
            </p>
            {solved ? (
              <div className="mt-2 flex items-center gap-2 text-sm font-bold text-[#16a34a]">
                <PartyPopper className="size-4" /> Chính xác!
                <button
                  type="button"
                  onClick={newChallenge}
                  className="ml-2 rounded-lg border-2 border-[#211d35] bg-white px-2 py-1 text-xs font-bold text-[#211d35] shadow-[2px_2px_0px_#211d35]"
                >
                  Thử thách khác
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={newChallenge}
                className="mt-2 rounded-lg border-2 border-[#211d35] bg-white px-2 py-1 text-xs font-bold text-[#211d35] shadow-[2px_2px_0px_#211d35]"
              >
                Đổi thử thách
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
