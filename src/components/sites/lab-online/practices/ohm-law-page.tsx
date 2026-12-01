import { Palette, Gauge, Lightbulb } from "lucide-react";
import { Callout } from "@/components/sites/lab-online/callout";
import { OhmLawLab } from "@/components/sites/lab-online/games/ohm-law-lab";

const PARTS = [
  { icon: Palette, label: "Điện trở 4 vạch màu" },
  { icon: Gauge, label: "Nguồn điện áp biến thiên" },
  { icon: Lightbulb, label: "Bóng đèn chỉ thị" },
];

export function OhmLawPractice() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
      <div className="min-w-0">
        <OhmLawLab />
      </div>

      <aside className="flex flex-col gap-4">
        <div className="rounded-2xl border-2 border-[#211d35] bg-white p-4 shadow-[3px_3px_0px_#211d35]">
          <p className="text-sm leading-relaxed text-[#211d35]">
            Đọc giá trị điện trở qua vạch màu, sau đó thay đổi điện áp nguồn để quan sát dòng điện
            I = U/R thay đổi theo thời gian thực.
          </p>
        </div>

        <div className="rounded-2xl border-2 border-dashed border-[#211d35]/30 bg-[#f8fafc] p-4">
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
              Đọc đúng giá trị điện trở từ 4 vạch màu theo tiêu chuẩn.
            </li>
            <li className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#211d35]" />
              Hiểu và vận dụng định luật Ohm: U = I·R (hay I = U/R).
            </li>
          </ul>
        </Callout>

        <Callout variant="kham-pha">
          Giữ nguyên điện trở, tăng dần điện áp U và quan sát đồ thị U–I. Vì sao đồ thị luôn là
          một đường thẳng đi qua gốc tọa độ? Độ dốc của đường thẳng đó liên quan gì đến điện trở R?
        </Callout>

        <Callout variant="luyen-tap">
          Đổi điện trở sang một giá trị khác (vd: đổi nhân từ ×100 sang ×10). Với cùng một điện áp
          U, dòng điện I tăng hay giảm? Thử bật mức điện áp cao để xem khi nào bóng đèn có nguy cơ
          cháy — từ đó rút ra cách chọn điện trở an toàn cho mạch điện thực tế.
        </Callout>
      </aside>
    </div>
  );
}
