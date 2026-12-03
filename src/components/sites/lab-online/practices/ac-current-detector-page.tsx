import { Plug, Zap, Cpu, Lightbulb } from "lucide-react";
import { Callout } from "@/components/sites/lab-online/callout";
import { ACCurrentDetector } from "@/components/sites/lab-online/games/ac-current-detector";
import { assetPath } from "@/lib/sites/lab-online/asset-path";

const PARTS = [
  { icon: Plug, label: "Nguồn 12V DC" },
  { icon: null, label: "Cuộn cảm L (13 µH)" },
  { icon: null, label: "Tụ điện C (0,47 µF)" },
  { icon: Cpu, label: "Transistor NPN C1815 ×2" },
  { icon: Zap, label: "Điện trở Rc (330 Ω)" },
  { icon: Lightbulb, label: "LED" },
];

export function ACCurrentDetectorPractice() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
      <div className="min-w-0">
        <ACCurrentDetector />
      </div>

      <aside className="flex flex-col gap-4">
        <div className="rounded-2xl border-2 border-[#211d35] bg-white p-4 shadow-[3px_3px_0px_#211d35]">
          <p className="text-sm leading-relaxed text-[#211d35]">
            Mạch đã được lắp sẵn theo sơ đồ nguyên lí. Bật <strong>dòng điện xoay chiều</strong>{" "}
            trong dây dẫn, sau đó kéo thanh trượt để đưa <strong>cuộn cảm L</strong> lại gần dây dẫn
            và quan sát LED Đ.
          </p>
        </div>

        <figure className="overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath("/sites/lab-online/lessons/bai-17-mach-breadboard.jpg")}
            alt="Một mạch điện tử thật lắp trên bo mạch thử"
            className="h-32 w-full object-cover"
          />
          <figcaption className="bg-[#f9f8fc] px-3 py-2 text-[11px] leading-relaxed text-[#5b5568]">
            Sản phẩm thực tế: mạch điện tử lắp trên bo mạch thử (breadboard) — phòng thực hành ảo
            bên dưới mô phỏng đúng cách lắp và đo trên một mạch như thế này.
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
                {p.icon && <p.icon className="size-3.5" />}
                {p.label}
              </span>
            ))}
          </div>
        </div>

        <Callout variant="muc-tieu" title="Mục tiêu">
          <ul className="space-y-1.5">
            <li className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#211d35]" />
              Lắp ráp và khảo sát hoạt động của mạch phát hiện dòng điện xoay chiều trong dây dẫn
              sử dụng các linh kiện điện tử cơ bản.
            </li>
          </ul>
        </Callout>

        <Callout variant="kham-pha">
          Vì sao phải đưa cuộn cảm L đến gần dây dẫn thay vì chạm trực tiếp vào dây? Gợi ý: hiện
          tượng cảm ứng điện từ — cuộn cảm chỉ cần nằm trong từ trường biến thiên quanh dây dẫn
          mang dòng điện xoay chiều để sinh ra suất điện động cảm ứng.
        </Callout>

        <Callout variant="luyen-tap">
          Bật dòng điện trong dây dẫn, sau đó thử các khoảng cách khác nhau của cuộn cảm L và ghi
          lại khoảng cách tối thiểu (gần nhất) để LED Đ bắt đầu sáng.
        </Callout>
      </aside>
    </div>
  );
}
