import { Cpu, ToggleLeft, Lightbulb } from "lucide-react";
import { Callout } from "@/components/sites/lab-online/callout";
import { LogicGateExplorer } from "@/components/sites/lab-online/games/logic-gate-explorer";
import { LogicCircuitBuilder } from "@/components/sites/lab-online/games/logic-circuit-builder";
import { assetPath } from "@/lib/sites/lab-online/asset-path";

const PARTS = [
  { icon: ToggleLeft, label: "Công tắc đầu vào" },
  { icon: Cpu, label: "Cổng AND · OR · NOT · NAND · NOR · XOR" },
  { icon: Lightbulb, label: "Đèn báo đầu ra" },
];

export function LogicGatesPractice() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
      <div className="flex min-w-0 flex-col gap-5">
        <LogicGateExplorer />
        <LogicCircuitBuilder />
      </div>

      <aside className="flex flex-col gap-4">
        <div className="rounded-2xl border-2 border-[#211d35] bg-white p-4 shadow-[3px_3px_0px_#211d35]">
          <p className="text-sm leading-relaxed text-[#211d35]">
            Khám phá bảng chân trị của từng cổng logic, sau đó dùng chính các cổng đó để tự lắp một
            mạch điện tử số hoàn chỉnh — y như cách máy tính xử lí tín hiệu 0/1 bên trong.
          </p>
        </div>

        <figure className="overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath("/sites/lab-online/lessons/bai-23-cam-bien-khoi.jpg")}
            alt="Cảm biến khói thật trong một hệ thống báo cháy"
            className="h-32 w-full object-cover"
          />
          <figcaption className="bg-[#f9f8fc] px-3 py-2 text-[11px] leading-relaxed text-[#5b5568]">
            Sản phẩm thực tế: cảm biến khói trong hệ thống báo cháy — thử thách &quot;Mạch báo cháy&quot;
            bên dưới mô phỏng đúng nguyên lí của thiết bị này.
          </figcaption>
        </figure>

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
              Nêu được chức năng và lập bảng chân trị của các cổng AND, OR, NOT, NAND, NOR, XOR.
            </li>
            <li className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#211d35]" />
              Ghép nhiều cổng logic thành một mạch điện tử số thực hiện một chức năng cho trước.
            </li>
          </ul>
        </Callout>

        <Callout variant="kham-pha">
          Vì sao NAND và NOR được gọi là &quot;cổng phổ dụng&quot;? Thử dùng toàn bộ cổng NAND (và
          chỉ NAND) để tạo ra chức năng của cổng NOT, rồi của cổng AND — bạn sẽ thấy chỉ cần một
          loại cổng cũng có thể xây dựng mọi mạch logic.
        </Callout>

        <Callout variant="luyen-tap">
          Bấm &quot;Mạch mẫu&quot; để xem một mạch AND đơn giản đã lắp sẵn, sau đó thử các thử thách
          bên dưới bảng mạch: dựng XOR từ AND/OR/NOT, mạch báo động, khoá an toàn 2 tay, và bộ cộng
          bán phần (nền tảng của mọi phép cộng trong máy tính).
        </Callout>
      </aside>
    </div>
  );
}
