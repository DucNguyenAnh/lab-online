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

export function Bai6Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>
            Mô tả được cấu trúc chung, các thiết bị và vai trò của chúng trong mạng điện sản xuất
            quy mô nhỏ
          </Bullet>
        </ul>
      </Callout>

      <SectionHeading>I — Cấu trúc chung của mạng điện sản xuất quy mô nhỏ</SectionHeading>

      <SubHeading>1. Mạng điện sản xuất quy mô nhỏ</SubHeading>
      <P>
        Mạng điện sản xuất quy mô nhỏ là mạng điện có công suất tiêu thụ điện năng từ vài chục đến
        vài trăm kW, lấy điện từ lưới điện phân phối để cung cấp cho tải. Tải của mạng điện chủ
        yếu là các loại động cơ điện, thiết bị điện và các thiết bị chiếu sáng. Mạng điện sản xuất
        quy mô nhỏ có các đặc điểm sau:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Tải phân bố tập trung.</Bullet>
        <Bullet>
          Dùng một máy biến áp riêng hoặc lấy điện từ đường dây hạ áp có điện áp dây/pha là
          380/220 V.
        </Bullet>
        <Bullet>
          Mạng điện dùng cho các thiết bị sản xuất và mạng điện chiếu sáng hoạt động độc lập.
        </Bullet>
      </ul>

      <SubHeading>2. Cấu trúc chung</SubHeading>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Quan sát sơ đồ một xưởng sản xuất và cho biết thiết bị nào là tải tiêu thụ của mạng điện
          sản xuất quy mô nhỏ.
        </Callout>
      </div>

      <P>
        Mạng điện sản xuất quy mô nhỏ có trạm biến áp, tủ điện phân phối tổng, tủ điện phân phối
        nhánh, tủ điện động lực, tủ điện chiếu sáng và dây cáp điện. Sơ đồ cấu trúc chung gồm:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet>
          Lưới điện phân phối (22 kV hoặc 35 kV) cấp điện cho trạm hạ áp của xưởng sản xuất.
        </Bullet>
        <Bullet>
          Trạm hạ áp hạ điện áp xuống mức hạ áp rồi cấp cho tủ điện phân phối tổng.
        </Bullet>
        <Bullet>
          Tủ điện phân phối tổng cấp điện cho các tủ điện phân phối nhánh của từng phân xưởng.
        </Bullet>
        <Bullet>
          Mỗi tủ điện phân phối nhánh cấp điện tiếp cho tủ điện động lực (cấp cho các máy sản
          xuất) và tủ điện chiếu sáng (cấp cho các thiết bị chiếu sáng) của phân xưởng đó.
        </Bullet>
      </ul>

      <figure className="mt-6 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-6-tu-dien-cong-nghiep.jpg")}
          alt="Tủ điện phân phối trong cơ sở sản xuất"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Một tủ điện phân phối trong cơ sở sản xuất, chứa các cầu chì/thiết bị bảo vệ cấp điện cho
          các khu vực khác nhau của xưởng. Nguồn: Wikimedia Commons (Kristoferb, CC BY-SA 3.0).
        </figcaption>
      </figure>

      <SectionHeading>II — Vai trò của các thiết bị trong mạng điện sản xuất quy mô nhỏ</SectionHeading>

      <SubHeading>1. Trạm biến áp</SubHeading>
      <P>
        Trạm biến áp có vai trò hạ áp từ lưới điện phân phối (thường là đường trung áp 22 kV hoặc
        35 kV) xuống điện áp hạ áp (380/220 V).
      </P>

      <SubHeading>2. Tủ điện phân phối tổng</SubHeading>
      <P>
        Tủ điện phân phối tổng được đặt ở trạm biến áp, lấy điện từ đường hạ áp 380/220 V của máy
        biến áp để phân phối cho các tủ điện phân phối nhánh ở các phân xưởng sản xuất. Tủ điện
        chứa các thiết bị đóng – cắt nguồn điện cấp cho các nhánh và bảo vệ mạng điện khi xảy ra
        quá tải, ngắn mạch, thường sử dụng các aptomat.
      </P>

      <SubHeading>3. Tủ điện phân phối nhánh</SubHeading>
      <P>
        Tủ điện phân phối nhánh được đặt ở phân xưởng sản xuất, lấy điện từ tủ điện phân phối tổng
        để phân phối tiếp cho các tủ điện động lực và tủ điện chiếu sáng trong phân xưởng. Tủ điện
        chứa các thiết bị đóng – cắt nguồn điện cấp cho các tủ điện động lực, tủ điện chiếu sáng và
        bảo vệ mạch điện nhánh khi xảy ra quá tải, ngắn mạch, thường sử dụng các aptomat.
      </P>

      <SubHeading>4. Tủ điện động lực</SubHeading>
      <P>
        Tủ điện động lực được đặt ở phân xưởng sản xuất, lấy nguồn điện từ tủ điện phân phối nhánh
        để cấp cho tải tiêu thụ là các máy sản xuất trong phân xưởng. Tủ điện chứa các thiết bị
        đóng – cắt nguồn điện cấp cho tải và bảo vệ thiết bị khi xảy ra quá tải, ngắn mạch, người
        ta thường sử dụng aptomat hoặc cầu dao điện.
      </P>

      <SubHeading>5. Tủ điện chiếu sáng</SubHeading>
      <P>
        Tủ điện chiếu sáng được đặt ở phân xưởng sản xuất, lấy nguồn điện từ tủ điện phân phối
        nhánh để cấp cho hệ thống chiếu sáng của phân xưởng. Tủ điện chứa các thiết bị đóng – cắt
        nguồn điện cấp cho hệ thống chiếu sáng và bảo vệ khi xảy ra quá tải, ngắn mạch, thường sử
        dụng aptomat hoặc cầu dao điện.
      </P>

      <SubHeading>6. Dây cáp điện</SubHeading>
      <P>
        Dây cáp điện dẫn điện kết nối các thành phần của mạng điện (từ trạm biến áp đến các tủ
        điện và đến tải).
      </P>

      <div className="mt-6">
        <SequencePuzzle
          title="Sắp xếp cấu trúc mạng điện sản xuất quy mô nhỏ"
          instructions="Sắp xếp các thiết bị theo đúng thứ tự từ nguồn đến tải trong một mạng điện sản xuất quy mô nhỏ."
          items={[
            { id: "tram-ha-ap", label: "Trạm hạ áp (trạm biến áp)" },
            { id: "tu-tong", label: "Tủ điện phân phối tổng" },
            { id: "tu-nhanh", label: "Tủ điện phân phối nhánh" },
            { id: "tu-dong-luc", label: "Tủ điện động lực" },
            { id: "tu-chieu-sang", label: "Tủ điện chiếu sáng" },
          ]}
        />
      </div>

      <div className="mt-5">
        <Callout variant="luyen-tap">
          <p>
            1. Quan sát sơ đồ một xưởng sản xuất và sắp xếp các thiết bị theo trật tự thích hợp để
            tạo thành một mạng điện sản xuất quy mô nhỏ có cấu trúc đúng.
          </p>
          <p className="mt-2">
            2. Vẽ sơ đồ mạng điện sản xuất quy mô nhỏ có 3 phân xưởng, trong đó phân xưởng 1 có 2
            tủ điện động lực, 1 tủ điện chiếu sáng; phân xưởng 2 có 3 tủ điện động lực, 2 tủ điện
            chiếu sáng; phân xưởng 3 có 1 tủ điện động lực, 1 tủ điện chiếu sáng.
          </p>
        </Callout>
      </div>

      <SectionHeading>Luyện tập</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>
          Sắp xếp các thiết bị: trạm hạ áp, tủ điện phân phối tổng, tủ điện phân phối nhánh, tủ
          điện động lực, tủ điện chiếu sáng theo đúng thứ tự từ nguồn đến tải trong một mạng điện
          sản xuất quy mô nhỏ.
        </Bullet>
        <Bullet>
          Vẽ sơ đồ mạng điện sản xuất quy mô nhỏ có 3 phân xưởng, trong đó phân xưởng 1 có 2 tủ
          điện động lực, 1 tủ điện chiếu sáng; phân xưởng 2 có 3 tủ điện động lực, 2 tủ điện chiếu
          sáng; phân xưởng 3 có 1 tủ điện động lực, 1 tủ điện chiếu sáng.
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="van-dung">
          Trong thực tế, người ta đóng điện cho xưởng sản xuất lần lượt từ nguồn đến tải, tức là từ
          tủ điện phân phối tổng, tủ điện phân phối nhánh, tủ điện động lực và tủ điện chiếu sáng.
          Quy trình cắt điện thực hiện theo chiều ngược lại. Em hãy cho biết lí do tại sao.
        </Callout>
      </div>
    </article>
  );
}
