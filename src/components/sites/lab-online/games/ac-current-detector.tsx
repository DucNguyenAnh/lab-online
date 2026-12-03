"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { RotateCcw, Power, PowerOff, PartyPopper, Info, Activity, Hand } from "lucide-react";
import { cn } from "@/lib/utils";

const CLOSE_THRESHOLD = 70;
const EMF_MAX_MV = 120;

const W = 640;
const H = 210;
const WIRE_Y = 150;
const MAX_GAP = 110;
const COIL_START = { x: W / 2, y: 26 };

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function emfAt(distance: number, currentOn: boolean) {
  if (!currentOn) return 0;
  // Suất điện động cảm ứng tăng theo bình phương khi cuộn cảm tiến gần dây dẫn
  // (mô hình đơn giản hoá để trực quan hoá xu hướng, không phải số đo thật).
  return (distance / 100) ** 2 * EMF_MAX_MV;
}

export function ACCurrentDetector() {
  const [currentOn, setCurrentOn] = useState(false);
  const [coilPos, setCoilPos] = useState(COIL_START);
  const [zapKey, setZapKey] = useState(0);
  const draggingRef = useRef(false);
  const wasLitRef = useRef(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const distance = useMemo(() => {
    const gap = clamp(Math.abs(coilPos.y - WIRE_Y), 0, MAX_GAP);
    return Math.round((1 - gap / MAX_GAP) * 100);
  }, [coilPos.y]);

  const closeEnough = distance >= CLOSE_THRESHOLD;
  const lit = currentOn && closeEnough;
  const emf = emfAt(distance, currentOn);

  useEffect(() => {
    if (lit && !wasLitRef.current) {
      setZapKey((k) => k + 1);
    }
    wasLitRef.current = lit;
  }, [lit]);

  function reset() {
    setCurrentOn(false);
    setCoilPos(COIL_START);
  }

  function moveCoilFromClient(clientX: number, clientY: number) {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const scaleX = W / rect.width;
    const scaleY = H / rect.height;
    const x = clamp((clientX - rect.left) * scaleX, 30, W - 30);
    const y = clamp((clientY - rect.top) * scaleY, 18, H - 12);
    setCoilPos({ x, y });
  }

  function handlePointerDown(e: React.PointerEvent<SVGGElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    draggingRef.current = true;
    moveCoilFromClient(e.clientX, e.clientY);
  }
  function handlePointerMove(e: React.PointerEvent<SVGGElement>) {
    if (!draggingRef.current) return;
    moveCoilFromClient(e.clientX, e.clientY);
  }
  function handlePointerUp() {
    draggingRef.current = false;
  }
  function handleKeyDown(e: React.KeyboardEvent<SVGGElement>) {
    if (e.key === "ArrowUp") setCoilPos((p) => ({ ...p, y: clamp(p.y - 8, 18, H - 12) }));
    if (e.key === "ArrowDown") setCoilPos((p) => ({ ...p, y: clamp(p.y + 8, 18, H - 12) }));
    if (e.key === "ArrowLeft") setCoilPos((p) => ({ ...p, x: clamp(p.x - 8, 30, W - 30) }));
    if (e.key === "ArrowRight") setCoilPos((p) => ({ ...p, x: clamp(p.x + 8, 30, W - 30) }));
  }

  const graph = useMemo(() => {
    const w = 320;
    const h = 150;
    const padL = 32;
    const padR = 10;
    const padT = 10;
    const padB = 22;
    const toX = (d: number) => padL + (d / 100) * (w - padL - padR);
    const toY = (e: number) => h - padB - (e / EMF_MAX_MV) * (h - padT - padB);
    const curve = Array.from({ length: 21 }, (_, i) => {
      const d = i * 5;
      return `${toX(d).toFixed(1)},${toY(emfAt(d, true)).toFixed(1)}`;
    }).join(" L ");
    return {
      w,
      h,
      padL,
      padT,
      padB,
      linePath: `M ${curve}`,
      thresholdX: toX(CLOSE_THRESHOLD),
      dotX: toX(distance),
      dotY: toY(emf),
    };
  }, [distance, emf]);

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

      {/* Static schematic strip — power source, transistors, resistor, LED */}
      <div className="mt-3 overflow-hidden rounded-2xl border-2 border-[#211d35] bg-[#f6f5fb]">
        <svg viewBox="0 0 640 92" className="block w-full" aria-hidden>
          <path
            d="M 60 46 L 150 46 M 185 46 L 270 46 M 305 46 L 390 46 M 425 46 L 480 46"
            fill="none"
            stroke="#b9b4c4"
            strokeWidth={3}
          />
          <PowerAdapterGlyph x={30} y={46} />
          <TransistorGlyph x={167} y={46} label="T1" />
          <TransistorGlyph x={287} y={46} label="T2" />
          <ResistorGlyph x={358} y={46} />
          <LedGlyph x={505} y={46} lit={lit} />
        </svg>
      </div>

      {/* Interactive workbench — drag the coil close to the AC wire */}
      <div className="relative mt-3 overflow-hidden rounded-2xl border-2 border-[#211d35] bg-[#f6f5fb]">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className="block w-full touch-none select-none"
        >
          <defs>
            <linearGradient id="field-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity={0} />
              <stop offset="50%" stopColor="#f59e0b" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
            </linearGradient>
          </defs>

          <text x={14} y={20} fontSize={11} fontWeight={700} fill="#5b5568">
            Dây dẫn điện xoay chiều 220V
          </text>

          {/* Magnetic field zone around the wire */}
          <rect
            x={0}
            y={WIRE_Y - MAX_GAP}
            width={W}
            height={MAX_GAP * 2}
            fill="url(#field-grad)"
            opacity={currentOn ? 1 : 0}
            className={cn("transition-opacity duration-300", currentOn && "animate-pulse")}
          />

          {/* detection threshold band */}
          <rect
            x={0}
            y={WIRE_Y - MAX_GAP * (1 - CLOSE_THRESHOLD / 100)}
            width={W}
            height={MAX_GAP * (1 - CLOSE_THRESHOLD / 100) * 2}
            fill="none"
            stroke="#16a34a"
            strokeDasharray="6 5"
            strokeWidth={1.5}
            opacity={0.55}
          />
          <text
            x={W - 10}
            y={WIRE_Y - MAX_GAP * (1 - CLOSE_THRESHOLD / 100) - 6}
            fontSize={10}
            fontWeight={700}
            fill="#16a34a"
            textAnchor="end"
            opacity={0.8}
          >
            Vùng phát hiện
          </text>

          {/* The wire itself */}
          <line x1={0} y1={WIRE_Y} x2={W} y2={WIRE_Y} stroke="#211d35" strokeWidth={6} strokeLinecap="round" />
          <line x1={0} y1={WIRE_Y} x2={W} y2={WIRE_Y} stroke="#4b4660" strokeWidth={2} strokeLinecap="round" />
          {currentOn && (
            <line
              x1={0}
              y1={WIRE_Y}
              x2={W}
              y2={WIRE_Y}
              stroke="#fde68a"
              strokeWidth={3}
              strokeDasharray="10 14"
              strokeLinecap="round"
              className="lab-current-flow"
              style={{ animationDuration: "0.5s" }}
            />
          )}

          {/* Draggable induction coil */}
          <g
            tabIndex={0}
            role="slider"
            aria-label="Cuộn cảm L — kéo lại gần dây dẫn"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={distance}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            className="cursor-grab outline-none active:cursor-grabbing"
            transform={`translate(${coilPos.x}, ${coilPos.y})`}
          >
            {lit && (
              <circle
                key={zapKey}
                r={10}
                fill="none"
                stroke="#16a34a"
                strokeWidth={3}
                className="lab-zap-ring [transform-box:fill-box] [transform-origin:center]"
              />
            )}
            <circle
              r={22 + (distance / 100) * 10}
              fill={lit ? "#86efac" : "#fde68a"}
              opacity={currentOn ? 0.18 + (distance / 100) * 0.5 : 0.08}
              className={cn(
                "[transform-box:fill-box] [transform-origin:center] transition-all duration-150",
                lit && "animate-[glow-pulse_1.2s_ease-in-out_infinite]"
              )}
            />
            <InductorGlyph />
            <rect
              x={-46}
              y={30}
              width={92}
              height={20}
              rx={6}
              fill="white"
              stroke="#211d35"
              strokeWidth={1.5}
            />
            <text x={0} y={44} fontSize={11} fontWeight={700} fill="#211d35" textAnchor="middle">
              Cuộn cảm L (13 µH)
            </text>
          </g>
        </svg>

        <div className="pointer-events-none absolute right-3 bottom-2 flex items-center gap-1.5 rounded-full border-2 border-[#211d35] bg-white/90 px-2.5 py-1 text-[10px] font-bold text-[#5b5568] shadow-[2px_2px_0px_#211d35]">
          <Hand className="size-3 text-[#4f46e5]" />
          Kéo cuộn cảm bằng chuột/ngón tay
        </div>
      </div>

      <div className="mt-5">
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

      <div className="mt-4 rounded-xl border-2 border-[#211d35] bg-white p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 text-xs font-black tracking-wide text-[#5b5568] uppercase">
            <Activity className="size-3.5" />
            Biểu đồ đo — suất điện động cảm ứng theo khoảng cách
          </p>
          <span className="rounded-lg border-2 border-[#211d35] bg-[#eef2ff] px-2 py-1 text-[11px] font-black text-[#4f46e5]">
            e_B ≈ {emf.toFixed(0)} mV
          </span>
        </div>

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
          <text x={2} y={graph.padT + 8} fontSize={9} fill="#5b5568">
            {EMF_MAX_MV}
          </text>
          <text x={2} y={graph.h - graph.padB} fontSize={9} fill="#5b5568">
            0
          </text>
          <text x={graph.w - 28} y={graph.h - 6} fontSize={9} fill="#5b5568">
            khoảng cách
          </text>
          <line
            x1={graph.thresholdX}
            y1={graph.padT}
            x2={graph.thresholdX}
            y2={graph.h - graph.padB}
            stroke="#f59e0b"
            strokeWidth={1.5}
            strokeDasharray="4 3"
          />
          <path d={graph.linePath} fill="none" stroke="#9c94ab" strokeWidth={2} strokeLinejoin="round" />
          <circle
            cx={graph.dotX}
            cy={graph.dotY}
            r={5}
            fill={lit ? "#16a34a" : "#4f46e5"}
            stroke="#211d35"
            strokeWidth={1.5}
          />
        </svg>
        <p className="mt-1 text-center text-[11px] font-semibold text-[#9c94ab]">
          Đường nét đứt: ngưỡng mở T1, T2 — chấm tròn: điểm đo hiện tại (khoảng cách, e_B)
        </p>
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
            LED chưa sáng — cuộn cảm L còn quá xa dây dẫn. Hãy kéo cuộn cảm lại gần dây dẫn hơn để
            suất điện động cảm ứng đủ lớn làm mở hai transistor.
          </>
        )}
      </div>
    </div>
  );
}

function PowerAdapterGlyph({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x={-22} y={-18} width={44} height={36} rx={6} fill="#2b2b33" stroke="#211d35" strokeWidth={1.5} />
      <circle cx={0} cy={-4} r={4} fill="#f59e0b" />
      <text x={0} y={13} fontSize={9} fontWeight={700} fill="white" textAnchor="middle">
        12V
      </text>
      <line x1={-22} y1={6} x2={-34} y2={6} stroke="#211d35" strokeWidth={3} />
      <circle cx={-36} cy={6} r={2.5} fill="#211d35" />
      <text x={0} y={34} fontSize={10} fontWeight={700} fill="#5b5568" textAnchor="middle">
        Nguồn 12V DC
      </text>
    </g>
  );
}

function TransistorGlyph({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path
        d="M -14 10 L -14 -2 Q -14 -16 0 -16 Q 14 -16 14 -2 L 14 10 Z"
        fill="#2b2b33"
        stroke="#111018"
        strokeWidth={1.5}
      />
      <circle cx={0} cy={-6} r={2} fill="#4b4660" />
      <line x1={-7} y1={10} x2={-7} y2={22} stroke="#c9a227" strokeWidth={2} />
      <line x1={0} y1={10} x2={0} y2={22} stroke="#c9a227" strokeWidth={2} />
      <line x1={7} y1={10} x2={7} y2={22} stroke="#c9a227" strokeWidth={2} />
      <text x={0} y={36} fontSize={10} fontWeight={700} fill="#5b5568" textAnchor="middle">
        {label} (C1815)
      </text>
    </g>
  );
}

function ResistorGlyph({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x={-23} y={-11} width={46} height={22} rx={9} fill="#e8d9b5" stroke="#211d35" strokeWidth={1.5} />
      <rect x={-11} y={-11} width={4} height={22} fill="#f97316" />
      <rect x={-3} y={-11} width={4} height={22} fill="#f97316" />
      <rect x={5} y={-11} width={4} height={22} fill="#92400e" />
      <rect x={15} y={-11} width={4} height={22} fill="#d4af37" />
      <text x={0} y={34} fontSize={10} fontWeight={700} fill="#5b5568" textAnchor="middle">
        Rc (330 Ω)
      </text>
    </g>
  );
}

function LedGlyph({ x, y, lit }: { x: number; y: number; lit: boolean }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {lit && (
        <circle
          r={22}
          fill="#fde68a"
          className="[transform-box:fill-box] [transform-origin:center]"
          style={{ animation: "glow-pulse 1.2s ease-in-out infinite" }}
        />
      )}
      <path
        d="M -11 10 L -11 -3 Q -11 -17 0 -17 Q 11 -17 11 -3 L 11 10 Z"
        fill={lit ? "#f59e0b" : "#cbd5e1"}
        stroke="#211d35"
        strokeWidth={1.5}
      />
      <line x1={-5} y1={10} x2={-5} y2={22} stroke="#8a8396" strokeWidth={2} />
      <line x1={5} y1={10} x2={5} y2={26} stroke="#8a8396" strokeWidth={2} />
      <text x={0} y={38} fontSize={10} fontWeight={700} fill="#5b5568" textAnchor="middle">
        LED Đ
      </text>
    </g>
  );
}

function InductorGlyph() {
  const loopXs = [-24, -12, 0, 12, 24];
  return (
    <g>
      <line x1={-36} y1={0} x2={36} y2={0} stroke="#211d35" strokeWidth={2} />
      {loopXs.map((cx) => (
        <ellipse
          key={cx}
          cx={cx}
          cy={0}
          rx={6.5}
          ry={12}
          fill="none"
          stroke="#b45309"
          strokeWidth={3}
        />
      ))}
      <circle cx={0} cy={-22} r={5} fill="#211d35" />
    </g>
  );
}
