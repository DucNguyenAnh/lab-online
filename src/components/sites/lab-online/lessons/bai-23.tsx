import Link from "next/link";
import { Callout } from "@/components/sites/lab-online/callout";
import { SequencePuzzle } from "@/components/sites/lab-online/games/sequence-puzzle";
import { assetPath } from "@/lib/sites/lab-online/asset-path";

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-12 text-xl font-extrabold tracking-tight text-[#211d35] sm:text-2xl">
      {children}
    </h2>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="mt-7 text-base font-extrabold text-[#211d35] sm:text-lg">{children}</h3>;
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 text-[15px] leading-relaxed text-[#211d35]">{children}</p>;
}

function Bullet({ label, children }: { label?: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-2 text-[15px] leading-relaxed text-[#211d35]">
      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#211d35]" />
      <span>
        {label && <strong>{label}: </strong>}
        {children}
      </span>
    </li>
  );
}

export function Bai23Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>
            Lắp ráp, kiểm tra được một mạch điện tử số đơn giản dùng các cổng logic cơ bản.
          </Bullet>
        </ul>
      </Callout>

      <SectionHeading>I — Mục đích, yêu cầu</SectionHeading>

      <SubHeading>1. Mục đích</SubHeading>
      <P>
        Lắp ráp và khảo sát hoạt động của một mạch điện tử số đơn giản (mạch báo cháy) sử dụng các
        cổng logic cơ bản.
      </P>

      <SubHeading>2. Yêu cầu</SubHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Mạch hoạt động đúng chức năng.</Bullet>
        <Bullet>Liên kết giữa các linh kiện trên mạch chắc chắn, gọn gàng.</Bullet>
      </ul>

      <figure className="mt-5 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-23-cam-bien-khoi.jpg")}
          alt="Buồng cảm biến của đầu báo khói quang học"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Buồng cảm biến của đầu báo khói quang học được mở ra, lộ rõ bộ phát và bộ thu quang.
          Nguồn: Wikimedia Commons (Franz van Duns, CC BY-SA 4.0).
        </figcaption>
      </figure>

      <SubHeading>3. Sơ đồ mạch điện</SubHeading>
      <P>
        Sơ đồ khối mạch báo cháy sử dụng các cổng logic cơ bản và các thiết bị cảm biến hoạt động
        như sau:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet>
          Khi có <strong>đồng thời</strong> tín hiệu báo khói và báo cháy (nhiệt độ) từ các cảm
          biến đi vào cổng AND, lối ra của cổng này sẽ có mức điện áp cao (mức logic 1) làm cho LED
          phát sáng.
        </Bullet>
        <Bullet>
          Khi có <strong>một trong hai</strong> tín hiệu báo khói hoặc báo cháy hoặc cả hai đi vào
          cổng OR, lối ra của cổng này sẽ có mức điện áp cao (mức logic 1) làm cho còi kêu.
        </Bullet>
        <Bullet>
          Trong thực tế, một số cảm biến nhiệt có lối ra DO (lối ra dữ liệu tín hiệu số) có thể ở
          mức logic cao (mức điện áp cao) khi chưa có tín hiệu cháy, điều này sẽ làm cho còi hoặc
          LED luôn kêu/sáng sau khi đi qua cổng AND và OR. Để khắc phục vấn đề này, ta có thể sử
          dụng một cổng NOT mắc với lối ra của cảm biến nhiệt trước khi đưa tới cổng OR.
        </Bullet>
      </ul>

      <SectionHeading>II — Chuẩn bị dụng cụ và vật liệu</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Đồng hồ vạn năng: 1 chiếc.</Bullet>
        <Bullet>Bo mạch thử: 1 chiếc.</Bullet>
        <Bullet>LED đơn màu đỏ (điện áp 1,8 – 2 V; dòng điện 10 – 20 mA): 1 chiếc.</Bullet>
        <Bullet>IC 74LS32 (tích hợp 4 cổng OR): 1 chiếc.</Bullet>
        <Bullet>IC 74LS08 (tích hợp 4 cổng AND): 1 chiếc.</Bullet>
        <Bullet>IC 74LS04 (tích hợp 6 cổng NOT): 1 chiếc.</Bullet>
        <Bullet>Điện trở 1 kΩ: 1 chiếc.</Bullet>
        <Bullet>
          Cảm biến nhiệt độ LM393 (điện áp làm việc 3,3 V – 5 V; phát hiện ngọn lửa với ánh sáng
          trong vùng bước sóng từ 760 nm – 1 100 nm): 1 chiếc.
        </Bullet>
        <Bullet>
          Cảm biến khói/khí gas MQ2 (điện áp làm việc +5 V; lối ra tín hiệu số 0 V hoặc 5 V; lối ra
          tương tự từ 0 V tới 5 V): 1 chiếc.
        </Bullet>
        <Bullet>Còi chip 5 V: 1 chiếc.</Bullet>
        <Bullet>Dây cắm: 30 sợi.</Bullet>
        <Bullet>Nguồn acquy hoặc pin 5 V.</Bullet>
      </ul>

      <SectionHeading>III — Nội dung và quy trình thực hành</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Bước 1">
          Tìm hiểu sơ đồ nguyên lí và hoạt động của mạch điện báo cháy.
        </Bullet>
        <Bullet label="Bước 2">
          Chuẩn bị mạch thử và các vật tư, linh kiện cần thiết.
        </Bullet>
        <Bullet label="Bước 3">
          Lắp ráp các linh kiện lên mạch thử theo sơ đồ kết nối (Hình 23.2).
        </Bullet>
        <Bullet label="Bước 4">Kiểm tra mạch lắp ráp.</Bullet>
        <Bullet label="Bước 5">
          Thử nghiệm đưa tín hiệu khói và cháy vào các thiết bị cảm biến xem mạch có hoạt động hay
          không; ghi kết quả vào mẫu báo cáo thực hành.
        </Bullet>
        <Bullet label="Bước 6">Báo cáo kết quả thực hiện.</Bullet>
      </ul>

      <div className="mt-6">
        <SequencePuzzle
          title="Sắp xếp đúng quy trình thực hành"
          instructions="Kéo hoặc bấm chọn từng thẻ để sắp xếp lại đúng thứ tự 6 bước thực hành lắp ráp, kiểm tra mạch báo cháy."
          items={[
            { id: "b1", label: "Tìm hiểu sơ đồ nguyên lí và hoạt động của mạch điện báo cháy" },
            { id: "b2", label: "Chuẩn bị mạch thử và các vật tư, linh kiện cần thiết" },
            { id: "b3", label: "Lắp ráp các linh kiện lên mạch thử theo sơ đồ kết nối" },
            { id: "b4", label: "Kiểm tra mạch lắp ráp" },
            { id: "b5", label: "Thử nghiệm tín hiệu khói, tín hiệu cháy; ghi kết quả vào báo cáo" },
            { id: "b6", label: "Báo cáo kết quả thực hiện" },
          ]}
        />
      </div>

      <div className="mt-5 rounded-2xl border-2 border-[#211d35] bg-[#f1eefa] p-5 text-center shadow-[3px_3px_0px_#211d35]">
        <p className="text-sm font-bold text-[#211d35]">
          Muốn tự tay lắp mạch báo cháy bằng cổng logic?
        </p>
        <Link
          href="/labs/dien-tu-so"
          className="mt-3 inline-flex items-center gap-1.5 rounded-xl border-2 border-[#211d35] bg-[#4f46e5] px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0px_#211d35] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#211d35]"
        >
          Vào Phòng thực hành ảo: Điện tử số &amp; Cổng logic — thử thách &quot;Mạch báo cháy&quot;
        </Link>
      </div>

      <SectionHeading>IV — Tổng kết, đánh giá kết quả thực hành</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Hoàn thành báo cáo theo mẫu, thảo luận và tự đánh giá kết quả.</Bullet>
        <Bullet>Đánh giá chéo kết quả giữa các nhóm.</Bullet>
        <Bullet>
          Giáo viên đánh giá kết quả quá trình học sinh lắp đặt và chấm báo cáo.
        </Bullet>
      </ul>
    </article>
  );
}
