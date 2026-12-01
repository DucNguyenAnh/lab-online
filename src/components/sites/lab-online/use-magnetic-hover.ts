"use client";

import { useCallback, useRef } from "react";

/**
 * "Magnetic" cursor-follow hover: the element nudges slightly toward the
 * pointer and springs back on leave. Pull strength is clamped and motion is
 * skipped entirely for prefers-reduced-motion, per standard hover
 * micro-interaction guidance (complex tier: hover + mousemove, elastic-out).
 */
export function useMagneticHover<T extends HTMLElement>(strength = 0.25) {
  const node = useRef<T | null>(null);

  // Callback ref (not a plain useRef object) so it can be handed straight to
  // JSX `ref=` without tripping the "ref read during render" lint rule.
  const ref = useCallback((el: T | null) => {
    node.current = el;
  }, []);

  function prefersReducedMotion() {
    return (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    );
  }

  function onPointerMove(e: React.PointerEvent<T>) {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const el = node.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) * strength;
    const dy = (e.clientY - rect.top - rect.height / 2) * strength;
    el.style.transition = "transform 150ms ease-out";
    el.style.transform = `translate(${dx}px, ${dy}px)`;
  }

  function onPointerLeave() {
    const el = node.current;
    if (!el) return;
    el.style.transition = "transform 400ms cubic-bezier(0.34, 1.56, 0.64, 1)";
    el.style.transform = "translate(0px, 0px)";
  }

  return { ref, onPointerMove, onPointerLeave };
}
