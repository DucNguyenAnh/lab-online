import { Cpu, Zap, Battery, Plug, Gauge } from "lucide-react";
import { Callout } from "@/components/sites/lab-online/callout";
import { InvertingAmpBreadboard } from "@/components/sites/lab-online/games/inverting-amp-breadboard";
import { assetPath } from "@/lib/sites/lab-online/asset-path";

const PARTS = [
  { icon: Cpu, label: "IC LM741" },
  { icon: Zap, label: "Điện trở 1 kΩ" },
  { icon: Zap, label: "Điện trở 2,2 kΩ" },
  { icon: Battery, label: "Pin 1,5V × 3" },
  { icon: Plug, label: "Nguồn ±12V" },
  { icon: Gauge, label: "Đồng hồ vạn năng" },
];

export function InvertingAmpPractice() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
      <div className="min-w-0">
        <InvertingAmpBreadboard />
      </div>

      <aside className="flex flex-col gap-4">
        <div className="rounded-2xl border-2 border-[#211d35] bg-white p-4 shadow-[3px_3px_0px_#211d35]">
          <p className="text-sm leading-relaxed text-[#211d35]">
            Chọn số pin 1,5 V và cực tính để tạo điện áp <strong>U_vào</strong> đưa vào chân 2 của{" "}
            <strong>IC LM741</strong>, bấm <strong>Cấp nguồn</strong> rồi đọc <strong>U_ra</strong>{" "}
            trên đồng hồ vạn năng tại chân 6 — đúng quy trình đo trong SGK.
          </p>
        </div>

        <figure className="overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath("/sites/lab-online/lessons/bai-20-breadboard-op-amp.jpg")}
            alt="IC khuếch đại thuật toán lắp trên bo mạch thử"
            className="h-32 w-full object-cover"
          />
          <figcaption className="bg-[#f9f8fc] px-3 py-2 text-[11px] leading-relaxed text-[#5b5568]">
            Sản phẩm thực tế: IC khuếch đại thuật toán lắp trên bo mạch thử — phòng thực hành ảo
            bên dưới mô phỏng đúng mạch khuếch đại đảo này.
          </figcaption>
        </figure>

        <div className="rounded-2xl border-2 border-dashed border-[#211d35]/30 bg-[#f9f8fc] p-4">
          <p className="mb-2 text-[11px] font-black tracking-wide text-[#5b5568] uppercase">
            Rổ linh kiện
          </p>
          <div className="flex flex-wrap gap-2">
            {PARTS.map((p) => (
              <span
                key={p.label}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#211d35] bg-white px-2.5 py-1 text-[11px] font-bold text-[#211d35]"
              >
                <p.icon className="size-3.5" />
                {p.label}
              </span>
            ))}
          </div>
        </div>

        <Callout variant="muc-tieu" title="Mục tiêu">
          <ul className="space-y-1.5">
            <li className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#211d35]" />
              Lắp ráp và kiểm tra được mạch khuếch đại đảo dùng IC khuếch đại thuật toán LM741.
            </li>
            <li className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#211d35]" />
              Đo được U_vào, U_ra bằng đồng hồ vạn năng và so sánh với công thức lí thuyết.
            </li>
          </ul>
        </Callout>

        <Callout variant="kham-pha">
          Vì sao U_ra luôn ngược dấu với U_vào trong mạch này? Gợi ý: để ý dấu trừ trong công thức
          U_ra = −(R2/R1)·U_vào.
        </Callout>

        <Callout variant="luyen-tap">
          Hãy thử cả 6 tổ hợp pin có thể có (1, 2, 3 pin với cả hai cực tính), ghi lại U_vào và U_ra
          đo được mỗi lần, rồi so sánh với kết quả tính tay theo công thức U_ra = −2,2 × U_vào.
        </Callout>
      </aside>
    </div>
  );
}
