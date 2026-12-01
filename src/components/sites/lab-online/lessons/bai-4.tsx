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

export function Bai4Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>
            Vẽ và mô tả được cấu trúc chung và vai trò của từng thành phần trong hệ thống điện
            quốc gia.
          </Bullet>
        </ul>
      </Callout>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Quan sát sơ đồ tổng quan của hệ thống điện (phát điện, truyền tải điện, phân phối điện,
          tiêu thụ điện công nghiệp và thương mại, tiêu thụ điện hộ gia đình) và cho biết vai trò
          của từng thành phần, thiết bị trong hệ thống điện.
        </Callout>
      </div>

      <SectionHeading>I — Cấu trúc chung của hệ thống điện quốc gia</SectionHeading>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Hãy tìm sự tương đồng giữa sơ đồ 3 thành phần chính của hệ thống điện quốc gia — nguồn
          điện, lưới điện, tải tiêu thụ — với hình tổng quan ở đầu bài.
        </Callout>
      </div>

      <P>
        Hệ thống điện quốc gia có cấu trúc chung bao gồm <strong>nguồn điện</strong>,{" "}
        <strong>lưới điện</strong> và <strong>tải tiêu thụ</strong> được liên kết với nhau thành
        một hệ thống thống nhất trong phạm vi cả nước để thực hiện quá trình sản xuất, truyền
        tải, phân phối và tiêu thụ điện năng.
      </P>

      <div className="mt-6 rounded-2xl border-2 border-[#211d35] bg-[#f9f8fc] p-5 shadow-[3px_3px_0px_#211d35]">
        <p className="mb-3 text-center text-xs font-bold text-[#5b5568]">
          Sơ đồ cấu trúc hệ thống điện quốc gia
        </p>
        <ul className="space-y-2.5">
          <Bullet label="Nguồn điện">Nhà máy điện 1, Nhà máy điện 2, … Nhà máy điện n</Bullet>
          <Bullet label="Lưới điện">
            Lưới điện truyền tải → Lưới điện phân phối 1, Lưới điện phân phối 2, … Lưới điện phân
            phối n
          </Bullet>
          <Bullet label="Tải tiêu thụ">
            Mỗi lưới điện phân phối cấp điện cho nhiều tải tiêu thụ 1 … tải tiêu thụ n (nhà máy,
            xí nghiệp, hộ gia đình,…)
          </Bullet>
        </ul>
      </div>

      <div className="mt-6">
        <SequencePuzzle
          title="Sắp xếp đúng thứ tự hệ thống điện quốc gia"
          instructions="Kéo (hoặc bấm chọn) các thẻ vào đúng thứ tự, từ nguồn điện đến tải tiêu thụ."
          items={[
            { id: "nguon", label: "Nguồn điện (nhà máy điện)" },
            { id: "truyen-tai", label: "Lưới điện truyền tải" },
            { id: "phan-phoi", label: "Lưới điện phân phối" },
            { id: "tai", label: "Tải tiêu thụ" },
          ]}
        />
      </div>

      <SectionHeading>II — Vai trò của các thành phần trong hệ thống điện quốc gia</SectionHeading>

      <SubHeading>1. Nguồn điện</SubHeading>
      <P>
        Nguồn điện có vai trò tạo ra điện năng và cung cấp cho hệ thống điện quốc gia. Nguồn điện
        là các nhà máy điện có công suất phát điện khác nhau, phương pháp sản xuất điện khác nhau
        như thuỷ điện, nhiệt điện, điện mặt trời, điện gió,… đấu nối vào lưới điện thông qua trạm
        biến áp.
      </P>

      <SubHeading>2. Lưới điện</SubHeading>
      <P>
        Lưới điện có vai trò kết nối, truyền tải và phân phối điện năng từ nguồn (các nhà máy
        điện) đến nơi tiêu thụ (nhà máy, xí nghiệp, hộ gia đình,…) trong phạm vi toàn quốc. Lưới
        điện được chia thành hai loại:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Lưới điện truyền tải">
          có điện áp trên 110 kV, có nhiệm vụ truyền tải điện năng từ trạm điện nguồn đến trạm
          điện phân phối chính.
        </Bullet>
        <Bullet label="Lưới điện phân phối">
          có điện áp từ 110 kV trở xuống, có nhiệm vụ truyền tải điện năng từ trạm điện phân phối
          chính đến tải tiêu thụ.
        </Bullet>
      </ul>

      <figure className="mt-6 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-4-duong-day-truyen-tai.jpg")}
          alt="Đường dây truyền tải điện cao áp"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Đường dây truyền tải điện cao áp — thành phần đưa điện năng đi xa từ nhà máy điện đến các
          khu vực tiêu thụ. Nguồn: Wikimedia Commons (Varistor60, CC BY-SA 4.0).
        </figcaption>
      </figure>

      <p className="mt-6 text-xs font-bold text-[#5b5568]">a) Cấp điện áp của lưới điện</p>
      <P>Lưới điện có nhiều cấp điện áp khác nhau:</P>
      <div className="mt-3 overflow-hidden rounded-xl border-2 border-[#211d35]">
        <table className="w-full text-center text-sm">
          <thead>
            <tr className="bg-[#211d35] text-xs font-bold text-white uppercase">
              <th className="px-3 py-2">Cấp điện áp</th>
              <th className="px-3 py-2">Phạm vi</th>
            </tr>
          </thead>
          <tbody className="text-[#211d35]">
            <tr className="border-t border-[#211d35]/10 odd:bg-white even:bg-[#f9f8fc]">
              <td className="px-3 py-2 font-bold">Hạ áp</td>
              <td className="px-3 py-2">Đến 1 kV</td>
            </tr>
            <tr className="border-t border-[#211d35]/10 odd:bg-white even:bg-[#f9f8fc]">
              <td className="px-3 py-2 font-bold">Trung áp</td>
              <td className="px-3 py-2">Trên 1 kV đến 35 kV</td>
            </tr>
            <tr className="border-t border-[#211d35]/10 odd:bg-white even:bg-[#f9f8fc]">
              <td className="px-3 py-2 font-bold">Cao áp</td>
              <td className="px-3 py-2">Trên 35 kV đến 220 kV</td>
            </tr>
            <tr className="border-t border-[#211d35]/10 odd:bg-white even:bg-[#f9f8fc]">
              <td className="px-3 py-2 font-bold">Siêu cao áp</td>
              <td className="px-3 py-2">Trên 220 kV</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="mt-6 text-xs font-bold text-[#5b5568]">b) Thành phần của lưới điện</p>
      <P>
        Lưới điện gồm các thành phần: các đường dây truyền tải và phân phối, các trạm điện (gồm
        các trạm biến áp, trạm đóng – cắt), hệ thống giám sát và điều khiển.
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Đường dây truyền tải và phân phối">
          thực hiện chức năng kết nối nguồn điện, các trạm biến áp và tải tiêu thụ; đường dây có
          thể là cáp điện trên không hoặc cáp ngầm. Đường dây truyền tải là các đường dây điện cao
          áp, dùng để truyền tải điện năng từ các nhà máy điện đến các trạm biến áp phân phối
          chính; đường dây phân phối là các đường dây điện trung áp và hạ áp, dùng để phân phối
          điện từ trạm biến áp phân phối đến nơi tiêu thụ là các nhà máy, trung tâm thương mại,
          toà nhà, khu dân cư,…
        </Bullet>
        <Bullet label="Trạm biến áp">
          thực hiện chức năng chuyển đổi cấp điện áp từ điện áp thấp lên điện áp cao hoặc ngược
          lại thông qua các máy biến áp và thiết bị đóng – cắt điện để điều tiết phân phối và đảm
          bảo an toàn hệ thống truyền tải điện.
        </Bullet>
        <Bullet label="Hệ thống giám sát và điều khiển">
          là tập hợp các thiết bị và phần mềm để giám sát và điều khiển lưới điện, được kết nối
          tới các trạm biến áp thông qua mạng truyền thông.
        </Bullet>
      </ul>

      <div className="mt-6 rounded-2xl border-2 border-[#211d35] bg-white p-5 shadow-[3px_3px_0px_#211d35]">
        <p className="text-xs font-bold text-[#5b5568]">Thông tin bổ sung</p>
        <P>
          Đường dây truyền tải điện 500 kV Bắc – Nam được khởi công ngày 5/4/1992 và hoàn thành
          vào ngày 27/5/1994, có chiều dài 1 487 km, gồm 3 437 cột điện tháp sắt, đi qua 14 tỉnh,
          thành phố từ Hoà Bình đến TP. Hồ Chí Minh, trong đó có 521 km băng qua núi cao và rừng
          rậm. Nó có vai trò kết nối lưới điện các khu vực với lưới điện quốc gia, giải quyết bài
          toán thiếu điện của miền Nam khi đó.
        </P>
      </div>

      <SubHeading>3. Tải tiêu thụ</SubHeading>
      <P>
        Tải tiêu thụ là các thiết bị tiêu thụ điện, biến điện năng thành các dạng năng lượng khác.
        Tải tiêu thụ được chia thành tải sinh hoạt và tải sản xuất.
      </P>

      <div className="mt-5 rounded-2xl border-2 border-[#211d35] bg-white p-5 shadow-[3px_3px_0px_#211d35]">
        <p className="text-xs font-bold text-[#5b5568]">
          Ví dụ — Sơ đồ truyền tải và phân phối điện năng từ nhà máy điện tới tải tiêu thụ
        </p>
        <ul className="mt-3 space-y-2.5">
          <Bullet label="Nguồn điện">gồm nhà máy điện P1 và P2.</Bullet>
          <Bullet label="Lưới điện">
            gồm lưới truyền tải có cấp điện áp 220 kV và lưới điện phân phối có 3 cấp điện áp 110
            kV, 22 kV và 0,4 kV; các đường dây truyền tải và phân phối có 4 cấp điện áp: 220 kV,
            110 kV, 22 kV và 0,4 kV; các trạm biến áp tăng áp 22/220 kV, 22/110 kV; các trạm biến
            áp hạ áp 220/110 kV, 110/22 kV, 22/0,4 kV.
          </Bullet>
          <Bullet label="Tải tiêu thụ">được nối với mạng điện hạ áp 0,4 kV.</Bullet>
        </ul>
      </div>

      <SectionHeading>Luyện tập</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>
          Mạng điện trong các nhà máy, xí nghiệp, khu dân cư thuộc lưới điện phân phối hay lưới
          điện truyền tải? Tại sao?
        </Bullet>
        <Bullet>
          Quan sát một sơ đồ lưới điện cho trước và cho biết đây là lưới điện truyền tải hay phân
          phối, gồm các cấp điện áp nào, cùng các thành phần chính và thông số kĩ thuật chủ yếu
          của sơ đồ.
        </Bullet>
        <Bullet>Hãy vẽ sơ đồ một hệ thống điện gồm cả lưới điện truyền tải và lưới điện phân phối.</Bullet>
        <Bullet label="Kết nối năng lực">
          Sử dụng internet hoặc sách, báo,… em hãy tìm hiểu vai trò của Trung tâm Điều độ hệ thống
          điện quốc gia trong chỉ huy, điều khiển, vận hành hệ thống điện.
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="van-dung">Tìm hiểu và giới thiệu về một nhà máy điện mà em biết.</Callout>
      </div>
    </article>
  );
}
