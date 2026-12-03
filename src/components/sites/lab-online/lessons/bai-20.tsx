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

export function Bai20Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>Lắp ráp và kiểm tra được một mạch điện tử ứng dụng khuếch đại thuật toán.</Bullet>
        </ul>
      </Callout>

      <SectionHeading>I — Mục đích, yêu cầu</SectionHeading>

      <SubHeading>1. Mục đích</SubHeading>
      <P>Lắp ráp và khảo sát hoạt động cho mạch khuếch đại đảo.</P>

      <SubHeading>2. Yêu cầu</SubHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Mạch hoạt động đúng chức năng.</Bullet>
        <Bullet>Liên kết giữa các phần tử trên mạch chắc chắn, gọn gàng.</Bullet>
      </ul>

      <figure className="mt-5 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-20-breadboard-op-amp.jpg")}
          alt="IC khuếch đại thuật toán lắp trên bo mạch thử"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          IC khuếch đại thuật toán lắp trên bo mạch thử cùng điện trở và dây nối. Nguồn: Wikimedia
          Commons (Djxvillain, CC BY-SA 3.0).
        </figcaption>
      </figure>

      <SubHeading>3. Sơ đồ mạch điện</SubHeading>
      <P>
        Mạch khuếch đại đảo trong bài thực hành này sử dụng IC khuếch đại thuật toán LM741, với
        điện trở R1 = 1 kΩ và R2 = 2,2 kΩ, nguồn nuôi ±12 V. Bài thực hành chỉ sử dụng các chân 2,
        3, 4, 6, 7 của LM741, trong đó: chân 2 là lối vào đảo (U_vào), chân 6 là lối ra (U_ra),
        chân 3 là lối vào không đảo được nối đất, chân 7 là nguồn dương +12 V và chân 4 là nguồn âm
        −12 V.
      </P>

      <SectionHeading>II — Chuẩn bị dụng cụ và vật liệu</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Điện trở 1 kΩ: 1 chiếc.</Bullet>
        <Bullet>Điện trở 2,2 kΩ: 1 chiếc.</Bullet>
        <Bullet>IC LM741: 1 chiếc.</Bullet>
        <Bullet>Đồng hồ vạn năng: 1 chiếc.</Bullet>
        <Bullet>Pin 1,5 V: 3 chiếc.</Bullet>
        <Bullet>Nguồn ±12 V: 1 chiếc.</Bullet>
        <Bullet>Bo mạch thử: 1 chiếc.</Bullet>
      </ul>

      <SectionHeading>III — Nội dung và quy trình thực hành</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Bước 1">Chuẩn bị mạch thử và các linh kiện cần thiết.</Bullet>
        <Bullet label="Bước 2">Lắp ráp linh kiện lên mạch thử như Hình 20.2.</Bullet>
        <Bullet label="Bước 3">Kiểm tra mạch lắp ráp.</Bullet>
        <Bullet label="Bước 4">
          Kiểm tra, đánh giá hoạt động của mạch điện: Cấp điện áp một chiều (pin) U_vào tới chân 2
          của LM741; đo điện áp U_ra tại chân 6 của LM741, ghi kết quả đo được vào báo cáo thực
          hành; thực hiện đo hai lần đối với mỗi thực nghiệm; đánh giá hoạt động của mạch khuếch đại
          đảo.
        </Bullet>
        <Bullet label="Bước 5">Báo cáo kết quả thực hiện.</Bullet>
      </ul>

      <div className="mt-6">
        <SequencePuzzle
          title="Sắp xếp đúng quy trình thực hành"
          instructions="Kéo hoặc bấm để sắp xếp lại 5 bước thực hành lắp ráp mạch khuếch đại đảo theo đúng thứ tự."
          items={[
            { id: "b1", label: "Chuẩn bị mạch thử và các linh kiện cần thiết" },
            { id: "b2", label: "Lắp ráp linh kiện lên mạch thử" },
            { id: "b3", label: "Kiểm tra mạch lắp ráp" },
            { id: "b4", label: "Cấp điện áp U_vào, đo điện áp U_ra và đánh giá hoạt động" },
            { id: "b5", label: "Báo cáo kết quả thực hiện" },
          ]}
        />
      </div>

      <div className="mt-5 rounded-2xl border-2 border-[#211d35] bg-[#eef2ff] p-5 text-center shadow-[3px_3px_0px_#211d35]">
        <p className="text-sm leading-relaxed text-[#211d35]">
          Muốn tự tay lắp và đo mạch khuếch đại đảo này?
        </p>
        <Link
          href="/labs/mach-khuech-dai-dao"
          className="mt-3 inline-flex items-center gap-1.5 rounded-xl border-2 border-[#211d35] bg-[#4f46e5] px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0px_#211d35] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#211d35]"
        >
          Vào Phòng thực hành ảo: Mạch khuếch đại đảo (LM741)
        </Link>
      </div>

      <SectionHeading>IV — Tổng kết, đánh giá kết quả thực hành</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Hoàn thành báo cáo theo mẫu, thảo luận và tự đánh giá.</Bullet>
        <Bullet>Đánh giá chéo kết quả giữa các nhóm.</Bullet>
        <Bullet>Nhận xét, đánh giá kết quả và chấm báo cáo.</Bullet>
      </ul>
    </article>
  );
}
