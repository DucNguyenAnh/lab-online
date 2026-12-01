"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Plus, X, RotateCcw, Sparkles, CircleCheck, CircleX, ClipboardList } from "lucide-react";
import {
  GATE_ORDER,
  GATES,
  CHALLENGES,
  evaluateCircuit,
  allCombinations,
  portKey,
  parsePortKey,
  type GNode,
  type GWire,
  type PortRef,
  type GateKind,
  type NodeType,
  type Challenge,
} from "@/lib/sites/lab-online/logic-gates";
import { GateSymbol } from "@/components/sites/lab-online/games/gate-symbol";
import { cn } from "@/lib/utils";

const BOARD_W = 1000;
const BOARD_H = 480;
const DRAG_THRESHOLD = 6;

const NODE_SIZE: Record<NodeType, { w: number; h: number }> = {
  INPUT: { w: 64, h: 64 },
  OUTPUT: { w: 64, h: 64 },
  GATE: { w: 96, h: 60 },
};

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function portPos(node: GNode, io: "in" | "out", port: number) {
  const size = NODE_SIZE[node.type];
  if (node.type === "INPUT") return { x: node.x + size.w, y: node.y + size.h / 2 };
  if (node.type === "OUTPUT") return { x: node.x, y: node.y + size.h / 2 };
  if (io === "out") return { x: node.x + size.w, y: node.y + size.h / 2 };
  const count = node.kind ? GATES[node.kind].inputs : 2;
  if (count === 1) return { x: node.x, y: node.y + size.h / 2 };
  return { x: node.x, y: node.y + (port === 0 ? size.h * 0.26 : size.h * 0.74) };
}

interface WireDrag {
  from: PortRef;
  x: number;
  y: number;
  moved: boolean;
}

interface ChallengeResult {
  ok: boolean;
  message: string;
}

function checkChallenge(challenge: Challenge, nodes: GNode[], wires: GWire[]): ChallengeResult {
  const inputNodes = nodes.filter((n) => n.type === "INPUT");
  const outputNodes = nodes.filter((n) => n.type === "OUTPUT");
  if (inputNodes.length !== challenge.inputLabels.length || outputNodes.length !== challenge.outputLabels.length) {
    return {
      ok: false,
      message: `Cần đúng ${challenge.inputLabels.length} khối đầu vào và ${challenge.outputLabels.length} khối đầu ra trên bảng mạch (hiện có ${inputNodes.length} đầu vào, ${outputNodes.length} đầu ra).`,
    };
  }
  const combos = allCombinations(inputNodes.length);
  for (const combo of combos) {
    const testNodes = nodes.map((n) => {
      const idx = inputNodes.indexOf(n);
      return n.type === "INPUT" ? { ...n, value: combo[idx] } : n;
    });
    const { values, stable } = evaluateCircuit(testNodes, wires);
    if (!stable) {
      return { ok: false, message: "Mạch chưa ổn định — có thể có vòng phản hồi. Kiểm tra lại cách nối dây." };
    }
    const got = outputNodes.map((o) => Boolean(values[o.id]));
    const want = challenge.target(combo);
    if (!got.every((v, i) => v === want[i])) {
      return {
        ok: false,
        message: `Sai khi đầu vào là (${combo.map((b) => (b ? 1 : 0)).join(", ")}) — thử lại logic của mạch.`,
      };
    }
  }
  return { ok: true, message: "Chính xác! Mạch hoạt động đúng với mọi tổ hợp đầu vào." };
}

export function LogicCircuitBuilder() {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const idRef = useRef(0);

  const [nodes, setNodes] = useState<GNode[]>([]);
  const [wires, setWires] = useState<GWire[]>([]);
  const [selectedPort, setSelectedPort] = useState<PortRef | null>(null);
  const [wireDrag, setWireDrag] = useState<WireDrag | null>(null);
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [result, setResult] = useState<ChallengeResult | null>(null);

  const nodeDragRef = useRef<{ id: string; offsetX: number; offsetY: number } | null>(null);
  const wireStartRef = useRef<{ x: number; y: number } | null>(null);
  const wireFromRef = useRef<PortRef | null>(null);
  const wireMovedRef = useRef(false);

  const localPoint = useCallback((clientX: number, clientY: number) => {
    const rect = boardRef.current?.getBoundingClientRect();
    return rect ? { x: clientX - rect.left, y: clientY - rect.top } : { x: clientX, y: clientY };
  }, []);

  const nodeById = useMemo(
    () => Object.fromEntries(nodes.map((n): [string, GNode] => [n.id, n])),
    [nodes]
  );
  const { values } = useMemo(() => evaluateCircuit(nodes, wires), [nodes, wires]);

  function nextLabel(type: NodeType, kind: GateKind | undefined, existing: GNode[]) {
    if (type === "GATE") return kind!;
    const count = existing.filter((n) => n.type === type).length;
    if (type === "INPUT") return String.fromCharCode(65 + count);
    return count === 0 ? "Y" : `Y${count + 1}`;
  }

  function addNode(type: NodeType, kind?: GateKind) {
    const id = `n${idRef.current++}`;
    setNodes((prev) => {
      const label = nextLabel(type, kind, prev);
      let x: number;
      let y: number;
      if (type === "INPUT") {
        const count = prev.filter((n) => n.type === "INPUT").length;
        x = 20;
        y = 20 + (count % 5) * 90;
      } else if (type === "OUTPUT") {
        const count = prev.filter((n) => n.type === "OUTPUT").length;
        x = BOARD_W - 100;
        y = 20 + (count % 5) * 90;
      } else {
        const count = prev.filter((n) => n.type === "GATE").length;
        x = 320 + (count % 3) * 190;
        y = 20 + Math.floor(count / 3) * 110;
      }
      const node: GNode = { id, type, kind, label, x, y, value: type === "INPUT" ? false : undefined };
      return [...prev, node];
    });
    setResult(null);
  }

  function removeNode(id: string) {
    setNodes((prev) => prev.filter((n) => n.id !== id));
    setWires((prev) => prev.filter((w) => w.fromNode !== id && w.toNode !== id));
    setSelectedPort((cur) => (cur && cur.nodeId === id ? null : cur));
    setResult(null);
  }

  function toggleInput(id: string) {
    setNodes((prev) => prev.map((n) => (n.id === id ? { ...n, value: !n.value } : n)));
  }

  function removeWire(id: string) {
    setWires((prev) => prev.filter((w) => w.id !== id));
    setResult(null);
  }

  function tryConnect(a: PortRef, b: PortRef) {
    let source: PortRef;
    let target: PortRef;
    if (a.io === "out" && b.io === "in") {
      source = a;
      target = b;
    } else if (a.io === "in" && b.io === "out") {
      source = b;
      target = a;
    } else {
      return;
    }
    const id = `w${idRef.current++}`;
    setWires((prev) => {
      const filtered = prev.filter((w) => !(w.toNode === target.nodeId && w.toPort === target.port));
      return [...filtered, { id, fromNode: source.nodeId, toNode: target.nodeId, toPort: target.port }];
    });
    setResult(null);
  }

  function clearAll() {
    setNodes([]);
    setWires([]);
    setSelectedPort(null);
    setResult(null);
  }

  function loadSample() {
    idRef.current = 0;
    const a: GNode = { id: "s-a", type: "INPUT", label: "A", x: 20, y: 40, value: false };
    const b: GNode = { id: "s-b", type: "INPUT", label: "B", x: 20, y: 160, value: false };
    const g: GNode = { id: "s-g", type: "GATE", kind: "AND", label: "AND", x: 340, y: 95 };
    const y: GNode = { id: "s-y", type: "OUTPUT", label: "Y", x: BOARD_W - 100, y: 100 };
    setNodes([a, b, g, y]);
    setWires([
      { id: "sw1", fromNode: "s-a", toNode: "s-g", toPort: 0 },
      { id: "sw2", fromNode: "s-b", toNode: "s-g", toPort: 1 },
      { id: "sw3", fromNode: "s-g", toNode: "s-y", toPort: 0 },
    ]);
    setSelectedPort(null);
    setResult(null);
  }

  function portHasWire(nodeId: string, io: "in" | "out", port: number) {
    if (io === "out") return wires.some((w) => w.fromNode === nodeId);
    return wires.some((w) => w.toNode === nodeId && w.toPort === port);
  }

  function handleNodePointerDown(id: string) {
    return (e: React.PointerEvent) => {
      e.preventDefault();
      const node = nodes.find((n) => n.id === id);
      if (!node) return;
      const p = localPoint(e.clientX, e.clientY);
      nodeDragRef.current = { id, offsetX: p.x - node.x, offsetY: p.y - node.y };
    };
  }

  useEffect(() => {
    function handleMove(e: PointerEvent) {
      const d = nodeDragRef.current;
      if (!d) return;
      const p = localPoint(e.clientX, e.clientY);
      setNodes((prev) =>
        prev.map((n) => {
          if (n.id !== d.id) return n;
          const size = NODE_SIZE[n.type];
          return {
            ...n,
            x: clamp(p.x - d.offsetX, 0, BOARD_W - size.w),
            y: clamp(p.y - d.offsetY, 0, BOARD_H - size.h),
          };
        })
      );
    }
    function handleUp() {
      nodeDragRef.current = null;
    }
    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleUp);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleUp);
    };
  }, [localPoint]);

  function handlePortDown(ref: PortRef) {
    return (e: React.PointerEvent) => {
      e.preventDefault();
      e.stopPropagation();
      wireStartRef.current = { x: e.clientX, y: e.clientY };
      wireFromRef.current = ref;
      wireMovedRef.current = false;
      const p = localPoint(e.clientX, e.clientY);
      setWireDrag({ from: ref, x: p.x, y: p.y, moved: false });
    };
  }

  useEffect(() => {
    if (!wireDrag) return;

    function handleMove(e: PointerEvent) {
      const start = wireStartRef.current;
      if (start && !wireMovedRef.current && Math.hypot(e.clientX - start.x, e.clientY - start.y) > DRAG_THRESHOLD) {
        wireMovedRef.current = true;
      }
      const p = localPoint(e.clientX, e.clientY);
      setWireDrag((d) => (d ? { ...d, x: p.x, y: p.y, moved: wireMovedRef.current } : d));
    }

    function handleUp(e: PointerEvent) {
      const from = wireFromRef.current;
      const wasDragged = wireMovedRef.current;
      if (from) {
        if (wasDragged) {
          const el = document.elementFromPoint(e.clientX, e.clientY);
          const targetEl = el?.closest<HTMLElement>("[data-port]");
          const toKey = targetEl?.getAttribute("data-port");
          const to = toKey ? parsePortKey(toKey) : null;
          if (to) tryConnect(from, to);
          setSelectedPort(null);
        } else {
          setSelectedPort((cur) => {
            if (!cur) return from;
            if (portKey(cur) === portKey(from)) return null;
            tryConnect(cur, from);
            return null;
          });
        }
      }
      setWireDrag(null);
      wireStartRef.current = null;
      wireFromRef.current = null;
      wireMovedRef.current = false;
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
  }, [wireDrag !== null, localPoint]);

  return (
    <div className="rounded-2xl border-2 border-[#211d35] bg-white p-4 shadow-[4px_4px_0px_#211d35] sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-black tracking-wide text-[#5b5568] uppercase">
          Thực hành tổng — Thiết kế mạch logic
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={loadSample}
            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#211d35] bg-white px-3 py-1.5 text-xs font-bold text-[#211d35] shadow-[2px_2px_0px_#211d35] transition hover:bg-[#f9f8fc]"
          >
            <Sparkles className="size-3.5" />
            Mạch mẫu
          </button>
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#211d35] bg-white px-3 py-1.5 text-xs font-bold text-[#211d35] shadow-[2px_2px_0px_#211d35] transition hover:bg-[#f9f8fc]"
          >
            <RotateCcw className="size-3.5" />
            Xoá hết
          </button>
        </div>
      </div>

      {/* Parts bin */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => addNode("INPUT")}
          className="inline-flex items-center gap-1 rounded-lg border-2 border-[#211d35] bg-[#eef2ff] px-2.5 py-1.5 text-xs font-black text-[#211d35] shadow-[2px_2px_0px_#211d35] transition hover:brightness-95"
        >
          <Plus className="size-3.5" />
          Đầu vào
        </button>
        <button
          type="button"
          onClick={() => addNode("OUTPUT")}
          className="inline-flex items-center gap-1 rounded-lg border-2 border-[#211d35] bg-[#fef3c7] px-2.5 py-1.5 text-xs font-black text-[#211d35] shadow-[2px_2px_0px_#211d35] transition hover:brightness-95"
        >
          <Plus className="size-3.5" />
          Đầu ra
        </button>
        {GATE_ORDER.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => addNode("GATE", k)}
            className="inline-flex items-center gap-1 rounded-lg border-2 border-[#211d35] px-2.5 py-1.5 text-xs font-black text-white shadow-[2px_2px_0px_#211d35] transition hover:brightness-95"
            style={{ backgroundColor: GATES[k].color }}
          >
            <Plus className="size-3.5" />
            {k}
          </button>
        ))}
      </div>

      <p className="mt-2 text-xs font-semibold text-[#8a8396]">
        Bấm linh kiện để thêm vào bảng mạch, kéo cả khối để sắp xếp lại. Rê từ 1 chấm tròn sang
        chấm khác để nối dây, bấm vào dây để xoá.
      </p>
      <p className="mt-1 text-center text-[11px] font-semibold text-[#8a8396] sm:hidden">
        ← Vuốt ngang trong khung bên dưới để xem toàn bộ bảng mạch →
      </p>

      {/* Board */}
      <div className="relative mt-3 overflow-x-auto rounded-2xl border-2 border-[#211d35] bg-[#f6f5fb]">
        <div
          ref={boardRef}
          className="relative touch-none select-none"
          style={{ width: BOARD_W, height: BOARD_H, minWidth: BOARD_W }}
        >
          {nodes.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm font-semibold text-[#9c94ab]">
              Bảng mạch trống — bấm các nút linh kiện phía trên để bắt đầu lắp mạch.
            </div>
          )}

          <svg width={BOARD_W} height={BOARD_H} className="pointer-events-none absolute inset-0">
            {wires.map((w) => {
              const fromNode = nodeById[w.fromNode];
              const toNode = nodeById[w.toNode];
              if (!fromNode || !toNode) return null;
              const a = portPos(fromNode, "out", 0);
              const b = portPos(toNode, "in", w.toPort);
              const high = Boolean(values[w.fromNode]);
              return (
                <g key={w.id} className="pointer-events-auto cursor-pointer" onClick={() => removeWire(w.id)}>
                  <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="transparent" strokeWidth={14} />
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={high ? "#16a34a" : "#b9b4c4"}
                    strokeWidth={3}
                    strokeLinecap="round"
                  />
                  {high && (
                    <line
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke="#86efac"
                      strokeWidth={3}
                      strokeLinecap="round"
                      strokeDasharray="6 9"
                      className="lab-current-flow"
                      style={{ animationDuration: "0.6s" }}
                    />
                  )}
                </g>
              );
            })}
            {wireDrag?.moved && (
              <line
                x1={portPos(nodeById[wireDrag.from.nodeId], wireDrag.from.io, wireDrag.from.port).x}
                y1={portPos(nodeById[wireDrag.from.nodeId], wireDrag.from.io, wireDrag.from.port).y}
                x2={wireDrag.x}
                y2={wireDrag.y}
                stroke="#4f46e5"
                strokeWidth={3}
                strokeLinecap="round"
                strokeDasharray="2 6"
              />
            )}
          </svg>

          {nodes.map((node) => {
            const size = NODE_SIZE[node.type];
            if (node.type === "INPUT") {
              return (
                <div
                  key={node.id}
                  onPointerDown={handleNodePointerDown(node.id)}
                  className="absolute flex cursor-grab flex-col items-center justify-center gap-1 rounded-xl border-2 border-[#211d35] bg-[#eef2ff] shadow-[2px_2px_0px_#211d35] active:cursor-grabbing"
                  style={{ left: node.x, top: node.y, width: size.w, height: size.h }}
                >
                  <DeleteButton onDelete={() => removeNode(node.id)} />
                  <span className="text-xs font-black text-[#211d35]">{node.label}</span>
                  <button
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => toggleInput(node.id)}
                    className={cn(
                      "flex size-7 items-center justify-center rounded-full border-2 border-[#211d35] text-[11px] font-black transition",
                      node.value ? "bg-[#16a34a] text-white" : "bg-white text-[#211d35]"
                    )}
                  >
                    {node.value ? "1" : "0"}
                  </button>
                  <Port nodeId={node.id} io="out" port={0} active={portHasWire(node.id, "out", 0)}
                    selected={selectedPort?.nodeId === node.id && selectedPort.io === "out"}
                    onDown={handlePortDown({ nodeId: node.id, io: "out", port: 0 })}
                    style={{ right: -8, top: "50%", transform: "translateY(-50%)" }}
                  />
                </div>
              );
            }
            if (node.type === "OUTPUT") {
              const lit = Boolean(values[node.id]);
              return (
                <div
                  key={node.id}
                  onPointerDown={handleNodePointerDown(node.id)}
                  className={cn(
                    "absolute flex cursor-grab flex-col items-center justify-center gap-1 rounded-full border-2 border-[#211d35] shadow-[2px_2px_0px_#211d35] active:cursor-grabbing",
                    lit ? "bg-[#fef3c7]" : "bg-white"
                  )}
                  style={{
                    left: node.x,
                    top: node.y,
                    width: size.w,
                    height: size.h,
                    boxShadow: lit
                      ? "0 0 16px 4px rgba(250,204,21,0.5), 2px 2px 0px #211d35"
                      : undefined,
                  }}
                >
                  <DeleteButton onDelete={() => removeNode(node.id)} />
                  <span className={cn("text-xs font-black", lit ? "text-[#f59e0b]" : "text-[#9c94ab]")}>
                    {node.label}
                  </span>
                  <span className={cn("text-sm font-black", lit ? "text-[#f59e0b]" : "text-[#9c94ab]")}>
                    {lit ? "1" : "0"}
                  </span>
                  <Port nodeId={node.id} io="in" port={0} active={portHasWire(node.id, "in", 0)}
                    selected={selectedPort?.nodeId === node.id && selectedPort.io === "in"}
                    onDown={handlePortDown({ nodeId: node.id, io: "in", port: 0 })}
                    style={{ left: -8, top: "50%", transform: "translateY(-50%)" }}
                  />
                </div>
              );
            }
            // GATE
            const kind = node.kind!;
            const info = GATES[kind];
            const inputCount = info.inputs;
            const out = Boolean(values[node.id]);
            return (
              <div
                key={node.id}
                onPointerDown={handleNodePointerDown(node.id)}
                className="absolute flex cursor-grab flex-col items-center justify-center gap-0.5 rounded-xl border-2 border-[#211d35] bg-white shadow-[2px_2px_0px_#211d35] active:cursor-grabbing"
                style={{ left: node.x, top: node.y, width: size.w, height: size.h, color: info.color }}
              >
                <DeleteButton onDelete={() => removeNode(node.id)} />
                <GateSymbol kind={kind} active={out} className="size-8" />
                <span className="text-[10px] font-black" style={{ color: "#211d35" }}>
                  {kind}
                </span>

                {inputCount === 1 ? (
                  <Port nodeId={node.id} io="in" port={0} active={portHasWire(node.id, "in", 0)}
                    selected={selectedPort?.nodeId === node.id && selectedPort.io === "in" && selectedPort.port === 0}
                    onDown={handlePortDown({ nodeId: node.id, io: "in", port: 0 })}
                    style={{ left: -8, top: "50%", transform: "translateY(-50%)" }}
                  />
                ) : (
                  <>
                    <Port nodeId={node.id} io="in" port={0} active={portHasWire(node.id, "in", 0)}
                      selected={selectedPort?.nodeId === node.id && selectedPort.io === "in" && selectedPort.port === 0}
                      onDown={handlePortDown({ nodeId: node.id, io: "in", port: 0 })}
                      style={{ left: -8, top: "26%", transform: "translateY(-50%)" }}
                    />
                    <Port nodeId={node.id} io="in" port={1} active={portHasWire(node.id, "in", 1)}
                      selected={selectedPort?.nodeId === node.id && selectedPort.io === "in" && selectedPort.port === 1}
                      onDown={handlePortDown({ nodeId: node.id, io: "in", port: 1 })}
                      style={{ left: -8, top: "74%", transform: "translateY(-50%)" }}
                    />
                  </>
                )}
                <Port nodeId={node.id} io="out" port={0} active={portHasWire(node.id, "out", 0)}
                  selected={selectedPort?.nodeId === node.id && selectedPort.io === "out"}
                  onDown={handlePortDown({ nodeId: node.id, io: "out", port: 0 })}
                  style={{ right: -8, top: "50%", transform: "translateY(-50%)" }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Challenges */}
      <div className="mt-4 rounded-xl border-2 border-dashed border-[#211d35]/25 bg-[#f9f8fc] p-3">
        <p className="mb-2 flex items-center gap-1.5 text-[11px] font-black tracking-wide text-[#5b5568] uppercase">
          <ClipboardList className="size-3.5" />
          Thử thách thiết kế (tuỳ chọn)
        </p>
        <div className="flex flex-wrap gap-1.5">
          {CHALLENGES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setChallenge(c);
                setResult(null);
              }}
              className={cn(
                "rounded-lg border-2 border-[#211d35] px-2.5 py-1.5 text-[11px] font-bold transition",
                challenge?.id === c.id ? "bg-[#4f46e5] text-white" : "bg-white text-[#211d35] hover:bg-[#f1eefa]"
              )}
            >
              {c.title}
            </button>
          ))}
        </div>

        {challenge && (
          <div className="mt-3 rounded-lg border-2 border-[#211d35] bg-white p-3">
            <p className="text-xs leading-relaxed text-[#211d35]">{challenge.description}</p>
            <p className="mt-1.5 text-[11px] font-semibold text-[#8a8396]">
              Yêu cầu: {challenge.inputLabels.length} đầu vào ({challenge.inputLabels.join(", ")}) và{" "}
              {challenge.outputLabels.length} đầu ra ({challenge.outputLabels.join(", ")}).
            </p>
            <button
              type="button"
              onClick={() => setResult(checkChallenge(challenge, nodes, wires))}
              className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border-2 border-[#211d35] bg-[#16a34a] px-3 py-1.5 text-xs font-bold text-white shadow-[2px_2px_0px_#211d35] transition hover:brightness-95"
            >
              Kiểm tra mạch
            </button>
          </div>
        )}

        {result && (
          <div
            className={cn(
              "mt-2.5 flex items-start gap-2 rounded-lg border-2 border-[#211d35] px-3 py-2 text-xs font-bold text-[#211d35]",
              result.ok ? "bg-[#dcfce7]" : "bg-[#fee2e2]"
            )}
          >
            {result.ok ? (
              <CircleCheck className="mt-0.5 size-4 shrink-0 text-[#16a34a]" />
            ) : (
              <CircleX className="mt-0.5 size-4 shrink-0 text-[#dc2626]" />
            )}
            {result.message}
          </div>
        )}
      </div>
    </div>
  );
}

function DeleteButton({ onDelete }: { onDelete: () => void }) {
  return (
    <button
      type="button"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={onDelete}
      aria-label="Xoá khối này"
      className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full border-2 border-[#211d35] bg-white text-[#dc2626] shadow-[1px_1px_0px_#211d35] hover:bg-[#fee2e2]"
    >
      <X className="size-3" />
    </button>
  );
}

function Port({
  nodeId,
  io,
  port,
  active,
  selected,
  onDown,
  style,
}: {
  nodeId: string;
  io: "in" | "out";
  port: number;
  active: boolean;
  selected: boolean;
  onDown: (e: React.PointerEvent) => void;
  style: React.CSSProperties;
}) {
  return (
    <button
      type="button"
      data-port={portKey({ nodeId, io, port })}
      onPointerDown={onDown}
      aria-label={io === "in" ? "Cực đầu vào" : "Cực đầu ra"}
      className={cn(
        "absolute size-4 touch-none rounded-full border-2 border-[#211d35] transition",
        selected
          ? "scale-125 bg-[#f9a8d4]"
          : active
            ? "bg-[#211d35]"
            : "cursor-grab bg-white hover:scale-110 active:cursor-grabbing"
      )}
      style={style}
    />
  );
}
