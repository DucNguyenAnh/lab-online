import { Callout } from "@/components/sites/lab-online/callout";
import { EnergyCalculator } from "@/components/sites/lab-online/games/energy-calculator";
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

export function Bai12Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>
            Trình bày được khái niệm, biện pháp và thực hiện một số biện pháp tiết kiệm điện
            năng.
          </Bullet>
        </ul>
      </Callout>

      <SectionHeading>I — Khái niệm về tiết kiệm điện năng</SectionHeading>
      <P>
        Tiết kiệm điện năng là giảm tổn thất điện trong truyền tải, phân phối và giảm mức tiêu thụ
        năng lượng điện của các thiết bị và đồ dùng điện mà vẫn đảm bảo đáp ứng các yêu cầu trong
        sản xuất và đời sống. Tiết kiệm điện năng cần thực hiện ngay từ giai đoạn thiết kế cho đến
        sử dụng, vận hành hệ thống và thiết bị.
      </P>

      <SectionHeading>II — Một số biện pháp tiết kiệm điện năng</SectionHeading>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Để tiết kiệm điện năng, em sẽ lựa chọn loại bóng đèn nào ở Bảng 12.1? Vì sao?
        </Callout>
      </div>

      <p className="mt-6 text-xs font-bold text-[#5b5568]">
        Bảng 12.1. So sánh công suất tiêu thụ điện của các loại đèn có cùng độ sáng (1 600 lumens)
      </p>
      <div className="mt-3 overflow-x-auto rounded-xl border-2 border-[#211d35]">
        <table className="w-full border-collapse text-center text-xs font-bold">
          <thead>
            <tr className="bg-[#211d35] text-white">
              <th className="border border-white/20 px-3 py-2">Loại bóng đèn</th>
              <th className="border border-white/20 px-3 py-2">Công suất</th>
            </tr>
          </thead>
          <tbody className="text-[#211d35]">
            <tr className="bg-white">
              <td className="border border-[#211d35]/15 px-3 py-2">Bóng đèn sợi đốt</td>
              <td className="border border-[#211d35]/15 px-3 py-2">100 W</td>
            </tr>
            <tr className="bg-[#f9f8fc]">
              <td className="border border-[#211d35]/15 px-3 py-2">Bóng đèn compact</td>
              <td className="border border-[#211d35]/15 px-3 py-2">23 W</td>
            </tr>
            <tr className="bg-white">
              <td className="border border-[#211d35]/15 px-3 py-2">Bóng đèn LED</td>
              <td className="border border-[#211d35]/15 px-3 py-2">16 W</td>
            </tr>
          </tbody>
        </table>
      </div>

      <figure className="mt-6 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-12-den-led.jpg")}
          alt="Đèn LED bên cạnh đèn sợi đốt tương đương"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Đèn LED (trái) bên cạnh bóng đèn sợi đốt tương đương (phải) — đèn LED tiêu thụ điện năng
          ít hơn nhiều để tạo ra cùng một độ sáng. Nguồn: Wikimedia Commons (Dalekmeat, phạm vi
          công cộng).
        </figcaption>
      </figure>

      <div className="mt-6">
        <EnergyCalculator />
      </div>

      <SubHeading>1. Trong thiết kế</SubHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>
          Thiết kế và lựa chọn công nghệ phát điện có hiệu suất cao. Hệ thống điện trong nhà máy
          phát điện phải được thiết kế, lắp đặt hợp lí và bố trí sử dụng trong quá trình vận hành
          phù hợp với yêu cầu tiết kiệm điện.
        </Bullet>
        <Bullet>
          Thiết kế hệ thống truyền tải và phân phối điện năng đảm bảo thông số kĩ thuật, tránh bị
          quá tải trạm biến áp và quá tải đường dây. Thiết kế sơ đồ mạng điện tối ưu với phân bổ
          phụ tải đồng đều theo các pha.
        </Bullet>
        <Bullet>
          Thiết kế hệ thống bù công suất phản kháng, nâng cao hệ số công suất, góp phần giảm lượng
          công suất phản kháng truyền tải trên đường dây, giảm tổn thất công suất, tổn thất điện
          áp và tăng khả năng truyền tải của đường dây.
        </Bullet>
      </ul>

      <SubHeading>2. Trong lựa chọn, lắp đặt thiết bị và đồ dùng điện</SubHeading>
      <P>
        <strong>a) Lựa chọn thiết bị và đồ dùng điện</strong>
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet>
          Lựa chọn các thiết bị và đồ dùng điện có công suất phù hợp với nhu cầu sử dụng, ví dụ:
          chọn máy điều hoà nhiệt độ có công suất phù hợp với thể tích làm mát; chọn bình nước
          nóng có công suất và dung tích phù hợp theo nhu cầu sử dụng,...
        </Bullet>
        <Bullet>
          Khi lựa chọn thiết bị hay đồ dùng điện, cần chú ý thông tin tiết kiệm điện ghi trên nhãn
          năng lượng. Nhãn năng lượng được đánh giá (thông qua số sao ghi trên nhãn) càng cao thì
          khả năng tiết kiệm điện của thiết bị càng tốt. Các thiết bị công nghệ mới, thế hệ mới có
          khả năng tiết kiệm điện nhiều hơn, ví dụ: với cùng độ sáng, bóng đèn sợi đốt thường tiêu
          tốn nhiều điện năng hơn so với bóng đèn sử dụng công nghệ mới là LED bán dẫn.
        </Bullet>
        <Bullet>Lựa chọn thiết bị và đồ dùng điện có chức năng hẹn giờ.</Bullet>
        <Bullet>
          Lựa chọn thiết bị điện thông minh có tích hợp các cảm biến với cơ chế bật tắt tự động,
          làm tăng tính tiện nghi và tiết kiệm điện năng. Ví dụ: tự động tắt các thiết bị và đồ
          dùng điện khi không có người sử dụng, tự động điều chỉnh cường độ sáng của bóng đèn,...
        </Bullet>
        <Bullet>
          Lựa chọn thiết bị sử dụng năng lượng tái tạo như các thiết bị sử dụng năng lượng mặt
          trời có công suất nhỏ và vừa để cung cấp điện cho các thiết bị và đồ dùng điện (ví dụ: hệ
          thống điện mặt trời áp mái, đèn chiếu sáng và camera giám sát dùng năng lượng mặt trời).
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="luyen-tap">
          <ul className="space-y-1.5">
            <Bullet>Để tiết kiệm điện năng, em sẽ lựa chọn loại tủ lạnh dán nhãn năng lượng mấy sao? Vì sao?</Bullet>
            <Bullet>Gia đình em đã lựa chọn loại đèn chiếu sáng nào để giúp tiết kiệm điện năng?</Bullet>
          </ul>
        </Callout>
      </div>

      <P>
        <strong>b) Lắp đặt thiết bị và đồ dùng điện</strong>
      </P>
      <P>
        Các thiết bị và đồ dùng điện lắp đặt đúng kĩ thuật và lựa chọn vị trí phù hợp không những
        đảm bảo hoạt động hiệu quả theo đúng các thông số kĩ thuật của nhà sản xuất mà còn giúp
        tiết kiệm điện trong quá trình hoạt động. Ví dụ: khi lắp đặt điều hoà nhiệt độ, cần chú ý
        lựa chọn vị trí lắp đặt dàn nóng ở nơi thông thoáng, tránh các vị trí làm giảm hiệu suất
        của máy như chỗ chật hẹp hay hướng nắng trực tiếp; lắp dàn lạnh ở vị trí và độ cao phù hợp,
        không bị ảnh hưởng của nhiệt độ bên ngoài hoặc các thiết bị phát nhiệt trong phòng.
      </P>

      <SubHeading>3. Trong sử dụng điện</SubHeading>
      <P>
        Sử dụng các thiết bị và đồ dùng điện theo đúng hướng dẫn của nhà sản xuất. Khi sử dụng cần
        vệ sinh, bảo dưỡng thường xuyên để đảm bảo các thiết bị hoạt động tốt và tiết kiệm điện.
      </P>
      <P>
        Các thiết bị và đồ dùng điện tiêu thụ lượng điện năng khác nhau, cần tạo thói quen sử dụng
        hiệu quả góp phần tiết kiệm điện năng, đặc biệt là các thiết bị và đồ dùng điện sử dụng
        thường xuyên hay có công suất lớn, ví dụ như:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Hệ thống đèn hay thiết bị chiếu sáng">
          tạo thói quen tắt đèn hay các thiết bị chiếu sáng khi không có người sử dụng hoặc khi ra
          khỏi phòng.
        </Bullet>
        <Bullet label="Tủ lạnh">
          tạo thói quen trữ lượng thực phẩm vừa đủ, sắp xếp đồ trong các khoang ngăn nắp và thông
          thoáng, không để đồ ăn nóng vào tủ, hạn chế mở cửa tủ, không mở cửa tủ quá lâu, đảm bảo
          cửa tủ lạnh luôn kín để giữ nhiệt,...
        </Bullet>
      </ul>
      <P>
        Bố trí sử dụng các thiết bị và đồ dùng điện trong ngày một cách hợp lí, hạn chế sử dụng các
        thiết bị có công suất lớn trong giờ cao điểm như điều hoà nhiệt độ, bình đun nước,... nhằm
        tránh sự cố quá tải cho hệ thống lưới điện và giảm chi phí cho người sử dụng.
      </P>

      <div className="mt-5">
        <Callout variant="luyen-tap">
          <ul className="space-y-1.5">
            <Bullet>Vì sao việc vệ sinh, bảo dưỡng thiết bị điện thường xuyên cũng góp phần tiết kiệm điện hiệu quả?</Bullet>
            <Bullet>Chúng ta nên sử dụng thiết bị chiếu sáng như thế nào để tiết kiệm điện năng?</Bullet>
          </ul>
        </Callout>
      </div>

      <SubHeading>4. Một số biện pháp trong xây dựng</SubHeading>
      <P>
        Hiện nay, có xu hướng thiết kế nhà ở tiết kiệm điện năng bằng cách:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Tạo hệ thống thông gió và ánh sáng tự nhiên">
          sử dụng các ô thoáng ở vị trí phù hợp để thông gió, tận dụng tối đa ánh sáng tự nhiên
          qua hệ thống mái kính, cửa sổ,...
        </Bullet>
        <Bullet label="Sử dụng vật liệu hợp lí trong xây dựng">
          vật liệu có đặc điểm cách nhiệt tốt, hạn chế truyền nhiệt từ trong phòng ra ngoài và
          ngược lại.
        </Bullet>
        <Bullet label="Trồng cây xanh">
          trồng cây xanh xung quanh hay trên mái công trình vừa tăng tính thẩm mĩ, vừa bảo vệ môi
          trường, giảm nhiệt. Bóng mát của cây giúp giảm hấp thụ nhiệt từ bên ngoài, qua đó nâng
          cao hiệu quả tiết kiệm điện.
        </Bullet>
      </ul>

      <SectionHeading>Luyện tập</SectionHeading>
      <P>Thực hành:</P>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Thực hiện một số biện pháp tiết kiệm điện năng trong lớp học.</Bullet>
        <Bullet>Vệ sinh, bảo dưỡng một số thiết bị điện trong lớp học.</Bullet>
        <Bullet>
          Đề xuất phương án lựa chọn, lắp đặt và sử dụng các thiết bị trong hệ thống chiếu sáng ở
          trường em nhằm đảm bảo tiết kiệm điện năng.
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="van-dung">
          Đề xuất một số biện pháp tiết kiệm điện năng cho các thiết bị và đồ dùng điện trong gia
          đình em.
        </Callout>
      </div>
    </article>
  );
}
