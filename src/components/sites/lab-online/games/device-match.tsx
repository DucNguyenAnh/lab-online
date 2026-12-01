"use client";

import { useEffect, useState } from "react";
import {
  Gauge,
  Bell,
  Fan,
  ToggleLeft,
  Shield,
  Plug,
  Lightbulb,
  Snowflake,
  RotateCcw,
  PartyPopper,
  type LucideIcon,
} from "lucide-react";
import { usePointerDrag } from "@/components/sites/lab-online/games/use-pointer-drag";
import { useMagneticHover } from "@/components/sites/lab-online/use-magnetic-hover";

interface Device {
  id: string;
  name: string;
  icon: LucideIcon;
}

const DEVICES: Device[] = [
  { id: "cong-to", name: "Công tơ điện", icon: Gauge },
  { id: "chuong", name: "Chuông điện", icon: Bell },
  { id: "quat-tran", name: "Quạt trần", icon: Fan },
  { id: "aptomat", name: "Aptomat (MCB)", icon: ToggleLeft },
  { id: "cau-chi", name: "Cầu chì", icon: Shield },
  { id: "o-cam", name: "Ổ cắm điện", icon: Plug },
  { id: "den", name: "Đèn sợi đốt", icon: Lightbulb },
  { id: "dieu-hoa", name: "Điều hoà", icon: Snowflake },
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function NameChip({
  label,
  state,
  onPointerDown,
}: {
  label: string;
  state: "matched" | "wrong" | "selected" | "idle";
  onPointerDown: (e: React.PointerEvent) => void;
}) {
  const { ref: magneticRef, onPointerMove, onPointerLeave } = useMagneticHover<HTMLDivElement>(0.18);
  const toneClass =
    state === "matched"
      ? "border-[#16a34a] bg-[#dcfce7] text-[#151515]"
      : state === "wrong"
        ? "border-[#dc2626] bg-[#fee2e2]"
        : state === "selected"
          ? "-translate-x-0.5 -translate-y-0.5 border-[#151515] bg-[#f4d77c] shadow-[3px_3px_0px_#151515]"
          : "border-[#151515] bg-white hover:bg-[#f8fafc] cursor-grab active:cursor-grabbing";

  return (
    <div
      ref={magneticRef}
      onPointerMove={state === "idle" ? onPointerMove : undefined}
      onPointerLeave={onPointerLeave}
      onPointerDown={state === "matched" ? undefined : onPointerDown}
      className={`touch-none rounded-xl border-2 px-3 py-2.5 text-left text-xs font-bold shadow-[2px_2px_0px_#151515] transition select-none sm:text-sm ${toneClass}`}
    >
      {label}
    </div>
  );
}

export function DeviceMatchGame() {
  // Deterministic initial order (unshuffled) so server/client markup match on
  // first render; shuffle happens client-side only, after hydration.
  const [nameOrder, setNameOrder] = useState(() => DEVICES.map((d) => d.id));
  const [iconOrder, setIconOrder] = useState(() => DEVICES.map((d) => d.id));
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const [selectedIcon, setSelectedIcon] = useState<string | null>(null);
  const [wrongPair, setWrongPair] = useState<{ name: string; icon: string } | null>(null);

  useEffect(() => {
    // One-time client-only shuffle to avoid an SSR/CSR hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNameOrder(shuffle(DEVICES.map((d) => d.id)));
    setIconOrder(shuffle(DEVICES.map((d) => d.id)));
  }, []);

  const byId = new Map(DEVICES.map((d) => [d.id, d]));
  const allMatched = matched.size === DEVICES.length;

  function reset() {
    setNameOrder(shuffle(DEVICES.map((d) => d.id)));
    setIconOrder(shuffle(DEVICES.map((d) => d.id)));
    setMatched(new Set());
    setSelectedName(null);
    setSelectedIcon(null);
    setWrongPair(null);
  }

  function evaluate(nameId: string | null, iconId: string | null) {
    if (!nameId || !iconId) return;
    if (nameId === iconId) {
      setMatched((prev) => new Set(prev).add(nameId));
      setSelectedName(null);
      setSelectedIcon(null);
    } else {
      setWrongPair({ name: nameId, icon: iconId });
      setTimeout(() => {
        setWrongPair(null);
        setSelectedName(null);
        setSelectedIcon(null);
      }, 500);
    }
  }

  function pickName(id: string) {
    if (matched.has(id) || wrongPair) return;
    if (selectedName === id) {
      setSelectedName(null);
      return;
    }
    setSelectedName(id);
    evaluate(id, selectedIcon);
  }

  function pickIcon(id: string) {
    if (matched.has(id) || wrongPair) return;
    if (selectedIcon === id) {
      setSelectedIcon(null);
      return;
    }
    setSelectedIcon(id);
    evaluate(selectedName, id);
  }

  const { drag, hoverValue, startDrag } = usePointerDrag({
    dropAttribute: "icon",
    disabled: !!wrongPair,
    onDrop: (nameId, iconId) => evaluate(nameId, iconId),
    onTap: pickName,
  });

  const draggedDevice = drag ? byId.get(drag.id) : null;

  return (
    <div className="rounded-2xl border-2 border-[#151515] bg-white p-5 shadow-[4px_4px_0px_#151515] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#ec4899] uppercase">
            Minigame thực hành
          </p>
          <h3 className="mt-0.5 text-lg font-extrabold text-[#151515]">
            Ghép tên thiết bị với kí hiệu
          </h3>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#151515] bg-white px-3 py-1.5 text-xs font-bold text-[#151515] shadow-[2px_2px_0px_#151515] transition hover:bg-[#f8fafc]"
        >
          <RotateCcw className="size-3.5" />
          Xáo lại
        </button>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-[#505a68]">
        Kéo một tên thiết bị thả vào kí hiệu tương ứng (hoặc bấm chọn cả hai). Đúng {matched.size}/
        {DEVICES.length}.
      </p>

      <div className="mt-5 grid grid-cols-2 gap-4 sm:gap-6">
        <div className="flex flex-col gap-2">
          {nameOrder.map((id) => {
            const device = byId.get(id)!;
            const state = matched.has(id)
              ? "matched"
              : wrongPair?.name === id
                ? "wrong"
                : selectedName === id
                  ? "selected"
                  : "idle";
            return (
              <NameChip
                key={id}
                label={device.name}
                state={state}
                onPointerDown={startDrag(id)}
              />
            );
          })}
        </div>

        <div className="flex flex-col gap-2">
          {iconOrder.map((id) => {
            const device = byId.get(id)!;
            const Icon = device.icon;
            const isMatched = matched.has(id);
            const isSelected = selectedIcon === id;
            const isWrong = wrongPair?.icon === id;
            const isHovered = hoverValue === id;
            return (
              <button
                key={id}
                type="button"
                data-icon={id}
                onClick={() => pickIcon(id)}
                disabled={isMatched}
                className={`flex items-center justify-center rounded-xl border-2 px-3 py-2.5 shadow-[2px_2px_0px_#151515] transition ${
                  isMatched
                    ? "border-[#16a34a] bg-[#dcfce7]"
                    : isWrong
                      ? "border-[#dc2626] bg-[#fee2e2]"
                      : isSelected || isHovered
                        ? "-translate-x-0.5 -translate-y-0.5 border-[#151515] bg-[#f4d77c] shadow-[3px_3px_0px_#151515]"
                        : "border-[#151515] bg-white hover:bg-[#f8fafc]"
                }`}
              >
                <Icon className="size-5 text-[#151515]" />
              </button>
            );
          })}
        </div>
      </div>

      {allMatched && (
        <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border-2 border-[#151515] bg-[#dcfce7] px-5 py-2.5 text-sm font-bold text-[#151515] shadow-[3px_3px_0px_#151515]">
          <PartyPopper className="size-4 text-[#16a34a]" />
          Tuyệt vời! Em đã ghép đúng tất cả thiết bị.
        </div>
      )}

      {/* Floating ghost chip that follows the pointer while dragging a name */}
      {drag && draggedDevice && (
        <div
          className="pointer-events-none fixed z-50 rounded-xl border-2 border-[#151515] bg-[#f4d77c] px-3.5 py-2 text-xs font-bold shadow-[3px_3px_0px_#151515]"
          style={{
            left: drag.x,
            top: drag.y,
            transform: "translate(-50%, -50%) rotate(-2deg)",
          }}
        >
          {draggedDevice.name}
        </div>
      )}
    </div>
  );
}
