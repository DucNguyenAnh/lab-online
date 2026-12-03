"use client";

import { Activity } from "lucide-react";

export interface LdrSample {
  sensor: number;
  pwm: number;
}

const W = 420;
const H = 160;
const PAD_L = 34;
const PAD_R = 10;
const PAD_T = 12;
const PAD_B = 22;

function toPoints(values: number[], max: number, count: number): string {
  if (values.length === 0) return "";
  const innerW = W - PAD_L - PAD_R;
  const innerH = H - PAD_T - PAD_B;
  const start = Math.max(0, values.length - count);
  const visible = values.slice(start);
  const n = Math.max(1, count - 1);
  return visible
    .map((v, i) => {
      const x = PAD_L + (i / n) * innerW;
      const y = PAD_T + innerH - (Math.max(0, Math.min(max, v)) / max) * innerH;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

export function LdrChart({ samples }: { samples: LdrSample[] }) {
  const WINDOW = 60;
  const sensorValues = samples.map((s) => s.sensor);
  const pwmValues = samples.map((s) => (s.pwm / 255) * 1023);
  const latest = samples[samples.length - 1];

  return (
    <div className="rounded-xl border-2 border-[#211d35] bg-white p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-xs font-black tracking-wide text-[#5b5568] uppercase">
          <Activity className="size-3.5" />
          Biểu đồ đo — ĐTQ &amp; độ sáng LED theo thời gian
        </p>
        <div className="flex items-center gap-3 text-[11px] font-bold">
          <span className="flex items-center gap-1 text-[#d97706]">
            <span className="size-2 rounded-full bg-[#f59e0b]" /> ĐTQ (A0)
          </span>
          <span className="flex items-center gap-1 text-[#4f46e5]">
            <span className="size-2 rounded-full bg-[#4f46e5]" /> PWM đèn (chân 9)
          </span>
        </div>
      </div>

      {samples.length === 0 ? (
        <div className="mt-2 flex h-[160px] items-center justify-center text-xs font-semibold text-[#9c94ab]">
          Bấm &quot;Chạy&quot; rồi kéo thanh trượt ĐTQ để bắt đầu vẽ biểu đồ.
        </div>
      ) : (
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full">
          <line x1={PAD_L} y1={H - PAD_B} x2={W - PAD_R} y2={H - PAD_B} stroke="#211d35" strokeWidth={1.5} />
          <line x1={PAD_L} y1={PAD_T} x2={PAD_L} y2={H - PAD_B} stroke="#211d35" strokeWidth={1.5} />
          <text x={2} y={PAD_T + 8} fontSize={9} fill="#5b5568">1023</text>
          <text x={2} y={H - PAD_B} fontSize={9} fill="#5b5568">0</text>
          <text x={W - PAD_R - 10} y={H - 6} fontSize={9} fill="#5b5568">t</text>
          <polyline points={toPoints(sensorValues, 1023, WINDOW)} fill="none" stroke="#f59e0b" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
          <polyline points={toPoints(pwmValues, 1023, WINDOW)} fill="none" stroke="#4f46e5" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      )}

      {latest && (
        <div className="mt-1 grid grid-cols-2 gap-2 text-center">
          <div className="rounded-lg border-2 border-[#211d35] bg-[#fef3c7] px-2 py-1.5">
            <div className="text-[10px] font-bold text-[#8a8396]">ĐTQ hiện tại</div>
            <div className="font-black text-[#211d35]">{latest.sensor}</div>
          </div>
          <div className="rounded-lg border-2 border-[#211d35] bg-[#eef2ff] px-2 py-1.5">
            <div className="text-[10px] font-bold text-[#8a8396]">PWM đèn (0–255)</div>
            <div className="font-black text-[#211d35]">{latest.pwm}</div>
          </div>
        </div>
      )}
    </div>
  );
}
