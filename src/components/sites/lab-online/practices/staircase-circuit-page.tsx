import { Plug, Zap, ToggleLeft, Lightbulb } from "lucide-react";
import { Callout } from "@/components/sites/lab-online/callout";
import { StaircaseCircuit } from "@/components/sites/lab-online/games/staircase-circuit";

const PARTS = [
  { icon: Plug, label: "Nguồn AC 220V" },
  { icon: Zap, label: "Aptomat (MCB)" },
  { icon: ToggleLeft, label: "Công tắc 3 cực × 2" },
  { icon: Lightbulb, label: "Bóng đèn" },
  { icon: null, label: "Dây nối" },
];

export function StaircaseCircuitPractice() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
      <div className="min-w-0">
        <StaircaseCircuit />
      </div>

      <aside className="flex flex-col gap-4">
        <div className="rounded-2xl border-2 border-[#151515] bg-white p-4 shadow-[3px_3px_0px_#151515]">
          <p className="text-sm leading-relaxed text-[#151515]">
            Nối dây từ <strong>Nguồn</strong> → <strong>Aptomat</strong> → <strong>Công tắc 1</strong> →{" "}
            <strong>Công tắc 2</strong> → <strong>Bóng đèn</strong> → về lại <strong>Nguồn</strong>,
            sao cho dù bật ở công tắc nào, đèn cũng sáng/tắt được — đúng kiểu mạch cầu thang thật.
          </p>
        </div>

        <div className="rounded-2xl border-2 border-dashed border-[#151515]/30 bg-[#f8fafc] p-4">
          <p className="mb-2 text-[11px] font-black tracking-wide text-[#505a68] uppercase">
            Rổ linh kiện
          </p>
          <div className="flex flex-wrap gap-2">
            {PARTS.map((p) => (
              <span
                key={p.label}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#151515] bg-white px-2.5 py-1 text-[11px] font-bold text-[#151515]"
              >
                {p.icon && <p.icon className="size-3.5" />}
                {p.label}
              </span>
            ))}
          </div>
        </div>

        <Callout variant="muc-tieu" title="Mục tiêu">
          <ul className="space-y-1.5">
            <li className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#151515]" />
              Lắp đúng mạch điều khiển 1 bóng đèn từ 2 vị trí công tắc khác nhau.
            </li>
            <li className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#151515]" />
              Nhận biết mạch hở (đèn không sáng) và chập mạch (đoản mạch, nguy hiểm thực tế).
            </li>
          </ul>
        </Callout>

        <Callout variant="kham-pha">
          Vì sao mạch cầu thang cần công tắc 3 cực thay vì công tắc hai cực thường? Thử đổi dây
          giữa cực 1 và cực 2 của một công tắc để xem điều gì xảy ra.
        </Callout>

        <Callout variant="luyen-tap">
          Sau khi mạch chạy đúng, bấm từng công tắc và quan sát: dù đang bật ở công tắc nào, bấm
          công tắc còn lại cũng phải đổi được trạng thái đèn.
        </Callout>
      </aside>
    </div>
  );
}
