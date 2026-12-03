import { Callout } from "@/components/sites/lab-online/callout";
import { MiniQuiz } from "@/components/sites/lab-online/games/mini-quiz";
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

export function Bai13Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>Trình bày được khái niệm về kĩ thuật điện tử.</Bullet>
          <Bullet>
            Tóm tắt được vị trí, vai trò và triển vọng phát triển của kĩ thuật điện tử trong sản
            xuất và đời sống.
          </Bullet>
        </ul>
      </Callout>

      <div className="mt-5">
        <Callout variant="kham-pha">
          So sánh việc sử dụng bàn tính và máy tính cầm tay trong Hình 13.1.
        </Callout>
      </div>

      <figure className="mt-5 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-13-mach-dien-tu-pcb.jpg")}
          alt="Mạch điện tử (PCB) với các linh kiện hàn trên bảng mạch"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Mạch điện tử (PCB) với các linh kiện hàn trên bảng mạch. Nguồn: Wikimedia Commons
          (JayHand, CC BY-SA 3.0).
        </figcaption>
      </figure>

      <SectionHeading>I — Khái niệm về kĩ thuật điện tử</SectionHeading>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Quan sát Hình 13.2 (hệ thống tưới cây hẹn giờ) và cho biết bộ phận nào điều khiển giờ
          tưới cây?
        </Callout>
      </div>

      <P>
        Kĩ thuật điện tử là một lĩnh vực kĩ thuật liên quan đến nghiên cứu và ứng dụng linh kiện
        điện tử, mạch tích hợp,... để thiết kế, chế tạo các thiết bị điện tử phục vụ sản xuất và
        đời sống.
      </P>
      <P>
        Kĩ thuật điện tử bao gồm <strong>điện tử tương tự</strong> và <strong>điện tử số</strong>{" "}
        được ứng dụng trong các lĩnh vực như kĩ thuật máy tính, kĩ thuật điều khiển và tự động hoá,
        kĩ thuật đo lường, robot, kĩ thuật viễn thông, kĩ thuật vô tuyến,... Thiết bị điện tử có
        mặt trong mọi lĩnh vực của đời sống và sản xuất.
      </P>

      <div className="mt-5 rounded-2xl border-2 border-[#211d35] bg-[#eef2ff] p-5">
        <p className="text-sm font-extrabold text-[#211d35]">Thông tin bổ sung</p>
        <p className="mt-2 text-sm leading-relaxed text-[#211d35]">
          Năm 1904, John Ambrose Fleming đã phát minh ra van nhiệt điện, là bộ chỉnh lưu biến dòng
          điện xoay chiều thành dòng điện một chiều, được sử dụng trong nguồn cung cấp năng lượng
          và mở đường cho sự phát triển của thời đại điện tử.
        </p>
      </div>

      <SectionHeading>
        II — Vị trí, vai trò của kĩ thuật điện tử trong sản xuất và đời sống
      </SectionHeading>
      <P>
        Kĩ thuật điện tử là một trong các ngành kĩ thuật mũi nhọn và hiện đại, là đòn bẩy thúc đẩy
        sự phát triển của các ngành kĩ thuật khác, có vai trò quan trọng trong sản xuất và đời
        sống.
      </P>

      <SubHeading>1. Đối với sản xuất</SubHeading>
      <div className="mt-5">
        <Callout variant="kham-pha">
          Quan sát Hình 13.4 (dây chuyền đóng gói sản phẩm tự động) và cho biết kĩ thuật điện tử có
          vai trò gì trong dây chuyền đóng gói sản phẩm?
        </Callout>
      </div>
      <ul className="mt-4 space-y-2.5">
        <Bullet>
          Kĩ thuật điện tử tạo ra các hệ thống điều khiển, tự động hoá sản xuất: kĩ thuật điện tử
          góp phần tạo ra các máy công cụ tự động có khả năng gia công nhiều kiểu mẫu sản phẩm với
          độ phức tạp và chính xác cao; đóng vai trò trung tâm trong các dây chuyền sản xuất tự
          động, góp phần nâng cao năng suất lao động, giảm giá thành và tăng chất lượng sản phẩm.
        </Bullet>
        <Bullet>
          Kĩ thuật điện tử tạo ra các hệ thống giám sát, điều hành sản xuất từ xa: thu thập dữ
          liệu, hình ảnh của quá trình sản xuất thông qua hệ thống camera và cảm biến để phân
          tích, điều phối linh hoạt quá trình sản xuất và kịp thời kiểm soát những sự cố xảy ra.
        </Bullet>
      </ul>

      <SubHeading>2. Đối với đời sống</SubHeading>
      <div className="mt-5">
        <Callout variant="kham-pha">
          Quan sát Hình 13.5 (hệ thống đa phương tiện) và cho biết hệ thống đa phương tiện có vai
          trò gì trong cuộc sống?
        </Callout>
      </div>
      <ul className="mt-4 space-y-2.5">
        <Bullet>
          Nâng cao chất lượng cuộc sống trong gia đình: kĩ thuật điện tử giúp các thiết bị điện gia
          dụng hoạt động hiệu quả và trở nên thông minh hơn. Các thiết bị điện tử trong gia đình
          như hệ thống đa phương tiện, các thiết bị truyền thông giúp cuộc sống tiện nghi và văn
          minh hơn.
        </Bullet>
        <Bullet>
          Nâng cao chất lượng sinh hoạt cộng đồng: kĩ thuật điện tử là lĩnh vực chủ đạo trong xây
          dựng và phát triển thành phố thông minh; kết nối cộng đồng; hiện đại hoá các thiết bị y
          tế và hỗ trợ chăm sóc sức khoẻ cộng đồng; phát triển những mô hình chăm sóc, khám chữa
          bệnh từ xa. Các thiết bị điện tử góp phần mở rộng, phát triển các loại hình vui chơi và
          giải trí phục vụ cộng đồng.
        </Bullet>
      </ul>

      <SectionHeading>
        III — Triển vọng phát triển của kĩ thuật điện tử trong sản xuất và đời sống
      </SectionHeading>

      <SubHeading>1. Triển vọng trong sản xuất</SubHeading>
      <ul className="mt-4 space-y-2.5">
        <Bullet>
          Robot và máy thông minh phục vụ cho sản xuất: robot và máy thông minh là thành phần
          chính trong các hệ thống sản xuất tự động. Xu hướng phát triển nhiều tính năng để robot
          và máy thông minh có thể cộng tác và bảo vệ con người trong các hoạt động sản xuất.
        </Bullet>
        <Bullet>
          Sản xuất thông minh: ứng dụng công nghệ số để tối ưu hoá toàn bộ quy trình sản xuất và
          phát triển chuỗi cung ứng linh hoạt theo yêu cầu của khách hàng.
        </Bullet>
      </ul>

      <SubHeading>2. Triển vọng trong đời sống</SubHeading>
      <ul className="mt-4 space-y-2.5">
        <Bullet>
          Robot và máy thông minh phục vụ trong đời sống: robot và máy thông minh ngày càng thay
          thế hiệu quả con người trong nhiều hoạt động của đời sống, đặc biệt là hoạt động tư duy,
          ví dụ như có thể phân tích dữ liệu và đưa ra quyết định thay con người.
        </Bullet>
        <Bullet>
          Triển khai và ứng dụng rộng rãi công nghệ số trong đời sống: trong tương lai công nghệ
          số sẽ được ứng dụng trong mọi lĩnh vực thiết yếu của đời sống như y tế, giáo dục, giải
          trí, giao thông,... Đây là nền tảng tạo nên thành phố thông minh.
        </Bullet>
      </ul>

      <div className="mt-6">
        <MiniQuiz
          title="Kiểm tra nhanh: Khái quát kĩ thuật điện tử"
          questions={[
            {
              id: "q1",
              question: "Kĩ thuật điện tử là lĩnh vực kĩ thuật liên quan đến điều gì?",
              options: [
                {
                  id: "a",
                  text: "Nghiên cứu, ứng dụng linh kiện điện tử, mạch tích hợp để thiết kế, chế tạo các thiết bị điện tử phục vụ sản xuất và đời sống",
                },
                { id: "b", text: "Nghiên cứu các nguồn năng lượng tái tạo như điện gió, điện mặt trời" },
                { id: "c", text: "Thiết kế, xây dựng các công trình kiến trúc dân dụng" },
                { id: "d", text: "Nghiên cứu, chế tạo động cơ đốt trong cho phương tiện giao thông" },
              ],
              correctId: "a",
              explanation:
                "Theo định nghĩa trong bài học, kĩ thuật điện tử là lĩnh vực liên quan đến nghiên cứu và ứng dụng linh kiện điện tử, mạch tích hợp,... để thiết kế, chế tạo thiết bị điện tử phục vụ sản xuất và đời sống.",
            },
            {
              id: "q2",
              question: "Kĩ thuật điện tử bao gồm hai lĩnh vực con nào?",
              options: [
                { id: "a", text: "Điện tử tương tự và điện tử số" },
                { id: "b", text: "Điện một chiều và điện xoay chiều" },
                { id: "c", text: "Điện dân dụng và điện công nghiệp" },
                { id: "d", text: "Điện cao áp và điện hạ áp" },
              ],
              correctId: "a",
              explanation:
                "Bài học nêu rõ kĩ thuật điện tử bao gồm điện tử tương tự và điện tử số, được ứng dụng trong nhiều lĩnh vực như kĩ thuật máy tính, điều khiển và tự động hoá, đo lường, robot, viễn thông,...",
            },
            {
              id: "q3",
              question: "Trong sản xuất, kĩ thuật điện tử đóng vai trò gì sau đây?",
              options: [
                {
                  id: "a",
                  text: "Tạo ra các hệ thống điều khiển, tự động hoá sản xuất và hệ thống giám sát, điều hành sản xuất từ xa",
                },
                { id: "b", text: "Thay thế hoàn toàn vai trò của người quản lí doanh nghiệp" },
                { id: "c", text: "Chỉ được dùng để trang trí nhà xưởng" },
                { id: "d", text: "Không có vai trò gì đáng kể trong dây chuyền sản xuất hiện đại" },
              ],
              correctId: "a",
              explanation:
                "Kĩ thuật điện tử tạo ra các hệ thống điều khiển, tự động hoá sản xuất (máy công cụ tự động, dây chuyền sản xuất tự động) và các hệ thống giám sát, điều hành sản xuất từ xa qua camera và cảm biến.",
            },
          ]}
        />
      </div>

      <SectionHeading>Luyện tập</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>
          Hãy lựa chọn một thiết bị ở cột bên trái tương ứng với một vai trò trong sản xuất ở cột
          bên phải trong Hình 13.6: tay máy công nghiệp, phòng điều khiển trung tâm, máy tiện CNC
          tương ứng với các vai trò điều khiển tự động quá trình gia công sản phẩm; giám sát, điều
          hành sản xuất từ xa; gắp – thả sản phẩm tự động trong dây chuyền sản xuất.
        </Bullet>
        <Bullet>
          Quan sát và cho biết: các sản phẩm trong Hình 13.7 (tivi kết nối internet, máy chụp cộng
          hưởng từ, camera giám sát, robot hút bụi) được sử dụng ở đâu và có vai trò gì trong đời
          sống?
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="van-dung">
          Sử dụng các nguồn tài liệu để kể tên một số sản phẩm của ngành kĩ thuật điện tử có vai
          trò nâng cao chất lượng cuộc sống trong gia đình và cộng đồng.
        </Callout>
      </div>
    </article>
  );
}
