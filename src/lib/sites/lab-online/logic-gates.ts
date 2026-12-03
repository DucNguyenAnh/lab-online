export type GateKind = "AND" | "OR" | "NOT" | "NAND" | "NOR" | "XOR";

export interface GateInfo {
  kind: GateKind;
  label: string;
  inputs: 1 | 2;
  description: string;
  color: string;
  evaluate: (inputs: boolean[]) => boolean;
}

export const GATE_ORDER: GateKind[] = ["AND", "OR", "NOT", "NAND", "NOR", "XOR"];

export const GATES: Record<GateKind, GateInfo> = {
  AND: {
    kind: "AND",
    label: "AND",
    inputs: 2,
    color: "#4f46e5",
    description: "Đầu ra = 1 chỉ khi TẤT CẢ đầu vào đều bằng 1 (giống 2 công tắc mắc nối tiếp).",
    evaluate: ([a, b]) => Boolean(a) && Boolean(b),
  },
  OR: {
    kind: "OR",
    label: "OR",
    inputs: 2,
    color: "#16a34a",
    description: "Đầu ra = 1 khi CÓ ÍT NHẤT MỘT đầu vào bằng 1 (giống 2 công tắc mắc song song).",
    evaluate: ([a, b]) => Boolean(a) || Boolean(b),
  },
  NOT: {
    kind: "NOT",
    label: "NOT",
    inputs: 1,
    color: "#f59e0b",
    description: "Đầu ra luôn đảo ngược đầu vào: 0 thành 1, 1 thành 0.",
    evaluate: ([a]) => !a,
  },
  NAND: {
    kind: "NAND",
    label: "NAND",
    inputs: 2,
    color: "#dc2626",
    description: "Đảo ngược của AND: đầu ra = 0 chỉ khi cả hai đầu vào đều bằng 1.",
    evaluate: ([a, b]) => !(Boolean(a) && Boolean(b)),
  },
  NOR: {
    kind: "NOR",
    label: "NOR",
    inputs: 2,
    color: "#be185d",
    description: "Đảo ngược của OR: đầu ra = 1 chỉ khi cả hai đầu vào đều bằng 0.",
    evaluate: ([a, b]) => !(Boolean(a) || Boolean(b)),
  },
  XOR: {
    kind: "XOR",
    label: "XOR",
    inputs: 2,
    color: "#7c3aed",
    description: "Đầu ra = 1 khi hai đầu vào KHÁC nhau (0-1 hoặc 1-0).",
    evaluate: ([a, b]) => Boolean(a) !== Boolean(b),
  },
};

export interface TruthRow {
  inputs: boolean[];
  output: boolean;
}

export function truthTable(kind: GateKind): TruthRow[] {
  const info = GATES[kind];
  if (info.inputs === 1) {
    return [false, true].map((a) => ({ inputs: [a], output: info.evaluate([a]) }));
  }
  const rows: TruthRow[] = [];
  for (const a of [false, true]) {
    for (const b of [false, true]) {
      rows.push({ inputs: [a, b], output: info.evaluate([a, b]) });
    }
  }
  return rows;
}

// ---- Free-form circuit builder model ----

export type NodeType = "INPUT" | "OUTPUT" | "GATE";

export interface GNode {
  id: string;
  type: NodeType;
  kind?: GateKind;
  label: string;
  x: number;
  y: number;
  value?: boolean;
}

export interface GWire {
  id: string;
  fromNode: string;
  toNode: string;
  toPort: number;
}

export interface PortRef {
  nodeId: string;
  io: "in" | "out";
  port: number;
}

export function portKey(p: PortRef) {
  return `${p.nodeId}:${p.io}:${p.port}`;
}

export function parsePortKey(key: string): PortRef | null {
  const [nodeId, io, port] = key.split(":");
  if (!nodeId || (io !== "in" && io !== "out") || port === undefined) return null;
  return { nodeId, io, port: Number(port) };
}

export function inputPortCount(node: GNode): number {
  if (node.type === "INPUT") return 0;
  if (node.type === "OUTPUT") return 1;
  return node.kind ? GATES[node.kind].inputs : 2;
}

export function hasOutputPort(node: GNode): boolean {
  return node.type !== "OUTPUT";
}

export interface EvalResult {
  values: Record<string, boolean>;
  stable: boolean;
}

export function evaluateCircuit(nodes: GNode[], wires: GWire[]): EvalResult {
  const values: Record<string, boolean> = {};
  for (const n of nodes) {
    if (n.type === "INPUT") values[n.id] = Boolean(n.value);
  }

  const wiresInto = (nodeId: string, port: number) =>
    wires.find((w) => w.toNode === nodeId && w.toPort === port);

  let stable = false;
  for (let pass = 0; pass < nodes.length + 2; pass++) {
    let changed = false;
    for (const n of nodes) {
      if (n.type === "INPUT") continue;
      if (n.type === "GATE" && n.kind) {
        const info = GATES[n.kind];
        const inputs: boolean[] = [];
        for (let p = 0; p < info.inputs; p++) {
          const w = wiresInto(n.id, p);
          inputs.push(w ? Boolean(values[w.fromNode]) : false);
        }
        const out = info.evaluate(inputs);
        if (values[n.id] !== out) {
          values[n.id] = out;
          changed = true;
        }
      } else if (n.type === "OUTPUT") {
        const w = wiresInto(n.id, 0);
        const v = w ? Boolean(values[w.fromNode]) : false;
        if (values[n.id] !== v) {
          values[n.id] = v;
          changed = true;
        }
      }
    }
    if (!changed) {
      stable = true;
      break;
    }
  }
  return { values, stable };
}

// ---- Guided challenges for the free-design workspace ----

export interface Challenge {
  id: string;
  title: string;
  description: string;
  inputLabels: string[];
  outputLabels: string[];
  target: (inputs: boolean[]) => boolean[];
}

export const CHALLENGES: Challenge[] = [
  {
    id: "xor-from-basic",
    title: "Dựng lại cổng XOR từ AND, OR, NOT",
    description:
      "Chỉ dùng cổng AND, OR và NOT, hãy ghép thành một mạch có cùng bảng chân trị với cổng XOR (Y = 1 khi A khác B).",
    inputLabels: ["A", "B"],
    outputLabels: ["Y"],
    target: ([a, b]) => [a !== b],
  },
  {
    id: "alarm-two-sensors",
    title: "Mạch báo động 2 cảm biến",
    description:
      "Thiết kế mạch báo động: chuông Y kêu (Y = 1) khi ÍT NHẤT MỘT trong 2 cảm biến A, B phát hiện bất thường.",
    inputLabels: ["A", "B"],
    outputLabels: ["Y"],
    target: ([a, b]) => [a || b],
  },
  {
    id: "safety-interlock",
    title: "Khoá an toàn 2 nút nhấn",
    description:
      "Máy chỉ chạy (Y = 1) khi CẢ HAI tay đều nhấn nút an toàn A và B cùng lúc — mô phỏng khoá liên động 2 tay trên máy công nghiệp.",
    inputLabels: ["A", "B"],
    outputLabels: ["Y"],
    target: ([a, b]) => [a && b],
  },
  {
    id: "half-adder",
    title: "Bộ cộng bán phần (Half Adder)",
    description:
      "Thiết kế mạch cộng 2 bit A, B cho ra Tổng (SUM = A XOR B) và Số nhớ (CARRY = A AND B) — nền tảng của mọi bộ cộng trong máy tính.",
    inputLabels: ["A", "B"],
    outputLabels: ["SUM", "CARRY"],
    target: ([a, b]) => [a !== b, a && b],
  },
  {
    id: "fire-alarm",
    title: "Mạch báo cháy (Bài 23)",
    description:
      "Khói (A) và Nhiệt (B) là tín hiệu từ hai cảm biến (1 = có phát hiện). Thiết kế mạch sao cho: LED (Y1) chỉ sáng khi CẢ HAI cảm biến cùng phát hiện (khói và nhiệt); Còi (Y2) kêu khi có khói HOẶC khi cảm biến nhiệt KHÔNG phát hiện (vì cảm biến nhiệt dùng trong bài có lối ra ở mức cao khi chưa có cháy, nên cần thêm cổng NOT trước khi đưa vào cổng OR).",
    inputLabels: ["Khói (A)", "Nhiệt (B)"],
    outputLabels: ["LED (Y1)", "Còi (Y2)"],
    target: ([a, b]) => [a && b, a || !b],
  },
];

export function allCombinations(count: number): boolean[][] {
  const rows: boolean[][] = [];
  const total = 2 ** count;
  for (let i = 0; i < total; i++) {
    const row: boolean[] = [];
    for (let b = count - 1; b >= 0; b--) {
      row.push(Boolean((i >> b) & 1));
    }
    rows.push(row);
  }
  return rows;
}
