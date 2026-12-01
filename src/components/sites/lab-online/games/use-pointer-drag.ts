"use client";

import { useEffect, useRef, useState } from "react";

export interface DragPosition {
  id: string;
  x: number;
  y: number;
}

const DRAG_THRESHOLD = 6; // px of movement before a press counts as a drag, not a tap

/**
 * Pointer-based drag and drop (mouse + touch + pen, no library). A short
 * press/tap that never crosses the movement threshold falls back to
 * `onTap`, so every interaction stays usable by click alone.
 */
export function usePointerDrag({
  dropAttribute,
  disabled,
  onDrop,
  onTap,
}: {
  /** data-* attribute (without "data-") read off the element under the pointer on release. */
  dropAttribute: string;
  disabled?: boolean;
  onDrop: (id: string, dropValue: string) => void;
  onTap: (id: string) => void;
}) {
  const [drag, setDrag] = useState<DragPosition | null>(null);
  const [hoverValue, setHoverValue] = useState<string | null>(null);
  const startRef = useRef<{ x: number; y: number } | null>(null);
  const draggedRef = useRef(false);
  const idRef = useRef<string | null>(null);

  function startDrag(id: string) {
    return (e: React.PointerEvent) => {
      if (disabled) return;
      // Stop the browser's native text/drag selection from hijacking the
      // gesture (which otherwise highlights text and auto-scrolls the page).
      e.preventDefault();
      startRef.current = { x: e.clientX, y: e.clientY };
      draggedRef.current = false;
      idRef.current = id;
      setDrag({ id, x: e.clientX, y: e.clientY });
    };
  }

  useEffect(() => {
    if (!drag) return;

    function targetValueAt(x: number, y: number) {
      const el = document.elementFromPoint(x, y);
      const target = el?.closest<HTMLElement>(`[data-${dropAttribute}]`);
      return target?.getAttribute(`data-${dropAttribute}`) ?? null;
    }

    function handleMove(e: PointerEvent) {
      const start = startRef.current;
      if (!start) return;
      if (!draggedRef.current && Math.hypot(e.clientX - start.x, e.clientY - start.y) > DRAG_THRESHOLD) {
        draggedRef.current = true;
      }
      setDrag((d) => (d ? { ...d, x: e.clientX, y: e.clientY } : d));
      setHoverValue(draggedRef.current ? targetValueAt(e.clientX, e.clientY) : null);
    }

    function handleUp(e: PointerEvent) {
      const id = idRef.current;
      if (id) {
        if (draggedRef.current) {
          const value = targetValueAt(e.clientX, e.clientY);
          if (value != null) onDrop(id, value);
        } else {
          onTap(id);
        }
      }
      setDrag(null);
      setHoverValue(null);
      startRef.current = null;
      draggedRef.current = false;
      idRef.current = null;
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

  return { drag, hoverValue, startDrag };
}
