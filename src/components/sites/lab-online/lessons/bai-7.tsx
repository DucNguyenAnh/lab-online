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

export function Bai7Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>
            Vẽ và trình bày được sơ đồ, các thông số kĩ thuật của mạng điện hạ áp dùng trong sinh
            hoạt.
          </Bullet>
        </ul>
      </Callout>

      <SectionHeading>I — Sơ đồ mạng điện hạ áp dùng trong sinh hoạt</SectionHeading>

      <SubHeading>1. Mạng điện hạ áp dùng trong sinh hoạt</SubHeading>
      <P>
        Mạng điện hạ áp dùng trong sinh hoạt thuộc lưới điện phân phối, có nhiệm vụ truyền tải
        năng lượng điện từ trạm biến áp phân phối đến công tơ điện của người dùng là các hộ gia
        đình.
      </P>
      <P>Các đặc điểm của mạng điện hạ áp trong sinh hoạt:</P>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Số lượng hộ gia đình sử dụng điện lớn.</Bullet>
        <Bullet>Tải tiêu thụ điện có quy mô nhỏ và phân tán.</Bullet>
        <Bullet>
          Mức điện áp thấp. Mạng điện hạ áp dùng trong sinh hoạt của Việt Nam có điện áp 220 V,
          tần số 50 Hz.
        </Bullet>
      </ul>

      <div className="mt-5 rounded-2xl border-2 border-[#211d35] bg-white p-5 shadow-[3px_3px_0px_#211d35]">
        <p className="text-xs font-bold text-[#5b5568]">Thông tin bổ sung</p>
        <p className="mt-2 text-[15px] leading-relaxed text-[#211d35]">
          Mức điện áp trong lưới điện hạ áp của các quốc gia và vùng lãnh thổ trên thế giới được
          chia thành 2 loại: loại thứ nhất 220 V được sử dụng rộng rãi ở phần lớn các quốc gia
          châu Âu, nhiều nước châu Á, châu Phi trong đó có Việt Nam; loại thứ hai 110 V được sử
          dụng ở khu vực Bắc Mỹ, một số nước Nam Mỹ, Nhật Bản và Đài Loan (Trung Quốc).
        </p>
      </div>

      <SubHeading>2. Sơ đồ mạng điện</SubHeading>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Nguồn điện cấp cho một khu dân cư được lấy từ đường dây trung áp 22 kV, em hãy cho biết:
          Làm thế nào để có thể cung cấp điện năng cho các hộ gia đình trong khu dân cư này?
        </Callout>
      </div>

      <P>
        Mạng điện hạ áp dùng trong sinh hoạt có sơ đồ bao gồm: trạm biến áp hạ áp, tủ điện phân
        phối tổng, tủ điện phân phối khu vực (nhánh), dây cáp dẫn điện.
      </P>

      <figure className="mt-6 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-7-tram-bien-ap-ha-ap.jpg")}
          alt="Máy biến áp hạ áp lắp trên cột điện"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Máy biến áp hạ áp lắp trên cột điện, hạ điện áp xuống mức sử dụng trong sinh hoạt trước
          khi cấp cho khu dân cư. Nguồn: Wikimedia Commons (Glogger, CC BY-SA 3.0).
        </figcaption>
      </figure>

      <ul className="mt-5 space-y-2.5">
        <Bullet label="a) Trạm biến áp">
          sử dụng máy biến áp hạ áp, có đầu vào lấy điện từ lưới điện phân phối (thường là đường
          trung áp 22 kV hoặc 35 kV), đầu ra là điện hạ áp ba pha, bốn dây có mức điện áp
          380/220 V để cung cấp điện năng cho mạng điện sinh hoạt.
        </Bullet>
        <Bullet label="b) Tủ điện phân phối tổng">
          được đặt ở trạm biến áp, lấy điện từ đường hạ áp 380/220 V của máy biến áp để phân phối
          cho các tủ điện phân phối khu vực. Tủ điện chứa các thiết bị đóng – cắt nguồn điện cấp
          cho các khu vực và bảo vệ mạch điện chống quá tải, ngắn mạch, thường sử dụng aptomat ba
          pha loại ACB hoặc MCCB.
        </Bullet>
        <Bullet label="c) Tủ điện phân phối khu vực">
          được đặt ở các khu vực dân cư, lấy điện từ tủ điện phân phối tổng để phân phối tiếp đến
          các hộ gia đình. Ngoài ra, có thể có tủ điện cho sinh hoạt cộng đồng cung cấp điện cho
          hệ thống chiếu sáng khu vực, bơm nước,... Tủ điện chứa các thiết bị đóng – cắt nguồn
          điện và bảo vệ chống quá tải, ngắn mạch, thường sử dụng aptomat loại MCCB hoặc MCB.
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="kham-pha" title="Kết nối năng lực">
          Hãy tìm hiểu thêm thông tin về các loại aptomat ACB, MCCB, MCB.
        </Callout>
      </div>

      <ul className="mt-5 space-y-2.5">
        <Bullet label="d) Đường cáp điện">
          kết nối các thành phần trong lưới điện hạ áp và truyền tải điện năng từ nguồn đến nơi
          tiêu thụ điện là các hộ gia đình. Đường dây trục chính nối từ tủ điện phân phối tổng đến
          các tủ điện phân phối nhánh là ba pha bốn dây. Đường dây nhánh nối từ tủ điện khu vực
          đến các hộ gia đình chủ yếu là các đường một pha hai dây, một số trường hợp là ba pha
          bốn dây. Các đường rẽ nhánh được thiết kế đảm bảo cân bằng tải giữa các pha của nguồn
          điện. Mạng điện gia đình được kết nối từ công tơ điện với đường rẽ nhánh của mạng điện
          hạ áp.
        </Bullet>
      </ul>

      <div className="mt-6">
        <SequencePuzzle
          title="Sắp xếp sơ đồ mạng điện hạ áp sinh hoạt"
          instructions="Kéo hoặc bấm để sắp xếp đúng thứ tự cấp điện, từ trạm biến áp đến hộ gia đình."
          items={[
            { id: "tram-bien-ap", label: "Trạm biến áp hạ áp (380/220 V)" },
            { id: "tu-tong", label: "Tủ điện phân phối tổng" },
            { id: "tu-khu-vuc", label: "Tủ điện phân phối khu vực (nhánh)" },
            { id: "day-cap", label: "Đường cáp điện đến hộ gia đình" },
          ]}
        />
      </div>

      <SectionHeading>II — Thông số kĩ thuật của mạng điện hạ áp dùng trong sinh hoạt</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Mức điện áp">380/220 V.</Bullet>
        <Bullet label="Tần số điện lưới">50 Hz.</Bullet>
        <Bullet label="Sai số cho phép">
          điện áp không quá ±5%; tần số không quá ±5%.
        </Bullet>
        <Bullet label="Công suất">
          công suất của lưới điện từ 50 kW đến 2 500 kW, tuỳ thuộc vào công suất của máy biến áp
          cấp điện cho khu vực.
        </Bullet>
      </ul>

      <SectionHeading>Luyện tập</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>So sánh mạng điện sản xuất quy mô nhỏ và mạng điện hạ áp dùng trong sinh hoạt.</Bullet>
        <Bullet>Vẽ sơ đồ mạng điện hạ áp cấp cho hai khu dân cư và một hệ thống chiếu sáng công cộng.</Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="van-dung">
          Tìm hiểu, vẽ và mô tả về sơ đồ mạng điện hạ áp tại nơi em cư trú.
        </Callout>
      </div>
    </article>
  );
}
