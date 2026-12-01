import type { GateKind } from "@/lib/sites/lab-online/logic-gates";
import { cn } from "@/lib/utils";

const HAS_BUBBLE: Record<GateKind, boolean> = {
  AND: false,
  OR: false,
  NOT: true,
  NAND: true,
  NOR: true,
  XOR: false,
};

function GateBody({ kind }: { kind: GateKind }) {
  switch (kind) {
    case "AND":
    case "NAND":
      return <path d="M6 4 H22 A16 16 0 0 1 22 36 H6 Z" />;
    case "NOT":
      return <path d="M6 4 L6 36 L26 20 Z" />;
    case "OR":
    case "NOR":
    case "XOR":
      return (
        <path d="M7 4 C 17 4 25 10 30 20 C 25 30 17 36 7 36 C 13 28 13 12 7 4 Z" />
      );
    default:
      return null;
  }
}

export function GateSymbol({
  kind,
  active,
  className,
}: {
  kind: GateKind;
  active?: boolean;
  className?: string;
}) {
  const bubble = HAS_BUBBLE[kind];
  const bubbleCx = kind === "NOT" ? 30 : 34;

  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("size-10", className)}
      fill={active ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={2}
      strokeLinejoin="round"
    >
      {kind === "XOR" && (
        <path d="M3 4 C 9 12 9 28 3 36" fill="none" strokeWidth={2} />
      )}
      <GateBody kind={kind} />
      {bubble && <circle cx={bubbleCx} cy={20} r={3.2} fill={active ? "currentColor" : "white"} />}
    </svg>
  );
}
