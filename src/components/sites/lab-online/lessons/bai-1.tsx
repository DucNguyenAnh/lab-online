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

export function Bai1Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>Trình bày được khái niệm kĩ thuật điện.</Bullet>
          <Bullet>
            Tóm tắt được vị trí, vai trò và triển vọng phát triển của kĩ thuật điện trong sản
            xuất và đời sống.
          </Bullet>
        </ul>
      </Callout>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Em hãy tưởng tượng, nếu không có điện, cuộc sống của chúng ta sẽ như thế nào?
        </Callout>
      </div>

      <SectionHeading>I — Khái niệm kĩ thuật điện</SectionHeading>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Quan sát các thành phần, thiết bị điện xung quanh em (đèn chiếu sáng, quạt, máy biến
          áp, dây dẫn,…) và phân nhóm chúng theo vai trò của chúng trong hệ thống điện.
        </Callout>
      </div>

      <P>
        <strong>Kĩ thuật điện</strong> là ngành kĩ thuật liên quan đến nghiên cứu và ứng dụng công
        nghệ điện, điện từ,… vào sản xuất, truyền tải, phân phối và sử dụng điện năng.
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Sản xuất điện">
          tạo ra điện từ việc chuyển đổi các dạng năng lượng khác thành năng lượng điện.
        </Bullet>
        <Bullet label="Truyền tải và phân phối điện">
          đưa điện từ nguồn (nhà máy điện) tới nơi tiêu thụ thông qua lưới điện.
        </Bullet>
        <Bullet label="Sử dụng điện">
          nghiên cứu, thiết kế, chế tạo, sử dụng các thiết bị điện và các bộ điều khiển để biến
          đổi điện năng thành các dạng năng lượng khác phục vụ cho sản xuất và đời sống.
        </Bullet>
      </ul>

      <div className="mt-6 rounded-2xl border-2 border-dashed border-[#211d35]/30 bg-[#f9f8fc] p-5">
        <p className="text-xs font-black tracking-wide text-[#5b5568] uppercase">
          Thông tin bổ sung
        </p>
        <P>
          Định luật cảm ứng điện từ được Michael Faraday (1791 – 1867) phát hiện vào năm 1831 là
          một trong những định luật quan trọng trong kĩ thuật điện, được áp dụng vào nguyên tắc
          hoạt động của các thành phần cơ bản trong hệ thống điện như: máy phát điện, động cơ điện
          và máy biến áp,…
        </P>
      </div>

      <SectionHeading>II — Vị trí, vai trò kĩ thuật điện trong sản xuất và đời sống</SectionHeading>
      <P>
        Kĩ thuật điện có vị trí, vai trò đặc biệt quan trọng, là đòn bẩy giúp các ngành khoa học,
        công nghệ khác phát triển. Kĩ thuật điện và các sản phẩm của nó đã được ứng dụng rộng rãi
        trong mọi ngành, mọi lĩnh vực trong sản xuất và đời sống.
      </P>

      <SubHeading>1. Đối với sản xuất</SubHeading>
      <div className="mt-4">
        <Callout variant="kham-pha">
          So với tưới thủ công, một hệ thống tưới nước tự động trong nông nghiệp có những ưu điểm
          gì?
        </Callout>
      </div>
      <ul className="mt-4 space-y-2.5">
        <Bullet label="Cung cấp điện năng cho sản xuất">
          Điện năng là nguồn năng lượng chính cho sản xuất. Hầu hết máy, thiết bị điện dùng trong
          sản xuất đều sử dụng năng lượng điện để chuyển hoá thành các dạng năng lượng khác phục
          vụ cho quá trình sản xuất.
        </Bullet>
        <Bullet label="Cung cấp các thiết bị điện cho sản xuất">
          Thiết bị điện đóng vai trò quan trọng trong sản xuất, thay thế con người một phần hoặc
          toàn phần để thực hiện các công việc giúp tăng năng suất và chất lượng sản phẩm; đảm bảo
          an toàn cho sản xuất.
        </Bullet>
        <Bullet label="Điều khiển, tự động hoá cho quá trình sản xuất">
          Kĩ thuật điện đóng vai trò trung tâm của các hệ thống điều khiển giúp tối ưu và tự động
          hoá quá trình sản xuất. Các máy, thiết bị điện được giám sát giúp người quản lí kiểm soát
          được tiến trình, kế hoạch sản xuất.
        </Bullet>
      </ul>

      <SubHeading>2. Đối với đời sống</SubHeading>
      <div className="mt-4">
        <Callout variant="kham-pha">
          So sánh việc nấu cơm bằng nồi cơm điện với nấu cơm bằng bếp củi/bếp than truyền thống:
          hình thức nào tiện dụng hơn? Tại sao?
        </Callout>
      </div>
      <ul className="mt-4 space-y-2.5">
        <Bullet label="Cung cấp điện năng cho các thiết bị điện">
          Các thiết bị điện chuyển hoá năng lượng điện thành các dạng năng lượng hữu ích khác phục
          vụ cuộc sống.
        </Bullet>
        <Bullet label="Giúp nâng cao chất lượng cuộc sống">
          Điện và các thiết bị điện gia dụng làm cho cuộc sống tiện nghi hơn như đảm bảo ánh sáng
          trong không gian sinh hoạt gia đình, bảo quản và chế biến thực phẩm, điều hoà môi trường
          sống,… Các thiết bị giải trí cũng mang lại đời sống tinh thần phong phú hơn. Điện và các
          thiết bị điện giúp cho cuộc sống an toàn hơn.
        </Bullet>
        <Bullet label="Giúp nâng cao chất lượng phục vụ cộng đồng">
          Nhờ có năng lượng điện và thiết bị điện, các dịch vụ vui chơi, giải trí và nhiều hoạt
          động cộng đồng khác được mở rộng, phát triển; các hệ thống điều khiển giao thông và
          phương tiện giao thông công cộng giúp cho việc di chuyển được an toàn và thuận tiện; kĩ
          thuật điện giúp phát triển các thiết bị trong hỗ trợ chăm sóc sức khoẻ cộng đồng, phát
          triển giáo dục – đào tạo và nhiều lĩnh vực khác.
        </Bullet>
      </ul>

      <SectionHeading>
        III — Triển vọng phát triển của kĩ thuật điện trong sản xuất và đời sống
      </SectionHeading>

      <SubHeading>1. Trong sản xuất</SubHeading>
      <ul className="mt-3 space-y-2.5">
        <Bullet label="Phát triển sản xuất điện năng từ nguồn năng lượng tái tạo">
          Nghiên cứu, khai thác, phát triển các nguồn năng lượng tái tạo được đẩy mạnh nhằm giảm
          sự phụ thuộc vào nhiên liệu hoá thạch và giảm phát thải khí nhà kính trong lĩnh vực sản
          xuất điện.
        </Bullet>
        <Bullet label="Phát triển lưới điện thông minh">
          Lưới điện thông minh tích hợp hệ thống đo lường và điều khiển tự động nhằm quản trị tối
          ưu việc truyền dẫn, phân phối, sử dụng điện năng; phát triển các hệ thống dự trữ năng
          lượng điện.
        </Bullet>
        <Bullet label="Phát triển vật liệu mới cho kĩ thuật điện">
          Nghiên cứu, phát triển và ứng dụng các vật liệu mới như vật liệu siêu dẫn điện, vật liệu
          quang điện, vật liệu siêu dẫn nhiệt, vật liệu cách điện, vật liệu chống cháy,… giúp tạo
          ra các thiết bị điện có hiệu suất cao hơn, tiết kiệm năng lượng hơn và thân thiện với môi
          trường.
        </Bullet>
        <Bullet label="Phát triển hệ sinh thái nhà máy thông minh và điều khiển tối ưu">
          Đẩy mạnh kết nối các thiết bị điện trong hệ sinh thái nhà máy thông minh và phát triển
          các chương trình điều khiển tối ưu, giám sát sản xuất từ mức quản lí mục tiêu, chiến
          lược cho tới mức thừa hành, thực thi trên các dây chuyền sản xuất nhằm tăng khả năng
          quản lí, giám sát sản xuất, giúp tăng năng suất, giảm chi phí.
        </Bullet>
      </ul>

      <SubHeading>2. Trong đời sống</SubHeading>
      <ul className="mt-3 space-y-2.5">
        <Bullet label="Phát triển các thiết bị điện gia dụng thông minh và tiết kiệm năng lượng">
          Các thiết bị điện được tích hợp các mạch điện tử, điều khiển bằng máy tính nhưng làm cho
          chúng ngày càng trở nên &quot;thông minh hơn&quot;. Chúng kết nối với nhau trên nền tảng mạng
          truyền thông tốc độ cao thế hệ mới, tạo ra các hệ sinh thái thông minh như &quot;nhà thông
          minh&quot; giúp gia tăng sự tiện lợi, thân thiện và an toàn.
        </Bullet>
        <Bullet label="Phát triển các phương tiện giao thông sử dụng năng lượng điện">
          Công nghệ xe điện và các công nghệ pin tích năng là xu thế phát triển trong tương lai.
        </Bullet>
      </ul>

      <figure className="mt-6 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-1-xe-dien-sac-pin.jpg")}
          alt="Ô tô điện đang sạc tại trạm sạc"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Ô tô điện đang sạc tại trạm sạc nhanh — một ứng dụng thực tế của xu hướng kĩ thuật điện
          hiện đại. Nguồn: Wikimedia Commons (Jakob Härter / Mariordo, CC BY-SA 2.0).
        </figcaption>
      </figure>

      <div className="mt-6">
        <MiniQuiz
          title="Kiểm tra nhanh: Kĩ thuật điện"
          questions={[
            {
              id: "q1",
              question: "Kĩ thuật điện là ngành kĩ thuật liên quan đến những hoạt động nào?",
              options: [
                { id: "a", text: "Chỉ nghiên cứu lý thuyết điện từ trường, không có ứng dụng thực tế" },
                {
                  id: "b",
                  text: "Nghiên cứu và ứng dụng công nghệ điện, điện từ vào sản xuất, truyền tải, phân phối và sử dụng điện năng",
                },
                { id: "c", text: "Chỉ sửa chữa các thiết bị điện gia dụng bị hỏng" },
                { id: "d", text: "Chỉ thiết kế kiến trúc cho nhà máy điện" },
              ],
              correctId: "b",
              explanation:
                "Theo định nghĩa trong bài, kĩ thuật điện là ngành kĩ thuật liên quan đến nghiên cứu và ứng dụng công nghệ điện, điện từ,… vào sản xuất, truyền tải, phân phối và sử dụng điện năng.",
            },
            {
              id: "q2",
              question:
                "Định luật nào được Michael Faraday phát hiện năm 1831, là nền tảng cho máy phát điện, động cơ điện và máy biến áp?",
              options: [
                { id: "a", text: "Định luật Ohm" },
                { id: "b", text: "Định luật cảm ứng điện từ" },
                { id: "c", text: "Định luật Jun – Len-xơ" },
                { id: "d", text: "Định luật Coulomb" },
              ],
              correctId: "b",
              explanation:
                "Định luật cảm ứng điện từ (Faraday, 1831) là một trong những định luật quan trọng, được áp dụng vào nguyên tắc hoạt động của máy phát điện, động cơ điện và máy biến áp.",
            },
            {
              id: "q3",
              question: "Đâu KHÔNG phải là một xu hướng phát triển của kĩ thuật điện được nêu trong bài?",
              options: [
                { id: "a", text: "Phát triển lưới điện thông minh" },
                { id: "b", text: "Phát triển sản xuất điện năng từ nguồn năng lượng tái tạo" },
                { id: "c", text: "Phát triển công nghệ xe điện và pin tích năng" },
                { id: "d", text: "Loại bỏ hoàn toàn các nhà máy điện truyền thống trong năm nay" },
              ],
              correctId: "d",
              explanation:
                "Bài học nêu các xu hướng như năng lượng tái tạo, lưới điện thông minh, vật liệu mới, nhà máy thông minh và xe điện — không có xu hướng nào nói đến việc loại bỏ ngay lập tức các nhà máy điện truyền thống.",
            },
          ]}
        />
      </div>

      <SectionHeading>Luyện tập</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>
          Tại sao điện năng được coi là nguồn năng lượng quan trọng trong cuộc sống hằng ngày của
          chúng ta? Hãy lấy ví dụ minh hoạ cho các luận điểm được đưa ra.
        </Bullet>
        <Bullet>
          Trình bày một số xu hướng công nghệ mới trong lĩnh vực kĩ thuật điện giúp cải thiện hiệu
          suất sử dụng năng lượng và bảo vệ môi trường.
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="van-dung">
          <p>
            <strong>Kết nối năng lực.</strong> Hãy tìm hiểu và mô tả cấu trúc của &quot;lưới điện thông
            minh&quot; và &quot;nhà máy thông minh&quot;.
          </p>
          <p className="mt-2">
            Làm thế nào để công ti, chi nhánh điện lực biết được số điện tiêu thụ hằng tháng của
            gia đình em? Cách làm đó có phù hợp với xu thế phát triển lưới điện thông minh hay
            không? Tại sao?
          </p>
        </Callout>
      </div>
    </article>
  );
}
