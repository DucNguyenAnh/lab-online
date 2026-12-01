export interface SwatchColor {
  name: string;
  hex: string;
  value: number;
}

/** Standard 4-band resistor color code. */
export const DIGIT_COLORS: SwatchColor[] = [
  { name: "Đen", hex: "#1a1a1a", value: 0 },
  { name: "Nâu", hex: "#92400e", value: 1 },
  { name: "Đỏ", hex: "#dc2626", value: 2 },
  { name: "Cam", hex: "#f97316", value: 3 },
  { name: "Vàng", hex: "#eab308", value: 4 },
  { name: "Lục", hex: "#16a34a", value: 5 },
  { name: "Lam", hex: "#2563eb", value: 6 },
  { name: "Tím", hex: "#7c3aed", value: 7 },
  { name: "Xám", hex: "#6b7280", value: 8 },
  { name: "Trắng", hex: "#f9fafb", value: 9 },
];

export const MULTIPLIER_COLORS: SwatchColor[] = [
  { name: "Đen (×1)", hex: "#1a1a1a", value: 1 },
  { name: "Nâu (×10)", hex: "#92400e", value: 10 },
  { name: "Đỏ (×100)", hex: "#dc2626", value: 100 },
  { name: "Cam (×1k)", hex: "#f97316", value: 1_000 },
  { name: "Vàng (×10k)", hex: "#eab308", value: 10_000 },
  { name: "Lục (×100k)", hex: "#16a34a", value: 100_000 },
  { name: "Lam (×1M)", hex: "#2563eb", value: 1_000_000 },
  { name: "Nhũ vàng (×0.1)", hex: "#ca9a2b", value: 0.1 },
];

export const TOLERANCE_COLORS: SwatchColor[] = [
  { name: "Nhũ vàng (±5%)", hex: "#ca9a2b", value: 5 },
  { name: "Nhũ bạc (±10%)", hex: "#b8bcc2", value: 10 },
  { name: "Nâu (±1%)", hex: "#92400e", value: 1 },
  { name: "Đỏ (±2%)", hex: "#dc2626", value: 2 },
];

export function computeResistance(d1: number, d2: number, mult: number): number {
  return (d1 * 10 + d2) * mult;
}

export function formatOhms(value: number): string {
  if (value >= 1_000_000) return `${trim(value / 1_000_000)} MΩ`;
  if (value >= 1_000) return `${trim(value / 1_000)} kΩ`;
  return `${trim(value)} Ω`;
}

function trim(n: number): string {
  return Number(n.toFixed(2)).toString();
}

export function formatAmps(amps: number): string {
  if (amps < 1) return `${trim(amps * 1000)} mA`;
  return `${trim(amps)} A`;
}

/** Max safe current before the indicator bulb is treated as "burnt out". */
export const MAX_SAFE_AMPS = 0.5;
