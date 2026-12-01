"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

type Phase = "red" | "yellow" | "green" | "off";

const CLEARANCE_MS = 1000; // short all-red safety gap before the cross street gets green

const PHASE_LABEL: Record<Phase, string> = { red: "ĐỎ", yellow: "VÀNG", green: "XANH", off: "—" };
const PHASE_TEXT_COLOR: Record<Phase, string> = {
  red: "text-[#f87171]",
  yellow: "text-[#fde047]",
  green: "text-[#4ade80]",
  off: "text-[#8a94a6]",
};

function phaseOf(redOn: boolean, yellowOn: boolean, greenOn: boolean): Phase {
  if (greenOn) return "green";
  if (yellowOn) return "yellow";
  if (redOn) return "red";
  return "off";
}

function SignalHead({ phase }: { phase: Phase }) {
  const bulb = (color: "red" | "yellow" | "green") => {
    const active = phase === color;
    const hex = color === "red" ? "#ef4444" : color === "yellow" ? "#facc15" : "#22c55e";
    return (
      <span
        className="size-3 rounded-full border border-black/30 sm:size-3.5"
        style={{
          backgroundColor: active ? hex : "#2a3240",
          boxShadow: active ? `0 0 8px 2px ${hex}99` : undefined,
        }}
      />
    );
  };
  return (
    <div className="flex flex-col items-center gap-1 rounded-md border border-black/40 bg-[#1b212c] p-1 shadow-[0_0_0_1px_rgba(255,255,255,0.03)]">
      {bulb("red")}
      {bulb("yellow")}
      {bulb("green")}
    </div>
  );
}

function Car({
  className,
  color,
  crossed,
  translate,
}: {
  className?: string;
  color: string;
  crossed: boolean;
  translate: string;
}) {
  return (
    <div
      className={cn("absolute rounded-sm transition-all duration-700 ease-in-out", className)}
      style={{
        backgroundColor: color,
        opacity: crossed ? 0 : 1,
        transform: crossed ? translate : undefined,
      }}
    />
  );
}

export function TrafficIntersection({
  redOn,
  yellowOn,
  greenOn,
}: {
  redOn: boolean;
  yellowOn: boolean;
  greenOn: boolean;
}) {
  const aPhase = phaseOf(redOn, yellowOn, greenOn);

  const [now, setNow] = useState(0);
  const [aSince, setASince] = useState(0);
  const [bSince, setBSince] = useState(0);
  const [cycleLen, setCycleLen] = useState<number | null>(null);
  const cycleStartsRef = useRef<number[]>([]);

  // Live clock tick so the elapsed-time readouts update continuously.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 200);
    return () => clearInterval(id);
  }, []);

  // Direction A changed phase: stamp the transition and, on each new green,
  // refine the measured total cycle length from the gaps between greens.
  useEffect(() => {
    const t = Date.now();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setASince(t);
    if (aPhase === "green") {
      const starts = [...cycleStartsRef.current, t].slice(-4);
      cycleStartsRef.current = starts;
      if (starts.length >= 2) {
        const diffs = starts.slice(1).map((v, i) => v - starts[i]);
        setCycleLen(diffs.reduce((a, b) => a + b, 0) / diffs.length);
      }
    }
  }, [aPhase]);

  // Direction B is derived: it may go only while A has been red for at
  // least CLEARANCE_MS (a short all-red safety gap), and must stop the
  // instant A leaves red. This is a pure function of already-reactive state.
  const bPhase: Phase = aPhase === "red" && now - aSince >= CLEARANCE_MS ? "green" : "red";

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setBSince(Date.now());
  }, [bPhase]);

  const aElapsedS = Math.max(0, now - aSince) / 1000;
  const bElapsedS = Math.max(0, now - bSince) / 1000;
  const cycleLabel = cycleLen ? `~${Math.round(cycleLen / 100) / 10}s` : "đang đo…";

  const aGo = aPhase === "green";
  const bGo = bPhase === "green";

  return (
    <div className="overflow-hidden rounded-xl border-2 border-[#211d35] bg-[#0b1220] shadow-[3px_3px_0px_#211d35]">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#39465c] bg-[#132033] px-2.5 py-1 text-[10px] font-black tracking-wide text-[#7dd3fc] uppercase">
          <MapPin className="size-3" />
          Mô hình ngã tư trực quan · chu kỳ {cycleLabel}
        </span>
        <span className="text-[11px] font-bold text-[#cbd5e1]">
          A: <span className={PHASE_TEXT_COLOR[aPhase]}>{PHASE_LABEL[aPhase]}</span>{" "}
          <span className="text-[#64748b]">({aElapsedS.toFixed(1)}s)</span>
          <span className="mx-1.5 text-[#475569]">·</span>
          B: <span className={PHASE_TEXT_COLOR[bPhase]}>{PHASE_LABEL[bPhase]}</span>{" "}
          <span className="text-[#64748b]">({bElapsedS.toFixed(1)}s)</span>
        </span>
      </div>

      <div className="relative mx-3 mb-3 h-48 overflow-hidden rounded-lg bg-[#132114]">
        {/* vertical road (direction A) */}
        <div className="absolute inset-y-0 left-1/2 w-14 -translate-x-1/2 bg-[#1c2a1e]">
          <div className="absolute inset-y-0 left-1/2 w-0 -translate-x-1/2 border-l-2 border-dashed border-white/25" />
        </div>
        {/* horizontal road (direction B) */}
        <div className="absolute inset-x-0 top-1/2 h-14 -translate-y-1/2 bg-[#1c2a1e]">
          <div className="absolute inset-x-0 top-1/2 h-0 -translate-y-1/2 border-t-2 border-dashed border-white/25" />
        </div>

        {/* signal heads: A controls the vertical road, B the horizontal road */}
        <div className="absolute top-[calc(50%+42px)] left-[calc(50%-44px)]">
          <SignalHead phase={aPhase} />
        </div>
        <div className="absolute top-[calc(50%-44px)] left-[calc(50%+22px)]">
          <SignalHead phase={bPhase} />
        </div>

        {/* cars queued on each approach, inching into the intersection when their light is green */}
        <Car
          className="top-[8px] left-[calc(50%-24px)] h-9 w-5"
          color="#a855f7"
          crossed={aGo}
          translate="translateY(70px)"
        />
        <Car
          className="bottom-[8px] left-[calc(50%+6px)] h-9 w-5"
          color="#22c55e"
          crossed={aGo}
          translate="translateY(-70px)"
        />
        <Car
          className="top-[calc(50%-24px)] left-[10px] h-5 w-9"
          color="#3b82f6"
          crossed={bGo}
          translate="translateX(70px)"
        />
        <Car
          className="top-[calc(50%+6px)] right-[10px] h-5 w-9"
          color="#f97316"
          crossed={bGo}
          translate="translateX(-70px)"
        />

        <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[9px] font-semibold text-[#4b5a4e]">
          Mô hình giáo dục — không dùng để điều khiển hệ thống giao thông thực tế
        </span>
      </div>
    </div>
  );
}
