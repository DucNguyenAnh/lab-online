"use client";

import { useEffect, useRef, useState } from "react";

interface Formula {
  text: string;
  top: string;
  left: string;
  size: string;
  rotate: number;
  depth: number;
  delay: number;
}

const FORMULAS: Formula[] = [
  { text: "E = mc²", top: "8%", left: "4%", size: "text-2xl", rotate: -8, depth: 1.4, delay: 0 },
  { text: "F = ma", top: "30%", left: "7%", size: "text-xl", rotate: 6, depth: 0.9, delay: 0.5 },
  { text: "ΣF = 0", top: "50%", left: "3%", size: "text-lg", rotate: -5, depth: 1.2, delay: 1 },
  { text: "a² + b² = c²", top: "70%", left: "8%", size: "text-xl", rotate: 4, depth: 0.7, delay: 1.5 },
  { text: "λ = v / f", top: "88%", left: "5%", size: "text-lg", rotate: -6, depth: 1.5, delay: 2 },
  { text: "V = I·R", top: "12%", left: "90%", size: "text-2xl", rotate: 7, depth: 1.1, delay: 0.3 },
  { text: "P = U·I", top: "32%", left: "93%", size: "text-xl", rotate: -5, depth: 1.6, delay: 0.8 },
  { text: "π ≈ 3.14159", top: "52%", left: "88%", size: "text-lg", rotate: 5, depth: 0.8, delay: 1.3 },
  { text: "∫ f(x) dx", top: "72%", left: "92%", size: "text-xl", rotate: -4, depth: 1.3, delay: 1.8 },
  { text: "E = hf", top: "90%", left: "87%", size: "text-lg", rotate: 6, depth: 1, delay: 2.3 },
];

export function HeroBackground() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [spotlight, setSpotlight] = useState<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  });

  useEffect(() => {
    function reducedMotion() {
      return (
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
      );
    }

    function handleMove(e: PointerEvent) {
      const rect = ref.current?.getBoundingClientRect();
      if (!rect) return;
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;
      const inside = localX >= 0 && localX <= rect.width && localY >= 0 && localY <= rect.height;

      setSpotlight({ x: localX, y: localY, visible: inside });

      if (reducedMotion()) return;
      const px = Math.min(1, Math.max(-1, (localX / rect.width - 0.5) * 2));
      const py = Math.min(1, Math.max(-1, (localY / rect.height - 0.5) * 2));
      setParallax({ x: px, y: py });
    }

    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Cursor spotlight */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.visible ? 1 : 0,
          background: `radial-gradient(420px circle at ${spotlight.x}px ${spotlight.y}px, rgba(79,70,229,0.14), rgba(244,114,182,0.08) 45%, transparent 70%)`,
        }}
      />

      {/* Floating formulas */}
      <div className="absolute inset-0 hidden sm:block">
        {FORMULAS.map((f) => (
          <span
            key={f.text}
            className="absolute select-none"
            style={{
              top: f.top,
              left: f.left,
              transform: `translate(${parallax.x * 16 * f.depth}px, ${parallax.y * 12 * f.depth}px)`,
              transition: "transform 0.35s ease-out",
            }}
          >
            <span
              className={`lab-float-formula font-mono font-black text-[#211d35]/[0.09] ${f.size}`}
              style={{ rotate: `${f.rotate}deg`, animationDelay: `${f.delay}s` }}
            >
              {f.text}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
