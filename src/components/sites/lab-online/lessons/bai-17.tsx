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

export function Bai17Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>
            Lắp ráp, kiểm tra được một mạch điện tử đơn giản dùng các linh kiện điện tử cơ bản.
          </Bullet>
        </ul>
      </Callout>

      <SectionHeading>I — Mục đích, yêu cầu</SectionHeading>

      <SubHeading>1. Mục đích</SubHeading>
      <P>
        Lắp ráp và khảo sát hoạt động của mạch phát hiện dòng điện xoay chiều trong dây dẫn sử dụng
        các linh kiện điện tử cơ bản.
      </P>

      <SubHeading>2. Yêu cầu</SubHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Mạch hoạt động đúng chức năng.</Bullet>
        <Bullet>Liên kết giữa các linh kiện trên mạch chắc chắn, gọn gàng.</Bullet>
      </ul>

      <figure className="mt-5 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-17-mach-breadboard.jpg")}
          alt="Một mạch điện tử lắp trên bo mạch thử"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Một mạch điện tử đơn giản lắp trên bo mạch thử (breadboard). Nguồn: Wikimedia Commons
          (MikeRun, CC BY-SA 4.0).
        </figcaption>
      </figure>

      <SubHeading>3. Sơ đồ mạch điện</SubHeading>
      <P>
        Mạch phát hiện dòng điện xoay chiều trong dây dẫn sử dụng cuộn cảm L (13 µH) phối hợp với
        tụ điện C (0,47 µF) nối tới cực B của transistor T<sub>1</sub> (NPN, C1815); T<sub>1</sub>{" "}
        được mắc nối tầng với transistor T<sub>2</sub> (NPN, C1815); cực C của T<sub>2</sub> nối
        với LED Đ qua điện trở R<sub>C</sub> (330 Ω), toàn mạch được cấp nguồn một chiều 12 V.
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet>
          Để kiểm tra một dây dẫn có dòng điện xoay chiều chạy qua hay không, ta đưa cuộn cảm L của
          mạch điện đến gần dây dẫn. Nếu có dòng điện xoay chiều chạy qua dây dẫn: trong cuộn cảm
          sẽ xuất hiện suất điện động cảm ứng e<sub>B</sub> làm mở hai transistor T<sub>1</sub> và
          T<sub>2</sub>. Dòng điện i<sub>C</sub> chạy qua LED Đ có giá trị lớn khiến LED Đ bật
          sáng.
        </Bullet>
        <Bullet>
          Ngược lại, nếu không có dòng điện chạy qua dây dẫn: khi đó i<sub>C</sub> = 0 và LED Đ sẽ
          không bật sáng.
        </Bullet>
      </ul>

      <SectionHeading>II — Chuẩn bị dụng cụ và vật liệu</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Đồng hồ vạn năng: 1 chiếc.</Bullet>
        <Bullet>Bo mạch thử: 1 chiếc.</Bullet>
        <Bullet>Dây thông tin một lõi để nối mạch điện: 2 m.</Bullet>
        <Bullet>Điện trở 330 Ω: 1 chiếc.</Bullet>
        <Bullet>Cuộn cảm lõi không khí 13 µH.</Bullet>
        <Bullet>Tụ phân cực 0,47 µF – 50 V: 1 chiếc.</Bullet>
        <Bullet>Transistor NPN C1815: 2 chiếc.</Bullet>
        <Bullet>LED 5 mA – 18 mA/2,2 V: 1 chiếc.</Bullet>
        <Bullet>Nguồn một chiều 12 V.</Bullet>
        <Bullet>Nguồn xoay chiều 220 V – 50 Hz và tải sử dụng quạt điện nối với nguồn xoay chiều.</Bullet>
      </ul>

      <SectionHeading>III — Nội dung và quy trình thực hành</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Bước 1">Chuẩn bị mạch thử và các linh kiện cần thiết.</Bullet>
        <Bullet label="Bước 2">
          Lắp ráp các linh kiện lên mạch thử theo sơ đồ nguyên lí của mạch.
        </Bullet>
        <Bullet label="Bước 3">Kiểm tra mạch lắp ráp.</Bullet>
        <Bullet label="Bước 4">
          Thử nghiệm bật/tắt công tắc cho phép dòng điện xoay chiều chạy qua một dây dẫn; đưa cuộn
          cảm L đến gần dây dẫn để phát hiện có dòng điện chạy trong dây dẫn hay không; ghi kết quả
          vào mẫu báo cáo thực hành.
        </Bullet>
        <Bullet label="Bước 5">Báo cáo kết quả thực hiện.</Bullet>
      </ul>

      <div className="mt-6">
        <SequencePuzzle
          title="Sắp xếp đúng quy trình thực hành"
          instructions="Kéo hoặc bấm chọn từng thẻ để sắp xếp lại đúng thứ tự 5 bước thực hành lắp ráp mạch phát hiện dòng điện xoay chiều trong dây dẫn."
          items={[
            { id: "b1", label: "Chuẩn bị mạch thử và các linh kiện cần thiết" },
            { id: "b2", label: "Lắp ráp các linh kiện lên mạch thử theo sơ đồ nguyên lí" },
            { id: "b3", label: "Kiểm tra mạch lắp ráp" },
            { id: "b4", label: "Thử nghiệm bật/tắt công tắc, đưa cuộn cảm L đến gần dây dẫn và ghi kết quả" },
            { id: "b5", label: "Báo cáo kết quả thực hiện" },
          ]}
        />
      </div>

      <div className="mt-5 rounded-2xl border-2 border-[#211d35] bg-[#eef2ff] p-5 text-center shadow-[3px_3px_0px_#211d35]">
        <p className="text-sm leading-relaxed text-[#211d35]">
          Muốn tự tay thử nghiệm mạch dò dòng điện này?
        </p>
        <Link
          href="/labs/mach-phat-hien-dong-dien-xoay-chieu"
          className="mt-3 inline-flex items-center gap-1.5 rounded-xl border-2 border-[#211d35] bg-[#4f46e5] px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0px_#211d35] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#211d35]"
        >
          Vào Phòng thực hành ảo: Mạch phát hiện dòng điện xoay chiều
        </Link>
      </div>

      <SectionHeading>IV — Tổng kết, đánh giá kết quả thực hành</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Hoàn thành báo cáo theo mẫu, thảo luận và tự đánh giá kết quả.</Bullet>
        <Bullet>Đánh giá chéo kết quả giữa các nhóm.</Bullet>
        <Bullet>Nhận xét, đánh giá kết quả và chấm báo cáo.</Bullet>
      </ul>
    </article>
  );
}
