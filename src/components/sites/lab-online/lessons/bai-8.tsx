import { Callout } from "@/components/sites/lab-online/callout";
import { ElectricalStructureDiagram } from "@/components/sites/lab-online/electrical-structure-diagram";
import { SymbolTable } from "@/components/sites/lab-online/symbol-table";
import { StructurePuzzle } from "@/components/sites/lab-online/games/structure-puzzle";
import { DeviceMatchGame } from "@/components/sites/lab-online/games/device-match";
import { electricalSymbols } from "@/lib/sites/lab-online/electrical-symbols";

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

export function Bai8Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>Vẽ và mô tả được cấu trúc chung của hệ thống điện trong gia đình</Bullet>
          <Bullet>Vẽ được sơ đồ nguyên lí và sơ đồ lắp đặt của hệ thống điện trong gia đình</Bullet>
        </ul>
      </Callout>

      <SectionHeading>I — Cấu trúc chung của hệ thống điện trong gia đình</SectionHeading>

      <P>
        Hệ thống điện trong gia đình có nhiệm vụ phân phối điện năng từ mạng điện hạ áp cho các
        tải tiêu thụ là các thiết bị sử dụng điện trong gia đình. Cấu trúc của hệ thống điện bao
        gồm các thành phần: thiết bị đóng – cắt và đo lường điện; tủ điện tổng; các tủ điện
        nhánh; công tắc và thiết bị lấy điện; dây dẫn điện.
      </P>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Quan sát sơ đồ cấu trúc và cho biết thứ tự kết nối các thành phần, thiết bị trong hệ
          thống điện gia đình từ nguồn đến tải tiêu thụ.
        </Callout>
      </div>

      <P>Vai trò của từng thành phần có trong hệ thống điện gia đình được mô tả như sau:</P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Thiết bị đóng – cắt nguồn và đo lường điện">
          có nhiệm vụ bảo vệ chống quá tải và đóng hoặc cắt nguồn điện từ lưới hạ áp cấp cho hệ
          thống điện qua thiết bị đo lường điện. Thiết bị đo lường là công tơ điện dùng để đo
          lượng điện năng tiêu thụ trong hệ thống điện. Thiết bị đóng – cắt nguồn và công tơ điện
          được đặt trong tủ điện ngoài trời.
        </Bullet>
        <Bullet label="Tủ điện tổng">
          được đặt trong nhà, chứa các thiết bị đóng – cắt điện có nhiệm vụ bảo vệ chống quá tải
          và đóng – cắt nguồn điện từ công tơ cấp cho hệ thống điện và các mạch nhánh.
        </Bullet>
        <Bullet label="Các tủ điện nhánh">
          được đặt trong các phòng hoặc tầng nhà, chứa các thiết bị đóng – cắt điện có nhiệm vụ
          bảo vệ chống quá tải và đóng cắt nguồn điện mạch nhánh cấp cho hệ thống chiếu sáng,
          điều hoà nhiệt độ, ổ cắm điện,…
        </Bullet>
        <Bullet label="Công tắc và thiết bị lấy điện">
          công tắc có nhiệm vụ đóng – cắt nguồn điện từ tủ điện nhánh cấp cho tải, thường là các
          đèn chiếu sáng, bình nóng lạnh,…; thiết bị lấy điện gồm ổ cắm và phích cắm điện có
          nhiệm vụ lấy điện từ hệ thống điện cấp cho tải như quạt, tủ lạnh,…
        </Bullet>
        <Bullet label="Dây dẫn điện">
          kết nối các thành phần, thiết bị trong lưới điện và truyền tải điện năng từ nguồn đến
          tải tiêu thụ. Đường dây có thể đi nổi hoặc ngầm trong tường.
        </Bullet>
      </ul>

      <div className="mt-6">
        <StructurePuzzle />
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border-2 border-[#211d35] bg-[#f9f8fc] p-5 shadow-[3px_3px_0px_#211d35]">
        <p className="mb-4 text-center text-xs font-bold text-[#5b5568]">
          Hình 8.2 — Sơ đồ cấu trúc chung của hệ thống điện trong gia đình (đáp án tham khảo)
        </p>
        <ElectricalStructureDiagram />
      </div>

      <div className="mt-5">
        <Callout variant="luyen-tap">
          Vẽ và mô tả cấu trúc chung hệ thống điện gia đình có 1 phòng khách, 2 phòng ngủ, 1
          phòng bếp và 1 phòng vệ sinh.
        </Callout>
      </div>

      <SectionHeading>II — Sơ đồ hệ thống điện trong gia đình</SectionHeading>

      <SubHeading>1. Sơ đồ nguyên lí</SubHeading>
      <P>
        Sơ đồ nguyên lí thể hiện hoạt động và kết nối giữa các thiết bị trong hệ thống điện,
        không chỉ rõ vị trí lắp đặt cụ thể và khoảng cách đường dây nối giữa chúng.
      </P>

      <p className="mt-6 text-xs font-bold text-[#5b5568]">
        Bảng 8.1. Quy ước một số kí hiệu thông dụng trong sơ đồ hệ thống điện gia đình theo TCVN
        1615-75 và TCVN 1623-75 (minh hoạ)
      </p>
      <div className="mt-3">
        <SymbolTable symbols={electricalSymbols} />
      </div>

      <div className="mt-6">
        <DeviceMatchGame />
      </div>

      <P>Quy trình vẽ sơ đồ nguyên lí của hệ thống điện như sau:</P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Bước 1">
          Xác định mục đích và yêu cầu của mạch điện, từ đó xác định các phần tử của mạch điện và
          kí hiệu của các phần tử đó.
        </Bullet>
        <Bullet label="Bước 2">Phân tích mối liên hệ điện của các phần tử trong hệ thống điện.</Bullet>
        <Bullet label="Bước 3">Vẽ sơ đồ nguyên lí hệ thống điện.</Bullet>
      </ul>

      <div className="mt-5 rounded-2xl border-2 border-[#211d35] bg-white p-5 shadow-[3px_3px_0px_#211d35]">
        <p className="text-xs font-bold text-[#5b5568]">
          Ví dụ — Sơ đồ nguyên lí hệ thống điện trong gia đình có một phòng
        </p>
        <ul className="mt-3 space-y-2.5">
          <Bullet>
            Nguồn điện 220 V từ lưới hạ áp được nối vào dây pha (L) và dây trung tính (N) của
            mạng điện, sau đó được nối vào tủ điện ngoài trời, lần lượt qua aptomat nguồn và công
            tơ điện.
          </Bullet>
          <Bullet>Aptomat tổng lấy điện từ công tơ điện cấp cho 2 aptomat nhánh tương ứng với 2 phòng.</Bullet>
          <Bullet>
            Aptomat nhánh cấp điện cho các thiết bị điện trong phòng như: đèn chiếu sáng, điều
            hoà nhiệt độ, ổ cắm,…
          </Bullet>
        </ul>
      </div>

      <SubHeading>2. Sơ đồ lắp đặt</SubHeading>
      <P>
        Sơ đồ lắp đặt là sơ đồ thể hiện vị trí kết nối các thiết bị trong hệ thống điện. Sơ đồ
        lắp đặt dùng để dự trù nguyên vật liệu, thi công lắp đặt, cũng như xử lí, khắc phục sự cố
        điện.
      </P>

      <P>Sơ đồ lắp đặt được thực hiện theo các bước sau:</P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Bước 1">
          Dựa vào sơ đồ nguyên lí và vị trí các thiết bị điện trong hệ thống điện, thống kê số
          lượng các thiết bị điện, phần tử đóng cắt, bảo vệ và cấp nguồn; kí hiệu các thiết bị,
          phần tử điện trong sơ đồ hệ thống điện.
        </Bullet>
        <Bullet label="Bước 2">
          Xác định vị trí của các tải tiêu thụ trong gia đình, đảm bảo phù hợp công năng sử dụng;
          xác định vị trí lắp đặt của các tủ điện tổng, tủ điện nhánh và tủ điện trong các phòng;
          xác định vị trí các bảng điện, công tắc, thiết bị điều khiển trong hệ thống điện.
        </Bullet>
        <Bullet label="Bước 3">
          Vẽ đường dây nguồn; vẽ đường dây dẫn kết nối các thiết bị và phần tử mạch điện với
          nguồn điện; đảm bảo nối đúng, an toàn, đồng thời giữ cho sơ đồ gọn gàng và dễ đọc.
        </Bullet>
      </ul>

      <SectionHeading>Luyện tập</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Hãy cho biết sự khác nhau giữa sơ đồ lắp đặt và sơ đồ nguyên lí.</Bullet>
        <Bullet>
          Hãy vẽ sơ đồ nguyên lí và sơ đồ lắp đặt hệ thống điện trong một phòng gồm có 2 bóng
          đèn, 1 điều hoà nhiệt độ, 4 ổ cắm.
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="van-dung">
          <p>Tìm hiểu hệ thống điện trong gia đình em và thực hiện các công việc sau:</p>
          <ul className="mt-2 space-y-1.5">
            <Bullet>Vẽ và mô tả sơ đồ cấu trúc chung hệ thống điện.</Bullet>
            <Bullet>Vẽ sơ đồ nguyên lí hệ thống điện.</Bullet>
            <Bullet>Vẽ sơ đồ lắp đặt cho hệ thống điện.</Bullet>
          </ul>
        </Callout>
      </div>
    </article>
  );
}
