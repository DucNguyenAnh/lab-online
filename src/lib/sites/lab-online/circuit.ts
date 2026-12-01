export type TerminalId =
  | "source.L"
  | "source.N"
  | "mcb.in"
  | "mcb.out"
  | "lamp.a"
  | "lamp.b"
  | "sw1.c"
  | "sw1.t1"
  | "sw1.t2"
  | "sw2.c"
  | "sw2.t1"
  | "sw2.t2";

export interface Point {
  x: number;
  y: number;
}

export const BOARD = { width: 880, height: 460 };

/** Fixed box geometry for each component, shared by the SVG wiring layer
 * and the HTML component layer so terminals line up exactly on the edges. */
export const LAYOUT = {
  source: { left: 30, top: 60, width: 150, height: 120 },
  mcb: { left: 270, top: 90, width: 100, height: 60 },
  lamp: { cx: 780, cy: 120, r: 48 },
  sw1: { left: 180, top: 290, width: 130, height: 140 },
  sw2: { left: 480, top: 290, width: 130, height: 140 },
};

/** Fixed terminal coordinates on the board, aligned to each component's box. */
export const TERMINALS: Record<TerminalId, Point> = {
  "source.L": { x: LAYOUT.source.left + LAYOUT.source.width, y: LAYOUT.source.top + 30 },
  "source.N": { x: LAYOUT.source.left + LAYOUT.source.width, y: LAYOUT.source.top + 90 },
  "mcb.in": { x: LAYOUT.mcb.left, y: LAYOUT.mcb.top + LAYOUT.mcb.height / 2 },
  "mcb.out": { x: LAYOUT.mcb.left + LAYOUT.mcb.width, y: LAYOUT.mcb.top + LAYOUT.mcb.height / 2 },
  "lamp.a": { x: LAYOUT.lamp.cx - 24, y: LAYOUT.lamp.cy + 42 },
  "lamp.b": { x: LAYOUT.lamp.cx + 24, y: LAYOUT.lamp.cy + 42 },
  "sw1.c": { x: LAYOUT.sw1.left + LAYOUT.sw1.width / 2, y: LAYOUT.sw1.top },
  "sw1.t1": { x: LAYOUT.sw1.left + 30, y: LAYOUT.sw1.top + LAYOUT.sw1.height },
  "sw1.t2": { x: LAYOUT.sw1.left + 100, y: LAYOUT.sw1.top + LAYOUT.sw1.height },
  "sw2.c": { x: LAYOUT.sw2.left + LAYOUT.sw2.width / 2, y: LAYOUT.sw2.top },
  "sw2.t1": { x: LAYOUT.sw2.left + 30, y: LAYOUT.sw2.top + LAYOUT.sw2.height },
  "sw2.t2": { x: LAYOUT.sw2.left + 100, y: LAYOUT.sw2.top + LAYOUT.sw2.height },
};

export const TERMINAL_LABEL: Record<TerminalId, string> = {
  "source.L": "L",
  "source.N": "N",
  "mcb.in": "Vào",
  "mcb.out": "Ra",
  "lamp.a": "A",
  "lamp.b": "B",
  "sw1.c": "0",
  "sw1.t1": "1",
  "sw1.t2": "2",
  "sw2.c": "0",
  "sw2.t1": "1",
  "sw2.t2": "2",
};

interface Edge {
  a: TerminalId;
  b: TerminalId;
  isLamp?: boolean;
}

/** Internal conductor paths that always exist inside a component (breaker
 * always closed, a working lamp always conducts, a switch only connects its
 * common terminal to whichever throw it's currently flipped to). */
export function internalEdges(switchState: { sw1: 1 | 2; sw2: 1 | 2 }): Edge[] {
  return [
    { a: "mcb.in", b: "mcb.out" },
    { a: "sw1.c", b: switchState.sw1 === 1 ? "sw1.t1" : "sw1.t2" },
    { a: "sw2.c", b: switchState.sw2 === 1 ? "sw2.t1" : "sw2.t2" },
    { a: "lamp.a", b: "lamp.b", isLamp: true },
  ];
}

export interface Wire {
  id: string;
  a: TerminalId;
  b: TerminalId;
  color: string;
}

export type CircuitStatus = "lit" | "short" | "open";

function connected(edges: Edge[], start: TerminalId, end: TerminalId, excludeLamp: boolean) {
  const adj = new Map<string, string[]>();
  for (const e of edges) {
    if (excludeLamp && e.isLamp) continue;
    (adj.get(e.a) ?? adj.set(e.a, []).get(e.a)!).push(e.b);
    (adj.get(e.b) ?? adj.set(e.b, []).get(e.b)!).push(e.a);
  }
  const visited = new Set<string>([start]);
  const queue: string[] = [start];
  while (queue.length) {
    const cur = queue.shift()!;
    if (cur === end) return true;
    for (const next of adj.get(cur) ?? []) {
      if (!visited.has(next)) {
        visited.add(next);
        queue.push(next);
      }
    }
  }
  return visited.has(end);
}

export function simulateCircuit(
  wires: Wire[],
  switchState: { sw1: 1 | 2; sw2: 1 | 2 }
): CircuitStatus {
  const edges: Edge[] = [...internalEdges(switchState), ...wires];
  if (connected(edges, "source.L", "source.N", true)) return "short";
  if (connected(edges, "source.L", "source.N", false)) return "lit";
  return "open";
}

export const WIRE_COLORS = ["#dc2626", "#2563eb", "#f59e0b", "#151515"];
