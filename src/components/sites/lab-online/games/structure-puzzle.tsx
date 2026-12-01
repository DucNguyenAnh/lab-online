"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Zap,
  Gauge,
  Package,
  LayoutGrid,
  Plug,
  Lightbulb,
  Shuffle,
  PartyPopper,
  CheckCircle2,
  RotateCcw,
  Move,
  type LucideIcon,
} from "lucide-react";
import { usePointerDrag } from "@/components/sites/lab-online/games/use-pointer-drag";
import { useMagneticHover } from "@/components/sites/lab-online/use-magnetic-hover";

interface Piece {
  id: string;
  label: string;
  icon: LucideIcon;
}

const PIECES: Piece[] = [
  { id: "nguon", label: "Lưới điện hạ áp 380/220 V", icon: Zap },
  { id: "do-luong", label: "Thiết bị đóng – cắt và đo lường điện", icon: Gauge },
  { id: "tu-tong", label: "Tủ điện tổng", icon: Package },
  { id: "tu-nhanh", label: "Tủ điện nhánh", icon: LayoutGrid },
  { id: "cong-tac", label: "Công tắc & thiết bị lấy điện", icon: Plug },
  { id: "tai", label: "Tải tiêu thụ", icon: Lightbulb },
];

const CORRECT_ORDER = PIECES.map((p) => p.id);

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function makePool() {
  let order = shuffle(PIECES.map((p) => p.id));
  // avoid an already-solved shuffle
  if (order.every((id, i) => id === CORRECT_ORDER[i])) {
    order = shuffle(order);
  }
  return order;
}

function PoolChip({
  piece,
  selected,
  onPointerDown,
}: {
  piece: Piece;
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
      className={`inline-flex touch-none items-center gap-2 rounded-xl border-2 border-[#211d35] px-3.5 py-2 text-xs font-bold shadow-[2px_2px_0px_#211d35] select-none ${
        selected
          ? "-translate-x-0.5 -translate-y-0.5 bg-[#f9a8d4] shadow-[3px_3px_0px_#211d35]"
          : "cursor-grab bg-white active:cursor-grabbing"
      }`}
    >
      <piece.icon className="size-3.5" />
      {piece.label}
      <Move className="size-3 text-[#211d35]/30" />
    </div>
  );
}

export function StructurePuzzle() {
  // Start with a deterministic (unshuffled) order so server and client render
  // identical markup, then shuffle client-side only, after hydration.
  const [pool, setPool] = useState<string[]>(() => PIECES.map((p) => p.id));
  const [slots, setSlots] = useState<(string | null)[]>(() => Array(PIECES.length).fill(null));

  useEffect(() => {
    // One-time client-only shuffle to avoid an SSR/CSR hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPool(makePool());
  }, []);
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const byId = useMemo(() => new Map(PIECES.map((p) => [p.id, p])), []);

  const filledCount = slots.filter(Boolean).length;
  const isSolved = checked && slots.every((id, i) => id === CORRECT_ORDER[i]);

  function reset() {
    setPool(makePool());
    setSlots(Array(PIECES.length).fill(null));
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
        // tap on a filled slot with nothing dragged: pop it back to the pool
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
    if (filledCount < PIECES.length) return;
    setChecked(true);
  }

  const { drag, hoverValue, startDrag } = usePointerDrag({
    dropAttribute: "slot",
    disabled: checked,
    onDrop: (id, slotIndex) => placeInSlot(Number(slotIndex), id),
    onTap: pickFromPool,
  });

  const draggedPiece = drag ? byId.get(drag.id) : null;

  return (
    <div className="rounded-2xl border-2 border-[#211d35] bg-white p-5 shadow-[4px_4px_0px_#211d35] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#4f46e5] uppercase">
            Minigame thực hành
          </p>
          <h3 className="mt-0.5 text-lg font-extrabold text-[#211d35]">
            Lắp ráp sơ đồ hệ thống điện
          </h3>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#211d35] bg-white px-3 py-1.5 text-xs font-bold text-[#211d35] shadow-[2px_2px_0px_#211d35] transition hover:bg-[#f9f8fc]"
        >
          <RotateCcw className="size-3.5" />
          Làm lại
        </button>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-[#5b5568]">
        Kéo một thẻ vào đúng ô (hoặc bấm chọn rồi bấm vào ô) theo đúng thứ tự kết nối — từ nguồn
        điện đến tải tiêu thụ.
      </p>

      {/* Slots */}
      <div className="mt-5 flex flex-col items-center gap-2">
        {slots.map((pieceId, index) => {
          const piece = pieceId ? byId.get(pieceId) : null;
          const isCorrect = checked && pieceId === CORRECT_ORDER[index];
          const isWrong = checked && pieceId !== CORRECT_ORDER[index];
          const isHovered = hoverValue === String(index);

          return (
            <button
              key={index}
              type="button"
              data-slot={index}
              onClick={() => placeInSlot(index)}
              disabled={checked}
              className={`flex w-full max-w-md items-center gap-3 rounded-xl border-2 px-4 py-2.5 text-left text-sm font-bold shadow-[2px_2px_0px_#211d35] transition disabled:cursor-default ${
                isCorrect
                  ? "border-[#16a34a] bg-[#dcfce7] text-[#211d35]"
                  : isWrong
                    ? "border-[#dc2626] bg-[#fee2e2] text-[#211d35]"
                    : isHovered
                      ? "border-[#4f46e5] bg-[#e0e7ff] text-[#211d35]"
                      : piece
                        ? "border-[#211d35] bg-[#f1eefa] text-[#211d35] hover:bg-[#f9f8fc]"
                        : "border-dashed border-[#211d35]/40 bg-white text-[#8a8396] hover:border-[#211d35]"
              }`}
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full border-2 border-[#211d35] bg-white text-[10px] font-black">
                {index + 1}
              </span>
              {piece && drag?.id !== piece.id ? (
                <>
                  <piece.icon className="size-4 shrink-0" />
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

      {/* Pool */}
      {pool.length > 0 && (
        <div className="mt-6 flex flex-wrap justify-center gap-2.5 border-t-2 border-dashed border-[#211d35]/20 pt-5">
          {pool.map((id) => {
            const piece = byId.get(id)!;
            if (drag?.id === id) {
              // being dragged right now: the floating ghost below takes its place
              return null;
            }
            return (
              <PoolChip
                key={id}
                piece={piece}
                selected={selected === id}
                onPointerDown={startDrag(id)}
              />
            );
          })}
        </div>
      )}

      {/* Actions / feedback */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {!checked ? (
          <button
            type="button"
            onClick={handleCheck}
            disabled={filledCount < PIECES.length}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#211d35] bg-[#4f46e5] px-5 py-2.5 text-sm font-bold text-[#211d35] shadow-[3px_3px_0px_#211d35] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#211d35] disabled:pointer-events-none disabled:opacity-40"
          >
            <Shuffle className="size-4" />
            Kiểm tra kết quả
          </button>
        ) : isSolved ? (
          <div className="inline-flex items-center gap-2 rounded-xl border-2 border-[#211d35] bg-[#dcfce7] px-5 py-2.5 text-sm font-bold text-[#211d35] shadow-[3px_3px_0px_#211d35]">
            <PartyPopper className="size-4 text-[#16a34a]" />
            Chính xác! Em đã lắp đúng thứ tự hệ thống điện.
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

      {/* Floating ghost chip that follows the pointer while dragging */}
      {drag && draggedPiece && (
        <div
          className="pointer-events-none fixed z-50 inline-flex items-center gap-2 rounded-xl border-2 border-[#211d35] bg-[#f9a8d4] px-3.5 py-2 text-xs font-bold shadow-[3px_3px_0px_#211d35]"
          style={{
            left: drag.x,
            top: drag.y,
            transform: "translate(-50%, -50%) rotate(-2deg)",
          }}
        >
          <draggedPiece.icon className="size-3.5" />
          {draggedPiece.label}
        </div>
      )}
    </div>
  );
}
