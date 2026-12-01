"use client";

import { useEffect, useState } from "react";
import { RotateCcw, PartyPopper } from "lucide-react";
import { usePointerDrag } from "@/components/sites/lab-online/games/use-pointer-drag";
import { useMagneticHover } from "@/components/sites/lab-online/use-magnetic-hover";
import { cn } from "@/lib/utils";

export interface MatchPair {
  id: string;
  left: string;
  right: string;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function Chip({
  label,
  state,
  onPointerDown,
  onClick,
}: {
  label: string;
  state: "matched" | "wrong" | "selected" | "idle";
  onPointerDown?: (e: React.PointerEvent) => void;
  onClick?: () => void;
}) {
  const { ref: magneticRef, onPointerMove, onPointerLeave } = useMagneticHover<HTMLDivElement>(0.18);
  const toneClass =
    state === "matched"
      ? "border-[#16a34a] bg-[#dcfce7] text-[#211d35]"
      : state === "wrong"
        ? "border-[#dc2626] bg-[#fee2e2]"
        : state === "selected"
          ? "-translate-x-0.5 -translate-y-0.5 border-[#211d35] bg-[#f9a8d4] shadow-[3px_3px_0px_#211d35]"
          : "border-[#211d35] bg-white hover:bg-[#f9f8fc]";

  return (
    <div
      ref={magneticRef}
      onPointerMove={state === "idle" ? onPointerMove : undefined}
      onPointerLeave={onPointerLeave}
      onPointerDown={state === "matched" ? undefined : onPointerDown}
      onClick={onClick}
      className={cn(
        "touch-none rounded-xl border-2 px-3 py-2.5 text-left text-xs leading-snug font-bold shadow-[2px_2px_0px_#211d35] transition select-none sm:text-sm",
        onPointerDown && state !== "matched" && "cursor-grab active:cursor-grabbing",
        toneClass
      )}
    >
      {label}
    </div>
  );
}

export function MatchGame({
  title,
  instructions,
  items,
  resetLabel = "Xáo lại",
  solvedMessage = "Tuyệt vời! Em đã ghép đúng tất cả.",
}: {
  title: string;
  instructions?: string;
  items: MatchPair[];
  resetLabel?: string;
  solvedMessage?: string;
}) {
  const ids = items.map((d) => d.id);

  const [leftOrder, setLeftOrder] = useState<string[]>(ids);
  const [rightOrder, setRightOrder] = useState<string[]>(ids);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [wrongPair, setWrongPair] = useState<{ left: string; right: string } | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLeftOrder(shuffle(ids));
    setRightOrder(shuffle(ids));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const byId = new Map(items.map((d) => [d.id, d]));
  const allMatched = matched.size === items.length;

  function reset() {
    setLeftOrder(shuffle(ids));
    setRightOrder(shuffle(ids));
    setMatched(new Set());
    setSelectedLeft(null);
    setSelectedRight(null);
    setWrongPair(null);
  }

  function evaluate(leftId: string | null, rightId: string | null) {
    if (!leftId || !rightId) return;
    if (leftId === rightId) {
      setMatched((prev) => new Set(prev).add(leftId));
      setSelectedLeft(null);
      setSelectedRight(null);
    } else {
      setWrongPair({ left: leftId, right: rightId });
      setTimeout(() => {
        setWrongPair(null);
        setSelectedLeft(null);
        setSelectedRight(null);
      }, 500);
    }
  }

  function pickLeft(id: string) {
    if (matched.has(id) || wrongPair) return;
    if (selectedLeft === id) {
      setSelectedLeft(null);
      return;
    }
    setSelectedLeft(id);
    evaluate(id, selectedRight);
  }

  function pickRight(id: string) {
    if (matched.has(id) || wrongPair) return;
    if (selectedRight === id) {
      setSelectedRight(null);
      return;
    }
    setSelectedRight(id);
    evaluate(selectedLeft, id);
  }

  const { drag, hoverValue, startDrag } = usePointerDrag({
    dropAttribute: "match-right",
    disabled: !!wrongPair,
    onDrop: (leftId, rightId) => evaluate(leftId, rightId),
    onTap: pickLeft,
  });

  return (
    <div className="rounded-2xl border-2 border-[#211d35] bg-white p-5 shadow-[4px_4px_0px_#211d35] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#ec4899] uppercase">Minigame thực hành</p>
          <h3 className="mt-0.5 text-lg font-extrabold text-[#211d35]">{title}</h3>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#211d35] bg-white px-3 py-1.5 text-xs font-bold text-[#211d35] shadow-[2px_2px_0px_#211d35] transition hover:bg-[#f9f8fc]"
        >
          <RotateCcw className="size-3.5" />
          {resetLabel}
        </button>
      </div>

      {instructions && <p className="mt-2 text-sm leading-relaxed text-[#5b5568]">{instructions}</p>}
      <p className="mt-1 text-xs font-bold text-[#8a8396]">
        Đúng {matched.size}/{items.length}
      </p>

      <div className="mt-5 grid grid-cols-2 gap-4 sm:gap-6">
        <div className="flex flex-col gap-2">
          {leftOrder.map((id) => {
            const item = byId.get(id)!;
            if (drag?.id === id) return <div key={id} className="h-0" />;
            const state = matched.has(id)
              ? "matched"
              : wrongPair?.left === id
                ? "wrong"
                : selectedLeft === id
                  ? "selected"
                  : "idle";
            return <Chip key={id} label={item.left} state={state} onPointerDown={startDrag(id)} />;
          })}
        </div>

        <div className="flex flex-col gap-2">
          {rightOrder.map((id) => {
            const item = byId.get(id)!;
            const isMatched = matched.has(id);
            const isSelected = selectedRight === id;
            const isWrong = wrongPair?.right === id;
            const isHovered = hoverValue === id;
            return (
              <div key={id} data-match-right={id}>
                <Chip
                  label={item.right}
                  state={isMatched ? "matched" : isWrong ? "wrong" : isSelected || isHovered ? "selected" : "idle"}
                  onClick={() => pickRight(id)}
                />
              </div>
            );
          })}
        </div>
      </div>

      {allMatched && (
        <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border-2 border-[#211d35] bg-[#dcfce7] px-5 py-2.5 text-sm font-bold text-[#211d35] shadow-[3px_3px_0px_#211d35]">
          <PartyPopper className="size-4 text-[#16a34a]" />
          {solvedMessage}
        </div>
      )}

      {drag && (
        <div
          className="pointer-events-none fixed z-50 rounded-xl border-2 border-[#211d35] bg-[#f9a8d4] px-3.5 py-2 text-xs font-bold shadow-[3px_3px_0px_#211d35]"
          style={{ left: drag.x, top: drag.y, transform: "translate(-50%, -50%) rotate(-2deg)" }}
        >
          {byId.get(drag.id)?.left}
        </div>
      )}
    </div>
  );
}
