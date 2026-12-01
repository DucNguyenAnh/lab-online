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

export function Bai10Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>Thiết kế và lắp đặt được một mạch điện điều khiển đơn giản trong gia đình.</Bullet>
        </ul>
      </Callout>

      <SectionHeading>I — Giới thiệu</SectionHeading>
      <P>
        Ngày nay, các gia đình thường lắp đèn điện ở sân nhà để chiếu sáng khi trời tối. Trong
        bài học này, chúng ta sẽ tìm hiểu, thiết kế và lắp đặt mạch điện điều khiển đèn ở sân nhà,
        sử dụng 2 công tắc đặt ở hai vị trí khác nhau: một công tắc ở trong nhà (phòng khách) và
        một công tắc ở ngoài sân.
      </P>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Quan sát sơ đồ bố trí đèn sân nhà với 2 công tắc: cần sử dụng loại công tắc nào nếu muốn
          điều khiển bóng đèn từ hai vị trí khác nhau?
        </Callout>
      </div>

      <SectionHeading>II — Nhiệm vụ, yêu cầu</SectionHeading>

      <SubHeading>1. Nhiệm vụ</SubHeading>
      <P>Thiết kế, lắp đặt mạch điện điều khiển bật, tắt bóng đèn ngoài sân.</P>

      <SubHeading>2. Yêu cầu</SubHeading>
      <P>
        Bóng đèn ngoài sân được bật, tắt tại 2 vị trí: vị trí thứ nhất ở trong nhà, vị trí thứ hai
        ở ngoài sân.
      </P>

      <SectionHeading>III — Tiến trình thực hiện</SectionHeading>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Quan sát cấu tạo của công tắc ba cực và mô tả hoạt động của nó. Nguồn điện được nối vào
          cực nào của công tắc?
        </Callout>
      </div>

      <SubHeading>1. Thiết kế mạch điện</SubHeading>

      <P>
        <strong>a) Vẽ sơ đồ nguyên lí</strong>
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Tìm hiểu các sơ đồ nguyên lí của mạch điều khiển đèn từ hai vị trí.</Bullet>
        <Bullet>Lựa chọn mạch điện phù hợp.</Bullet>
        <Bullet>Vẽ sơ đồ nguyên lí của mạch điện.</Bullet>
      </ul>
      <div className="mt-4 rounded-2xl border-2 border-[#211d35] bg-[#f9f8fc] p-5 shadow-[3px_3px_0px_#211d35]">
        <p className="text-center text-xs font-bold text-[#5b5568]">
          Sơ đồ nguyên lí mạch điện điều khiển đèn sân nhà: nguồn L–N nối vào hai công tắc ba cực
          K1, K2 mắc liên động với nhau, hai đầu ra của K2 nối tới bóng đèn Đ — bật/tắt được tại
          cả K1 lẫn K2, độc lập với trạng thái của công tắc còn lại.
        </p>
      </div>

      <P>
        <strong>b) Vẽ sơ đồ lắp đặt</strong>
      </P>
      <P>
        Từ sơ đồ nguyên lí và vị trí lắp đặt các thiết bị (K1 đặt trong nhà, K2 và đèn Đ đặt ngoài
        sân), vẽ sơ đồ lắp đặt thể hiện đúng vị trí và cách đi dây giữa hai công tắc và bóng đèn.
      </P>
      <div className="mt-4 rounded-2xl border-2 border-dashed border-[#211d35]/30 bg-[#f8fafc] p-4 text-[15px] leading-relaxed text-[#211d35]">
        <strong>Lưu ý an toàn điện:</strong> để đảm bảo an toàn khi lắp và thử nghiệm mạch điện,
        thay vì nối điểm A và B trực tiếp với dây nóng (L) và dây mát (N) của nguồn điện, học sinh
        nên nối chúng với một phích cắm điện, sau đó dùng phích cắm đó để lấy điện từ ổ cắm.
      </div>

      <SubHeading>2. Lựa chọn vật tư, thiết bị</SubHeading>
      <P>
        Học sinh tính toán, lựa chọn vật tư, thiết bị điện phù hợp cho mạch điện của mình và điền
        vào bảng thống kê theo mẫu dưới đây (Bảng 10.1).
      </P>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse overflow-hidden rounded-xl border-2 border-[#211d35] text-center text-xs">
          <thead>
            <tr className="bg-[#211d35] text-white">
              <th className="border border-white/20 px-3 py-2 font-bold">STT</th>
              <th className="border border-white/20 px-3 py-2 font-bold">Tên linh kiện, thiết bị</th>
              <th className="border border-white/20 px-3 py-2 font-bold">Số lượng</th>
              <th className="border border-white/20 px-3 py-2 font-bold">Thông số kĩ thuật</th>
            </tr>
          </thead>
          <tbody className="text-[#211d35]">
            <tr className="bg-white">
              <td className="border border-[#211d35]/20 px-3 py-2">1</td>
              <td className="border border-[#211d35]/20 px-3 py-2">Công tắc ba cực</td>
              <td className="border border-[#211d35]/20 px-3 py-2">2</td>
              <td className="border border-[#211d35]/20 px-3 py-2">?</td>
            </tr>
            <tr className="bg-[#f6f5fb]">
              <td className="border border-[#211d35]/20 px-3 py-2">2</td>
              <td className="border border-[#211d35]/20 px-3 py-2">Bóng đèn, đui đèn</td>
              <td className="border border-[#211d35]/20 px-3 py-2">1</td>
              <td className="border border-[#211d35]/20 px-3 py-2">?</td>
            </tr>
            <tr className="bg-white">
              <td className="border border-[#211d35]/20 px-3 py-2">3</td>
              <td className="border border-[#211d35]/20 px-3 py-2">Dây dẫn điện</td>
              <td className="border border-[#211d35]/20 px-3 py-2">?</td>
              <td className="border border-[#211d35]/20 px-3 py-2">?</td>
            </tr>
            <tr className="bg-[#f6f5fb]">
              <td className="border border-[#211d35]/20 px-3 py-2">4</td>
              <td className="border border-[#211d35]/20 px-3 py-2">Bảng điện, phích cắm,…</td>
              <td className="border border-[#211d35]/20 px-3 py-2">?</td>
              <td className="border border-[#211d35]/20 px-3 py-2">?</td>
            </tr>
          </tbody>
        </table>
        <p className="mt-2 text-xs text-[#8a8396]">
          Các ô &quot;?&quot; do học sinh tự khảo sát, tính toán và điền vào dựa trên mạch điện
          thực tế của mình.
        </p>
      </div>

      <SubHeading>3. Lắp đặt mô hình</SubHeading>

      <figure className="mt-4 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-10-thi-cong-day-dien.jpg")}
          alt="Thi công lắp đặt dây dẫn điện"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Thi công lắp đặt dây dẫn điện trong tường — một bước thực tế khi lắp đặt mạch điện điều
          khiển. Nguồn: Wikimedia Commons (KVDP, phạm vi công cộng).
        </figcaption>
      </figure>

      <P>
        <strong>a) Hướng dẫn an toàn điện</strong>
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Đi giày, dép và thực hiện lắp đặt mạch điện tại nơi khô ráo.</Bullet>
        <Bullet>Lắp mạch điện hoàn chỉnh trước khi đấu nối mạch điện vào nguồn điện.</Bullet>
        <Bullet>
          Chỉ được bật nguồn điện khi đảm bảo mạch điện không có phần nào hở điện và không có
          người tiếp xúc hoặc có nguy cơ tiếp xúc với các phần hở điện đó.
        </Bullet>
      </ul>

      <P>
        <strong>b) Lắp mạch điện</strong>
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Bước 1">
          Chuẩn bị đầy đủ vật tư, thiết bị điện và các công cụ hỗ trợ cần thiết như kìm bấm dây,
          khoan, băng dính điện, bút thử điện trước khi lắp mạch điện.
        </Bullet>
        <Bullet label="Bước 2">
          Xác định vị trí nguồn lấy điện; đánh dấu vị trí lắp đặt công tắc và đèn.
        </Bullet>
        <Bullet label="Bước 3">Lắp công tắc vào bảng điện.</Bullet>
        <Bullet label="Bước 4">
          Nối dây điện kết nối các thiết bị trong mạch điện theo đúng sơ đồ lắp đặt; lắp đèn vào
          đui đèn và treo đèn vào vị trí đã xác định. Lắp đặt các máng gen luồn dây điện và cho
          dây điện vào trong máng gen, đảm bảo thẩm mĩ, an toàn. Việc kết nối mạch điện với nguồn
          được thực hiện sau cùng, theo đúng hướng dẫn an toàn điện ở mục a.
        </Bullet>
        <Bullet label="Bước 5">
          Kiểm tra mạch điện theo các tiêu chuẩn: lắp đặt đúng theo sơ đồ; các mối nối đảm bảo an
          toàn điện, chắc, đẹp và không hở điện; mạch điện đảm bảo thông mạch, không đoản mạch.
        </Bullet>
        <Bullet label="Bước 6">
          Nối mạch điện vào nguồn điện, tuân thủ đúng hướng dẫn an toàn điện ở mục a.
        </Bullet>
      </ul>

      <div className="mt-6">
        <SequencePuzzle
          title="Sắp xếp đúng quy trình lắp mạch điện"
          instructions="Kéo hoặc bấm chọn từng thẻ để sắp xếp lại đúng thứ tự các bước lắp mạch điện điều khiển đèn sân nhà."
          items={[
            { id: "b1", label: "Chuẩn bị vật tư, thiết bị và công cụ (kìm bấm dây, khoan, băng dính điện, bút thử điện)" },
            { id: "b2", label: "Xác định vị trí nguồn điện; đánh dấu vị trí lắp công tắc và đèn" },
            { id: "b3", label: "Lắp công tắc vào bảng điện" },
            { id: "b4", label: "Nối dây theo sơ đồ lắp đặt, lắp đèn vào đui đèn và treo đèn vào vị trí" },
            { id: "b5", label: "Kiểm tra mạch điện: đúng sơ đồ, mối nối an toàn, không hở hoặc đoản mạch" },
            { id: "b6", label: "Nối mạch điện vào nguồn điện theo đúng hướng dẫn an toàn" },
          ]}
        />
      </div>

      <SubHeading>4. Thử nghiệm</SubHeading>
      <P>
        Bật nguồn điện cấp cho mạch và lần lượt thực hiện bật, tắt công tắc K1, K2. Quan sát và
        đánh giá sự phù hợp của kết quả so với lí thuyết: đèn phải bật/tắt được từ cả hai công tắc,
        độc lập với trạng thái của công tắc còn lại.
      </P>

      <SubHeading>5. Báo cáo kết quả, đánh giá</SubHeading>
      <P>
        Học sinh báo cáo kết quả. Giáo viên đánh giá sản phẩm theo các tiêu chí sau:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Sản phẩm hoạt động tốt, đảm bảo tính thẩm mĩ, an toàn.</Bullet>
        <Bullet>Giải thích được nguyên lí và cách lắp đặt mạch điện.</Bullet>
        <Bullet>Ý thức học tập, tuân thủ quy trình, đảm bảo an toàn.</Bullet>
      </ul>

      <SectionHeading>Luyện tập</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>
          Vì sao mạch điện điều khiển đèn từ hai vị trí phải dùng công tắc ba cực thay vì công tắc
          hai cực thông thường?
        </Bullet>
        <Bullet>Trình bày các bước lắp đặt mạch điện điều khiển đèn sân nhà từ hai vị trí.</Bullet>
        <Bullet>
          Vì sao khi lắp và thử nghiệm mạch điện, nên nối điểm A, B với một phích cắm điện thay vì
          nối trực tiếp vào dây nóng (L) và dây mát (N) của nguồn?
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="van-dung">
          <p>
            Thiết kế và lắp đặt (trên mô hình hoặc sơ đồ) một mạch điện điều khiển đèn từ hai vị
            trí cho một không gian trong nhà em, ví dụ: đèn cầu thang, đèn hành lang hoặc đèn
            phòng ngủ có 2 lối ra vào. Vẽ sơ đồ nguyên lí, sơ đồ lắp đặt và lập bảng thống kê vật
            tư, thiết bị cần thiết.
          </p>
        </Callout>
      </div>
    </article>
  );
}
