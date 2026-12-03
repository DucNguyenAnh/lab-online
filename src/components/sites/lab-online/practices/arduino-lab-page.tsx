"use client";

import { useState } from "react";
import { Cpu, Lightbulb, Radar, Sun, TrafficCone } from "lucide-react";
import { Callout } from "@/components/sites/lab-online/callout";
import { ArduinoIde } from "@/components/sites/lab-online/games/arduino-ide";
import { ARDUINO_SCENARIOS, type ArduinoScenario } from "@/lib/sites/lab-online/arduino-scenarios";
import { assetPath } from "@/lib/sites/lab-online/asset-path";
import { cn } from "@/lib/utils";

const SCENARIO_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  blink: Lightbulb,
  traffic: TrafficCone,
  pir: Radar,
  ldr: Sun,
};

export function ArduinoLabPractice() {
  const [scenarioId, setScenarioId] = useState(ARDUINO_SCENARIOS[0].id);
  const scenario = ARDUINO_SCENARIOS.find((s) => s.id === scenarioId) ?? ARDUINO_SCENARIOS[0];

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex flex-wrap gap-1.5">
          {ARDUINO_SCENARIOS.map((s) => {
            const Icon = SCENARIO_ICONS[s.id] ?? Cpu;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setScenarioId(s.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-xl border-2 border-[#211d35] px-3.5 py-2 text-xs font-black transition",
                  scenarioId === s.id
                    ? "bg-[#4f46e5] text-white shadow-[2px_2px_0px_#211d35]"
                    : "bg-white text-[#211d35] hover:bg-[#f9f8fc]"
                )}
              >
                <Icon className="size-3.5" />
                {s.shortLabel}
              </button>
            );
          })}
        </div>

        <ArduinoIde key={scenario.id} scenario={scenario} />

        <ScenarioHelp scenario={scenario} />
      </div>

      <aside className="flex flex-col gap-4">
        <div className="rounded-2xl border-2 border-[#211d35] bg-white p-4 shadow-[3px_3px_0px_#211d35]">
          <p className="text-sm leading-relaxed text-[#211d35]">
            Viết mã lệnh Arduino thật (setup/loop, digitalWrite, digitalRead, delay, Serial…), bấm{" "}
            <strong>Chạy</strong> để mô phỏng ngay trên trình duyệt — không cần mạch thật hay dây cắm.
          </p>
        </div>

        <figure className="overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath(
              scenario.id === "ldr"
                ? "/sites/lab-online/lessons/bai-26-dien-tro-quang.jpg"
                : "/sites/lab-online/lessons/bai-25-arduino-uno.jpg"
            )}
            alt={
              scenario.id === "ldr"
                ? "Điện trở quang (LDR) thật dùng trong các mạch cảm biến ánh sáng"
                : "Mạch Arduino Uno thật"
            }
            className="h-32 w-full object-cover"
          />
          <figcaption className="bg-[#f9f8fc] px-3 py-2 text-[11px] leading-relaxed text-[#5b5568]">
            {scenario.id === "ldr"
              ? "Sản phẩm thực tế: điện trở quang (LDR) — mạch mô phỏng dùng đúng nguyên lí cảm biến này."
              : "Sản phẩm thực tế: mạch Arduino Uno — mã lệnh bên dưới chạy mô phỏng đúng như trên mạch thật."}
          </figcaption>
        </figure>

        <Callout variant="muc-tieu" title="Mục tiêu">
          <ul className="space-y-1.5">
            <li className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#211d35]" />
              Đọc hiểu và chỉnh sửa một chương trình Arduino gồm setup() và loop().
            </li>
            <li className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#211d35]" />
              Sử dụng đúng digitalWrite, digitalRead, delay, Serial.println trong các bài toán thực tế.
            </li>
            <li className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#211d35]" />
              Thiết kế logic điều khiển cho đèn giao thông và cảm biến chuyển động PIR.
            </li>
            <li className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#211d35]" />
              Sử dụng analogRead, map, constrain, analogWrite để tự động điều chỉnh độ sáng LED theo
              cảm biến ánh sáng (điện trở quang).
            </li>
          </ul>
        </Callout>

        <Callout variant="kham-pha">
          Vì sao <code>delay()</code> làm cả chương trình &quot;đứng hình&quot;? Trong các dự án Arduino
          nâng cao, người ta thường thay <code>delay()</code> bằng cách so sánh <code>millis()</code> để
          vừa chớp đèn vừa đọc cảm biến cùng lúc — không bị trễ. Bài PIR gợi ý đúng kĩ thuật này ở phần
          nâng cao.
        </Callout>

        <Callout variant="luyen-tap">
          Mỗi bài có khung mã khởi đầu — hãy chạy thử trước, sau đó chỉnh sửa theo gợi ý bên dưới mạch mô
          phỏng. Hai bài Đèn giao thông và Cảm biến PIR có khung kiểm tra tự động chấm trực tiếp khi mạch
          đang chạy.
        </Callout>
      </aside>
    </div>
  );
}

function ScenarioHelp({ scenario }: { scenario: ArduinoScenario }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-[#211d35]/30 bg-[#f8fafc] p-4">
      <p className="mb-2 text-[11px] font-black tracking-wide text-[#5b5568] uppercase">
        Hướng dẫn — {scenario.shortLabel}
      </p>
      <ul className="space-y-1.5 text-sm leading-relaxed text-[#211d35]">
        {scenario.instructions.map((text, i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#4f46e5]" />
            {text}
          </li>
        ))}
      </ul>
    </div>
  );
}
