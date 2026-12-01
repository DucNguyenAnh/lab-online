import { Callout } from "@/components/sites/lab-online/callout";
import { MatchGame } from "@/components/sites/lab-online/games/match-game";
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

export function Bai5Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>
            Trình bày được nội dung cơ bản một số phương pháp sản xuất điện năng chủ yếu (thuỷ
            điện, nhiệt điện, điện hạt nhân, điện gió, điện mặt trời)
          </Bullet>
          <Bullet>Trình bày được ưu điểm và hạn chế của mỗi phương pháp sản xuất điện năng</Bullet>
        </ul>
      </Callout>

      <SectionHeading>I — Khái niệm về sản xuất điện năng</SectionHeading>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Quan sát các nguồn năng lượng dùng để sản xuất điện năng (than đá, nước, sinh khối, địa
          nhiệt, gió, khí tự nhiên, sóng biển, Mặt Trời, hạt nhân, dầu mỏ) và phân loại chúng thành
          hai nhóm: năng lượng tái tạo và năng lượng không tái tạo.
        </Callout>
      </div>

      <P>
        Sản xuất điện năng là quá trình chuyển đổi các dạng năng lượng khác thành năng lượng điện.
        Phần lớn điện năng được sản xuất bởi các máy phát điện thông qua khai thác năng lượng cơ
        học để làm quay turbine của máy phát điện.
      </P>
      <P>
        Có nhiều nguồn năng lượng khác nhau dùng để tạo ra điện như: năng lượng nước, năng lượng
        gió; năng lượng nhiệt (được tạo ra bằng cách đốt nhiên liệu hoá thạch như than đá, khí
        thiên nhiên,... hoặc từ các phản ứng hạt nhân); năng lượng mặt trời; năng lượng hoá học
        (thông qua các phản ứng hoá học).
      </P>

      <SectionHeading>II — Các phương pháp sản xuất điện năng chủ yếu</SectionHeading>

      <SubHeading>1. Thuỷ điện</SubHeading>
      <div className="mt-4">
        <Callout variant="kham-pha">
          Quan sát các thành phần chính của nhà máy thuỷ điện (đập ngăn dòng, hồ tích nước, cửa
          điều khiển, ống áp lực, turbine, máy phát điện, máy biến áp) và giải thích hoạt động của
          nhà máy thuỷ điện.
        </Callout>
      </div>
      <P>
        Nhà máy thuỷ điện sử dụng thế năng của nước trong hồ chứa để chuyển thành động năng làm
        quay turbine của máy phát điện tạo ra điện.
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Ưu điểm">
          Công suất phát điện lớn; năng lượng tái tạo, sạch, không phát thải khí nhà kính; chi phí
          vận hành thấp.
        </Bullet>
        <Bullet label="Nhược điểm">
          Công suất phát điện phụ thuộc vào lưu lượng nước tích trữ trong hồ chứa, có thể giảm
          nghiêm trọng nếu có hạn hán, thậm chí không đủ nước để phát điện; chi phí đầu tư lớn,
          thời gian xây dựng dài; chi phí truyền tải điện cao do các nhà máy thường được xây dựng
          ở miền núi, xa nơi tiêu thụ điện; tác động môi trường có thể làm thay đổi cơ chế thuỷ
          văn và đa dạng sinh học.
        </Bullet>
      </ul>

      <figure className="mt-6 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-5-thuy-dien-hoa-binh.jpg")}
          alt="Đập thuỷ điện Hoà Bình"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Đập thuỷ điện Hoà Bình trên sông Đà — một trong những nhà máy thuỷ điện lớn của Việt Nam.
          Nguồn: Wikimedia Commons (CC0, phạm vi công cộng).
        </figcaption>
      </figure>

      <SubHeading>2. Nhiệt điện</SubHeading>
      <div className="mt-4">
        <Callout variant="kham-pha">
          Quan sát các thành phần chính của nhà máy nhiệt điện dùng than (băng tải cung cấp than,
          lò hơi, turbine, máy phát điện, bình ngưng tụ, tháp làm mát, máy biến áp) và giải thích
          hoạt động của nhà máy nhiệt điện.
        </Callout>
      </div>
      <P>
        Nhà máy nhiệt điện sử dụng nguyên liệu hoá thạch ví dụ như than đá, khí hoặc dầu,... để
        đốt, đun nóng nước tạo ra hơi nước có áp suất cao làm quay turbine của máy phát điện tạo ra
        điện.
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Ưu điểm">
          Công suất phát điện lớn; chi phí đầu tư ban đầu không cao, thời gian xây dựng ngắn; có
          thể vận hành liên tục, không phụ thuộc vào điều kiện thời tiết.
        </Bullet>
        <Bullet label="Nhược điểm">
          Sử dụng năng lượng hoá thạch, giá thành sản xuất điện phụ thuộc vào giá thành nhiên
          liệu; tạo ra nhiều khí thải gây hiệu ứng nhà kính, chất thải gây ô nhiễm môi trường.
        </Bullet>
      </ul>

      <SubHeading>3. Điện hạt nhân</SubHeading>
      <div className="mt-4">
        <Callout variant="kham-pha">
          Quan sát các thành phần chính của nhà máy điện hạt nhân (lò phản ứng, lõi, thanh điều
          khiển, lò hơi, turbine, máy phát điện, bình ngưng tụ, tháp làm mát, máy biến áp) và giải
          thích hoạt động của nhà máy điện hạt nhân.
        </Callout>
      </div>
      <P>
        Nhà máy điện hạt nhân sử dụng năng lượng từ phản ứng phân hạch để đun nóng nước tạo ra hơi
        nước có áp suất cao làm quay turbine của máy phát điện tạo ra điện.
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Ưu điểm">
          Công suất phát điện lớn, không phụ thuộc vào tự nhiên và môi trường; ít phát thải khí
          nhà kính.
        </Bullet>
        <Bullet label="Nhược điểm">
          Chi phí đầu tư, xây dựng lớn; chi phí vận hành và bảo trì cao; chất thải hạt nhân và bức
          xạ có thể ảnh hưởng nghiêm trọng tới hệ sinh thái và con người.
        </Bullet>
      </ul>

      <SubHeading>4. Điện gió</SubHeading>
      <div className="mt-4">
        <Callout variant="kham-pha">
          Quan sát các thành phần chính của nhà máy sản xuất điện gió (cánh quạt, hộp tăng tốc,
          máy phát điện, bộ điều khiển sạc và chuyển đổi nguồn AC–DC, pin tích năng, máy biến áp)
          và giải thích hoạt động của nhà máy điện gió.
        </Callout>
      </div>
      <P>
        Điện gió sử dụng năng lượng gió làm quay turbine gió của máy phát điện tạo điện. Điện được
        chuyển đổi từ xoay chiều (AC) thành một chiều (DC) và lưu trữ trong pin tích năng, sau đó
        đi qua bộ biến đổi DC–AC trước khi hoà vào lưới điện.
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Ưu điểm">Năng lượng tái tạo, sạch, vô tận; không gây phát thải khí nhà kính.</Bullet>
        <Bullet label="Nhược điểm">
          Công suất phát điện thấp, không ổn định; chi phí đầu tư lớn; các turbine gió có thể tạo
          ra tiếng ồn lớn và là mối đe doạ tới môi trường sống của một số loài động vật hoang dã
          như chim, dơi,...
        </Bullet>
      </ul>

      <figure className="mt-6 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-5-dien-gio.jpg")}
          alt="Trang trại điện gió với nhiều tua-bin"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Một trang trại điện gió — các tua-bin biến động năng của gió thành điện năng. Nguồn:
          Wikimedia Commons (Chris Lim, CC BY-SA 2.0).
        </figcaption>
      </figure>

      <SubHeading>5. Điện mặt trời</SubHeading>
      <div className="mt-4">
        <Callout variant="kham-pha">
          Quan sát các thành phần chính của nhà máy điện mặt trời (pin mặt trời, bộ điều khiển sạc
          và biến tần, pin tích năng, máy biến áp) và giải thích hoạt động của nhà máy điện mặt
          trời.
        </Callout>
      </div>
      <P>
        Điện mặt trời sử dụng các tấm pin mặt trời gồm các tế bào quang điện hấp thu ánh sáng và
        chuyển đổi thành điện một chiều (DC). Nguồn điện một chiều được biến đổi thành điện xoay
        chiều (AC) trước khi hoà vào lưới điện, và nó có thể được nạp, lưu trữ trong pin tích năng
        để cấp điện cả khi không đủ ánh sáng mặt trời.
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Ưu điểm">Năng lượng tái tạo, sạch, vô tận; không gây phát thải khí nhà kính.</Bullet>
        <Bullet label="Nhược điểm">
          Công suất phát điện thấp, không ổn định do cường độ ánh sáng mặt trời thay đổi; chi phí
          đầu tư ban đầu cao; nguy cơ ô nhiễm môi trường từ các tấm pin phế thải đã hết tuổi sử
          dụng.
        </Bullet>
      </ul>

      <div className="mt-6">
        <MatchGame
          title="Ghép phương pháp sản xuất điện năng với nguyên lí hoạt động"
          instructions="Ghép đúng loại nhà máy điện với cách nó tạo ra điện năng."
          items={[
            { id: "thuy-dien", left: "Thuỷ điện", right: "Dùng thế năng của nước làm quay turbine máy phát điện" },
            { id: "nhiet-dien", left: "Nhiệt điện", right: "Đốt nhiên liệu hoá thạch để đun nước tạo hơi áp suất cao làm quay turbine" },
            { id: "hat-nhan", left: "Điện hạt nhân", right: "Dùng năng lượng từ phản ứng phân hạch để đun nước tạo hơi làm quay turbine" },
            { id: "dien-gio", left: "Điện gió", right: "Dùng năng lượng gió làm quay turbine của máy phát điện" },
            { id: "dien-mat-troi", left: "Điện mặt trời", right: "Dùng tế bào quang điện hấp thu ánh sáng, chuyển thành điện một chiều" },
          ]}
        />
      </div>

      <div className="mt-5">
        <Callout variant="luyen-tap">
          <ul className="space-y-1.5">
            <Bullet>So sánh ưu, nhược điểm của các phương pháp sản xuất điện.</Bullet>
            <Bullet label="Kết nối năng lực">
              Sử dụng internet hoặc sách, báo,... hãy tìm hiểu tỉ lệ công suất các loại nguồn điện
              vào hệ thống điện Việt Nam.
            </Bullet>
          </ul>
        </Callout>
      </div>

      <SectionHeading>Luyện tập</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>So sánh ưu, nhược điểm của các phương pháp sản xuất điện năng đã học.</Bullet>
        <Bullet>
          Tìm hiểu tỉ lệ công suất các loại nguồn điện (thuỷ điện, nhiệt điện, điện gió, điện mặt
          trời,...) trong hệ thống điện Việt Nam.
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="van-dung">
          Tại sao hệ thống điện gió và điện mặt trời luôn yêu cầu hệ thống lưu trữ năng lượng
          trong khi thuỷ điện, nhiệt điện, điện hạt nhân lại không cần?
        </Callout>
      </div>
    </article>
  );
}
