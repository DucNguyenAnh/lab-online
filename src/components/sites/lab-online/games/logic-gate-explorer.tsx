"use client";

import { useState } from "react";
import { GATE_ORDER, GATES, truthTable, type GateKind } from "@/lib/sites/lab-online/logic-gates";
import { GateSymbol } from "@/components/sites/lab-online/games/gate-symbol";
import { cn } from "@/lib/utils";

function bit(v: boolean) {
  return v ? "1" : "0";
}

export function LogicGateExplorer() {
  const [kind, setKind] = useState<GateKind>("AND");
  const [inA, setInA] = useState(false);
  const [inB, setInB] = useState(false);

  const info = GATES[kind];
  const inputs = info.inputs === 1 ? [inA] : [inA, inB];
  const output = info.evaluate(inputs);
  const rows = truthTable(kind);
  const activeRowIndex = rows.findIndex((r) => r.inputs.every((v, i) => v === inputs[i]));

  return (
    <div className="rounded-2xl border-2 border-[#211d35] bg-white p-4 shadow-[4px_4px_0px_#211d35] sm:p-5">
      <p className="text-xs font-black tracking-wide text-[#5b5568] uppercase">
        Khám phá từng cổng logic
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {GATE_ORDER.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKind(k)}
            className={cn(
              "rounded-lg border-2 border-[#211d35] px-3 py-1.5 text-xs font-black transition",
              kind === k
                ? "text-white shadow-[2px_2px_0px_#211d35]"
                : "bg-white text-[#211d35] hover:bg-[#f9f8fc]"
            )}
            style={kind === k ? { backgroundColor: GATES[k].color } : undefined}
          >
            {k}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-5 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
        {/* Inputs */}
        <div className="flex flex-col items-center gap-3 sm:items-start">
          <InputSwitch label="A" value={inA} onToggle={() => setInA((v) => !v)} />
          {info.inputs === 2 && (
            <InputSwitch label="B" value={inB} onToggle={() => setInB((v) => !v)} />
          )}
        </div>

        {/* Gate symbol */}
        <div className="flex flex-col items-center gap-2">
          <div
            className="flex size-24 items-center justify-center rounded-2xl border-2 border-[#211d35] bg-[#f6f5fb] shadow-[3px_3px_0px_#211d35]"
            style={{ color: GATES[kind].color }}
          >
            <GateSymbol kind={kind} active={output} className="size-16" />
          </div>
          <span className="text-sm font-black text-[#211d35]">{kind}</span>
        </div>

        {/* Output */}
        <div className="flex flex-col items-center gap-2 sm:items-end">
          <span className="text-[11px] font-bold text-[#5b5568]">Đầu ra Y</span>
          <span
            className={cn(
              "flex size-16 items-center justify-center rounded-full border-2 border-[#211d35] text-xl font-black shadow-[2px_2px_0px_#211d35] transition",
              output ? "bg-[#fef3c7] text-[#f59e0b]" : "bg-white text-[#9c94ab]"
            )}
            style={output ? { boxShadow: "0 0 18px 4px rgba(250,204,21,0.55), 2px 2px 0px #211d35" } : undefined}
          >
            {bit(output)}
          </span>
        </div>
      </div>

      <p className="mt-4 rounded-xl border-2 border-dashed border-[#211d35]/25 bg-[#f9f8fc] px-3 py-2 text-xs leading-relaxed text-[#5b5568]">
        {info.description}
      </p>

      {/* Truth table */}
      <div className="mt-4 overflow-hidden rounded-xl border-2 border-[#211d35]">
        <table className="w-full text-center text-xs font-bold">
          <thead>
            <tr className="bg-[#211d35] text-white">
              <th className="px-3 py-1.5">A</th>
              {info.inputs === 2 && <th className="px-3 py-1.5">B</th>}
              <th className="px-3 py-1.5">Y</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={i}
                className={cn(
                  "border-t border-[#211d35]/10",
                  i === activeRowIndex ? "bg-[#fef9c3]" : "bg-white"
                )}
              >
                {row.inputs.map((v, j) => (
                  <td key={j} className="px-3 py-1.5 text-[#211d35]">
                    {bit(v)}
                  </td>
                ))}
                <td className={cn("px-3 py-1.5", row.output ? "text-[#16a34a]" : "text-[#5b5568]")}>
                  {bit(row.output)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function InputSwitch({
  label,
  value,
  onToggle,
}: {
  label: string;
  value: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="flex size-6 items-center justify-center rounded-md border-2 border-[#211d35] bg-white text-[11px] font-black text-[#211d35]">
        {label}
      </span>
      <button
        type="button"
        onClick={onToggle}
        aria-label={`Đổi giá trị đầu vào ${label}`}
        className={cn(
          "relative flex h-8 w-16 items-center rounded-full border-2 border-[#211d35] p-1 shadow-[2px_2px_0px_#211d35] transition",
          value ? "bg-[#dcfce7]" : "bg-[#f1eefa]"
        )}
      >
        <span
          className={cn(
            "flex size-6 items-center justify-center rounded-full border-2 border-[#211d35] bg-white text-[10px] font-black text-[#211d35] transition-transform duration-150",
            value && "translate-x-[32px] bg-[#16a34a] text-white"
          )}
        >
          {bit(value)}
        </span>
      </button>
    </div>
  );
}
