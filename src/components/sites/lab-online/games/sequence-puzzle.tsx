"use client";

import { useEffect, useMemo, useState } from "react";
import { Shuffle, PartyPopper, CheckCircle2, RotateCcw, Move } from "lucide-react";
import { usePointerDrag } from "@/components/sites/lab-online/games/use-pointer-drag";
import { useMagneticHover } from "@/components/sites/lab-online/use-magnetic-hover";
import { cn } from "@/lib/utils";

export interface SequenceItem {
  id: string;
  label: string;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function PoolChip({
  label,
  selected,
  onPointerDown,
}: {
  label: string;
  selected: boolean;
  onPointerDown: (e: React.PointerEvent) => void;
}) {
  const { ref: magneticRef, onPointerMove, onPointerLeave } = useMagneticHover<HTMLDivElement>(0.2);
  return (
    <div
      ref={magneticRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onPointerDown={onPointerDown}
      className={cn(
        "inline-flex touch-none items-center gap-2 rounded-xl border-2 border-[#211d35] px-3.5 py-2 text-xs font-bold shadow-[2px_2px_0px_#211d35] select-none",
        selected
          ? "-translate-x-0.5 -translate-y-0.5 bg-[#f9a8d4] shadow-[3px_3px_0px_#211d35]"
          : "cursor-grab bg-white active:cursor-grabbing"
      )}
    >
      {label}
      <Move className="size-3 text-[#211d35]/30" />
    </div>
  );
}

export function SequencePuzzle({
  title,
  instructions,
  items,
  resetLabel = "Làm lại",
  solvedMessage = "Chính xác! Em đã sắp xếp đúng thứ tự.",
}: {
  title: string;
  instructions: string;
  items: SequenceItem[];
  resetLabel?: string;
  solvedMessage?: string;
}) {
  const correctOrder = useMemo(() => items.map((p) => p.id), [items]);

  // Deterministic initial order so server/client markup match on first
  // render; shuffle happens client-side only, after hydration.
  const [pool, setPool] = useState<string[]>(correctOrder);
  const [slots, setSlots] = useState<(string | null)[]>(() => Array(items.length).fill(null));

  function makePool() {
    let order = shuffle(correctOrder);
    if (order.every((id, i) => id === correctOrder[i])) {
      order = shuffle(order);
    }
    return order;
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPool(makePool());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const byId = useMemo(() => new Map(items.map((p) => [p.id, p])), [items]);

  const filledCount = slots.filter(Boolean).length;
  const isSolved = checked && slots.every((id, i) => id === correctOrder[i]);

  function reset() {
    setPool(makePool());
    setSlots(Array(items.length).fill(null));
    setSelected(null);
    setChecked(false);
  }

  function pickFromPool(id: string) {
    if (checked) return;
    setSelected((cur) => (cur === id ? null : id));
  }

  function placeInSlot(index: number, pieceIdOverride?: string) {
    if (checked) return;
    const existing = slots[index];
    const incoming = pieceIdOverride ?? selected;

    if (!incoming) {
      if (existing) {
        setSlots((s) => s.map((v, i) => (i === index ? null : v)));
        setPool((p) => [...p, existing]);
        setSelected(existing);
      }
      return;
    }

    if (existing === incoming) return;

    setSlots((s) => {
      const next = [...s];
      next[index] = incoming;
      return next;
    });
    setPool((p) => {
      const next = p.filter((id) => id !== incoming);
      return existing ? [...next, existing] : next;
    });
    setSelected(null);
  }

  function handleCheck() {
    if (filledCount < items.length) return;
    setChecked(true);
  }

  const { drag, hoverValue, startDrag } = usePointerDrag({
    dropAttribute: "seq-slot",
    disabled: checked,
    onDrop: (id, slotIndex) => placeInSlot(Number(slotIndex), id),
    onTap: pickFromPool,
  });

  const draggedPiece = drag ? byId.get(drag.id) : null;

  return (
    <div className="rounded-2xl border-2 border-[#211d35] bg-white p-5 shadow-[4px_4px_0px_#211d35] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#4f46e5] uppercase">Minigame thực hành</p>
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

      <p className="mt-2 text-sm leading-relaxed text-[#5b5568]">{instructions}</p>

      <div className="mt-5 flex flex-col items-center gap-2">
        {slots.map((pieceId, index) => {
          const piece = pieceId ? byId.get(pieceId) : null;
          const isCorrect = checked && pieceId === correctOrder[index];
          const isWrong = checked && pieceId !== correctOrder[index];
          const isHovered = hoverValue === String(index);

          return (
            <button
              key={index}
              type="button"
              data-seq-slot={index}
              onClick={() => placeInSlot(index)}
              disabled={checked}
              className={cn(
                "flex w-full max-w-md items-center gap-3 rounded-xl border-2 px-4 py-2.5 text-left text-sm font-bold shadow-[2px_2px_0px_#211d35] transition disabled:cursor-default",
                isCorrect
                  ? "border-[#16a34a] bg-[#dcfce7] text-[#211d35]"
                  : isWrong
                    ? "border-[#dc2626] bg-[#fee2e2] text-[#211d35]"
                    : isHovered
                      ? "border-[#4f46e5] bg-[#e0e7ff] text-[#211d35]"
                      : piece
                        ? "border-[#211d35] bg-[#f1eefa] text-[#211d35] hover:bg-[#f9f8fc]"
                        : "border-dashed border-[#211d35]/40 bg-white text-[#8a8396] hover:border-[#211d35]"
              )}
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full border-2 border-[#211d35] bg-white text-[10px] font-black">
                {index + 1}
              </span>
              {piece && drag?.id !== piece.id ? (
                <>
                  <span className="flex-1">{piece.label}</span>
                  {isCorrect && <CheckCircle2 className="size-4 shrink-0 text-[#16a34a]" />}
                </>
              ) : (
                <span className="flex-1 italic">
                  {isHovered ? "Thả vào đây" : "Kéo hoặc bấm để đặt thẻ vào đây"}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {pool.length > 0 && (
        <div className="mt-6 flex flex-wrap justify-center gap-2.5 border-t-2 border-dashed border-[#211d35]/20 pt-5">
          {pool.map((id) => {
            const piece = byId.get(id)!;
            if (drag?.id === id) return null;
            return (
              <PoolChip
                key={id}
                label={piece.label}
                selected={selected === id}
                onPointerDown={startDrag(id)}
              />
            );
          })}
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {!checked ? (
          <button
            type="button"
            onClick={handleCheck}
            disabled={filledCount < items.length}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#211d35] bg-[#4f46e5] px-5 py-2.5 text-sm font-bold text-[#211d35] shadow-[3px_3px_0px_#211d35] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#211d35] disabled:pointer-events-none disabled:opacity-40"
          >
            <Shuffle className="size-4" />
            Kiểm tra kết quả
          </button>
        ) : isSolved ? (
          <div className="inline-flex items-center gap-2 rounded-xl border-2 border-[#211d35] bg-[#dcfce7] px-5 py-2.5 text-sm font-bold text-[#211d35] shadow-[3px_3px_0px_#211d35]">
            <PartyPopper className="size-4 text-[#16a34a]" />
            {solvedMessage}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <p className="text-sm font-bold text-[#dc2626]">
              Có vài vị trí chưa đúng — xem ô màu đỏ và thử lại nhé.
            </p>
            <button
              type="button"
              onClick={() => setChecked(false)}
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#211d35] bg-white px-4 py-2 text-xs font-bold text-[#211d35] shadow-[2px_2px_0px_#211d35] transition hover:bg-[#f9f8fc]"
            >
              Sửa lại
            </button>
          </div>
        )}
      </div>

      {drag && draggedPiece && (
        <div
          className="pointer-events-none fixed z-50 inline-flex items-center gap-2 rounded-xl border-2 border-[#211d35] bg-[#f9a8d4] px-3.5 py-2 text-xs font-bold shadow-[3px_3px_0px_#211d35]"
          style={{ left: drag.x, top: drag.y, transform: "translate(-50%, -50%) rotate(-2deg)" }}
        >
          {draggedPiece.label}
        </div>
      )}
    </div>
  );
}
