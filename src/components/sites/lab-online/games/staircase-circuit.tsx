"use client";

import { useEffect, useRef, useState } from "react";
import {
  Zap,
  Lightbulb,
  Plug,
  RotateCcw,
  Power,
  PowerOff,
  PartyPopper,
  TriangleAlert,
  CircleAlert,
  Info,
} from "lucide-react";
import {
  TERMINALS,
  LAYOUT,
  BOARD,
  WIRE_COLORS,
  internalEdges,
  simulateCircuit,
  type TerminalId,
  type Wire,
  type CircuitStatus,
} from "@/lib/sites/lab-online/circuit";
import { cn } from "@/lib/utils";

const DRAG_THRESHOLD = 6;

function wireKey(a: TerminalId, b: TerminalId) {
  return [a, b].sort().join("|");
}

interface DragLine {
  from: TerminalId;
  x: number;
  y: number;
  moved: boolean;
}

export function StaircaseCircuit() {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const startRef = useRef<{ x: number; y: number } | null>(null);
  const fromRef = useRef<TerminalId | null>(null);
  const movedRef = useRef(false);

  const [wires, setWires] = useState<Wire[]>([]);
  const [selected, setSelected] = useState<TerminalId | null>(null);
  const [drag, setDrag] = useState<DragLine | null>(null);
  const [wireColor, setWireColor] = useState(WIRE_COLORS[0]);
  const [switchState, setSwitchState] = useState<{ sw1: 1 | 2; sw2: 1 | 2 }>({ sw1: 1, sw2: 1 });
  const [powered, setPowered] = useState(false);
  const [status, setStatus] = useState<CircuitStatus | null>(null);
  const [blocked, setBlocked] = useState(false);

  function flashBlocked() {
    setBlocked(true);
    setTimeout(() => setBlocked(false), 500);
  }

  function addWire(a: TerminalId, b: TerminalId) {
    if (a === b) return;
    const key = wireKey(a, b);
    setWires((prev) => {
      if (prev.some((w) => wireKey(w.a, w.b) === key)) return prev;
      return [...prev, { id: `${key}-${prev.length}`, a, b, color: wireColor }];
    });
    setStatus(null);
  }

  function removeWire(id: string) {
    if (powered) {
      flashBlocked();
      return;
    }
    setWires((prev) => prev.filter((w) => w.id !== id));
    setStatus(null);
  }

  function reset() {
    setWires([]);
    setSelected(null);
    setPowered(false);
    setStatus(null);
    setSwitchState({ sw1: 1, sw2: 1 });
  }

  function handlePowerClick() {
    if (powered) {
      setPowered(false);
      setStatus(null);
      return;
    }
    setStatus(simulateCircuit(wires, switchState));
    setPowered(true);
  }

  function toggleSwitch(which: "sw1" | "sw2") {
    const next = { ...switchState, [which]: switchState[which] === 1 ? 2 : 1 } as typeof switchState;
    setSwitchState(next);
    if (powered) setStatus(simulateCircuit(wires, next));
  }

  function localPoint(clientX: number, clientY: number) {
    const rect = boardRef.current?.getBoundingClientRect();
    if (!rect) return { x: clientX, y: clientY };
    return { x: clientX - rect.left, y: clientY - rect.top };
  }

  function handleTerminalDown(id: TerminalId) {
    return (e: React.PointerEvent) => {
      if (powered) {
        flashBlocked();
        return;
      }
      e.preventDefault();
      startRef.current = { x: e.clientX, y: e.clientY };
      fromRef.current = id;
      movedRef.current = false;
      const p = localPoint(e.clientX, e.clientY);
      setDrag({ from: id, x: p.x, y: p.y, moved: false });
    };
  }

  useEffect(() => {
    if (!drag) return;

    function handleMove(e: PointerEvent) {
      const start = startRef.current;
      if (start && !movedRef.current && Math.hypot(e.clientX - start.x, e.clientY - start.y) > DRAG_THRESHOLD) {
        movedRef.current = true;
      }
      const p = localPoint(e.clientX, e.clientY);
      setDrag((d) => (d ? { ...d, x: p.x, y: p.y, moved: movedRef.current } : d));
    }

    function handleUp(e: PointerEvent) {
      const from = fromRef.current;
      const wasDragged = movedRef.current;
      if (from) {
        if (wasDragged) {
          const el = document.elementFromPoint(e.clientX, e.clientY);
          const targetEl = el?.closest<HTMLElement>("[data-terminal]");
          const to = targetEl?.getAttribute("data-terminal") as TerminalId | null;
          if (to && to !== from) addWire(from, to);
          setSelected(null);
        } else {
          setSelected((cur) => {
            if (cur === null) return from;
            if (cur === from) return null;
            addWire(cur, from);
            return null;
          });
        }
      }
      setDrag(null);
      startRef.current = null;
      fromRef.current = null;
      movedRef.current = false;
    }

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleUp);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drag !== null]);

  const lit = status === "lit";
  const short = status === "short";

  return (
    <div
      className={cn(
        "rounded-2xl border-2 border-[#211d35] bg-white p-4 shadow-[4px_4px_0px_#211d35] sm:p-5",
        short && "animate-[shake_0.4s_ease-in-out]"
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-[#5b5568]">Màu dây:</span>
          {WIRE_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setWireColor(c)}
              aria-label={`Chọn màu dây ${c}`}
              className={cn(
                "size-6 rounded-full border-2 border-[#211d35] transition",
                wireColor === c && "ring-2 ring-offset-1 ring-[#211d35]"
              )}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>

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
            onClick={handlePowerClick}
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

      <p className="mt-2 text-xs font-semibold text-[#8a8396]">
        Rê từ 1 cực kéo thả sang cực kia để nối dây. Bấm vào dây để xoá.
      </p>
      <p className="mt-1 text-center text-[11px] font-semibold text-[#8a8396] sm:hidden">
        ← Vuốt ngang trong khung bên dưới để xem toàn bộ bảng mạch →
      </p>

      {/* Board */}
      <div className="relative mt-3 overflow-x-auto rounded-2xl border-2 border-[#211d35] bg-[#f6f5fb]">
        <div
          ref={boardRef}
          className="relative touch-none select-none"
          style={{ width: BOARD.width, height: BOARD.height, minWidth: BOARD.width }}
        >
          <ComponentBox box={LAYOUT.source} label="Nguồn AC 220V">
            <Plug className="size-9 text-[#4f46e5]" />
          </ComponentBox>

          <ComponentBox box={LAYOUT.mcb} label="Aptomat" tone={short ? "danger" : "default"}>
            <Zap className={cn("size-7", short ? "text-[#dc2626] lab-flicker-fast" : "text-[#f59e0b]")} />
          </ComponentBox>

          <SwitchBox
            box={LAYOUT.sw1}
            label="Công tắc 1"
            position={switchState.sw1}
            onToggle={() => toggleSwitch("sw1")}
          />
          <SwitchBox
            box={LAYOUT.sw2}
            label="Công tắc 2"
            position={switchState.sw2}
            onToggle={() => toggleSwitch("sw2")}
          />

          <div
            className="absolute flex flex-col items-center"
            style={{
              left: LAYOUT.lamp.cx - LAYOUT.lamp.r,
              top: LAYOUT.lamp.cy - LAYOUT.lamp.r,
              width: LAYOUT.lamp.r * 2,
            }}
          >
            {lit && (
              <span
                className="absolute inset-0 -z-10 rounded-full bg-[#fde68a]"
                style={{ animation: "glow-pulse 1.4s ease-in-out infinite" }}
              />
            )}
            <span
              className={cn(
                "flex items-center justify-center rounded-full border-2 border-[#211d35] bg-white",
                lit && "bg-[#fef3c7]"
              )}
              style={{ width: LAYOUT.lamp.r * 2, height: LAYOUT.lamp.r * 2 }}
            >
              <Lightbulb
                className={cn("size-10", lit ? "fill-[#f59e0b] text-[#f59e0b]" : "text-[#9c94ab]")}
              />
            </span>
            <span className="mt-1.5 text-xs font-bold text-[#5b5568]">Bóng đèn</span>
          </div>

          {/* Wires + internal connections */}
          <svg width={BOARD.width} height={BOARD.height} className="pointer-events-none absolute inset-0">
            {internalEdges(switchState).map((e, i) => {
              const a = TERMINALS[e.a];
              const b = TERMINALS[e.b];
              return (
                <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#9c94ab" strokeWidth={2} strokeDasharray="4 4" />
              );
            })}
            {wires.map((w) => {
              const a = TERMINALS[w.a];
              const b = TERMINALS[w.b];
              return (
                <g key={w.id} className="pointer-events-auto cursor-pointer" onClick={() => removeWire(w.id)}>
                  <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="transparent" strokeWidth={16} />
                  <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={w.color} strokeWidth={4} strokeLinecap="round" />
                </g>
              );
            })}
            {drag?.moved && (
              <line
                x1={TERMINALS[drag.from].x}
                y1={TERMINALS[drag.from].y}
                x2={drag.x}
                y2={drag.y}
                stroke={wireColor}
                strokeWidth={4}
                strokeLinecap="round"
                strokeDasharray="2 6"
              />
            )}
            {/* Current-flow / overload effect on top of the real wires */}
            {(lit || short) &&
              wires.map((w) => {
                const a = TERMINALS[w.a];
                const b = TERMINALS[w.b];
                return (
                  <line
                    key={`flow-${w.id}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={short ? "#dc2626" : "#fde68a"}
                    strokeWidth={short ? 4 : 3}
                    strokeLinecap="round"
                    strokeDasharray={short ? undefined : "6 9"}
                    className={short ? "lab-flicker-fast" : "lab-current-flow"}
                    style={{ animationDuration: short ? "0.3s" : "0.5s" }}
                  />
                );
              })}
          </svg>

          {/* Terminals */}
          {(Object.keys(TERMINALS) as TerminalId[]).map((id) => {
            const p = TERMINALS[id];
            const isSelected = selected === id;
            const hasWire = wires.some((w) => w.a === id || w.b === id);
            return (
              <button
                key={id}
                type="button"
                data-terminal={id}
                onPointerDown={handleTerminalDown(id)}
                className={cn(
                  "absolute flex size-5 -translate-x-1/2 -translate-y-1/2 touch-none items-center justify-center rounded-full border-2 border-[#211d35] transition",
                  isSelected
                    ? "scale-125 bg-[#f9a8d4]"
                    : hasWire
                      ? "bg-[#211d35]"
                      : "cursor-grab bg-white hover:scale-110 active:cursor-grabbing"
                )}
                style={{ left: p.x, top: p.y }}
              />
            );
          })}

          {blocked && (
            <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-white/80">
              <span className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#211d35] bg-[#fee2e2] px-3 py-1.5 text-xs font-bold text-[#211d35] shadow-[2px_2px_0px_#211d35]">
                <CircleAlert className="size-3.5" />
                Hãy ngắt nguồn trước khi đấu lại dây!
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Status banner */}
      {status && (
        <div
          className={cn(
            "mt-4 flex items-center justify-center gap-2 rounded-xl border-2 border-[#211d35] px-5 py-2.5 text-center text-sm font-bold text-[#211d35] shadow-[3px_3px_0px_#211d35]",
            lit && "bg-[#dcfce7]",
            short && "bg-[#fee2e2]",
            status === "open" && "bg-[#f2f0f8]"
          )}
        >
          {lit && (
            <>
              <PartyPopper className="size-4 text-[#16a34a]" />
              Mạch đúng! Đèn sáng — thử bấm công tắc 1 hoặc 2 để tắt/bật đèn từ 2 nơi.
            </>
          )}
          {short && (
            <>
              <TriangleAlert className="size-4 text-[#dc2626]" />
              Chập mạch! Aptomat đã ngắt để bảo vệ — kiểm tra lại dây nối, tránh nối tắt nguồn.
            </>
          )}
          {status === "open" && (
            <>
              <Info className="size-4 text-[#5b5568]" />
              Mạch hở, đèn chưa sáng. Kiểm tra lại các đầu dây theo thứ tự trong gợi ý.
            </>
          )}
        </div>
      )}
    </div>
  );
}

function ComponentBox({
  box,
  label,
  children,
  tone = "default",
}: {
  box: { left: number; top: number; width: number; height: number };
  label: string;
  children: React.ReactNode;
  tone?: "default" | "danger";
}) {
  return (
    <div
      className={cn(
        "absolute flex flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-[#211d35] shadow-[2px_2px_0px_#211d35]",
        tone === "danger" ? "bg-[#fee2e2]" : "bg-white"
      )}
      style={{ left: box.left, top: box.top, width: box.width, height: box.height }}
    >
      {children}
      <span className="px-1 text-center text-xs font-bold text-[#5b5568]">{label}</span>
    </div>
  );
}

function SwitchBox({
  box,
  label,
  position,
  onToggle,
}: {
  box: { left: number; top: number; width: number; height: number };
  label: string;
  position: 1 | 2;
  onToggle: () => void;
}) {
  return (
    <div
      className="absolute flex flex-col items-center gap-2 rounded-xl border-2 border-[#211d35] bg-white p-2 shadow-[2px_2px_0px_#211d35]"
      style={{ left: box.left, top: box.top, width: box.width, height: box.height }}
    >
      <span className="mt-1 text-xs font-bold text-[#5b5568]">{label}</span>
      <button
        type="button"
        onClick={onToggle}
        aria-label={`Bật ${label} sang vị trí còn lại`}
        className="relative flex h-9 w-20 items-center rounded-full border-2 border-[#211d35] bg-[#f1eefa] p-1 shadow-[2px_2px_0px_#211d35] transition hover:brightness-95"
      >
        <span
          className={cn(
            "absolute flex size-7 items-center justify-center rounded-full border-2 border-[#211d35] bg-[#f9a8d4] text-[11px] font-black text-[#211d35] transition-transform duration-200",
            position === 2 && "translate-x-[42px]"
          )}
        >
          {position}
        </span>
      </button>
      <span className="text-[10px] font-semibold text-[#8a8396]">Bấm để đổi vị trí</span>
    </div>
  );
}
