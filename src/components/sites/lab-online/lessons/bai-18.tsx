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

function InfoBox({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-5 rounded-2xl border-2 border-[#211d35] bg-[#eef2ff] p-5 shadow-[3px_3px_0px_#211d35]">
      <p className="text-sm font-extrabold text-[#211d35]">{title}</p>
      <div className="mt-2 text-sm leading-relaxed text-[#211d35]">{children}</div>
    </div>
  );
}

export function Bai18Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>
            Trình bày được nội dung cơ bản về tín hiệu, một số mạch xử lí tín hiệu của điện tử
            tương tự.
          </Bullet>
        </ul>
      </Callout>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Khối xử lí tín hiệu có một tín hiệu vào và ba tín hiệu ra khác nhau. Hãy quan sát và so
          sánh các tín hiệu ra với tín hiệu vào.
        </Callout>
      </div>

      <figure className="mt-5 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-18-dao-dong-ki-song-sin.jpg")}
          alt="Tín hiệu hình sin hiển thị trên dao động kí"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Tín hiệu hình sin 10 kHz hiển thị trên màn hình dao động kí tương tự. Nguồn: Wikimedia
          Commons (Pittigrilli, CC BY-SA 4.0).
        </figcaption>
      </figure>

      <SectionHeading>I — Tín hiệu tương tự</SectionHeading>
      <P>
        Tín hiệu tương tự là tín hiệu có biên độ biến đổi liên tục theo thời gian. Tín hiệu tương
        tự được biểu diễn thông qua dòng điện hoặc điện áp, gọi chung là tín hiệu điện.
      </P>
      <P>
        Tín hiệu tương tự có hai loại tuần hoàn và không tuần hoàn. Tín hiệu tuần hoàn thường có
        dạng hình sin đặc trưng bởi biên độ, tần số, góc pha và lặp lại sau mỗi chu kì. Ngược lại,
        tín hiệu không tuần hoàn không có sự lặp lại.
      </P>
      <P>
        Ví dụ: Khi sóng âm truyền tới microphone, màng rung của microphone rung động, chuyển đổi
        âm thanh thành tín hiệu điện tương tự.
      </P>

      <InfoBox title="Thông tin bổ sung">
        <P>
          Các tín hiệu nói chung chuyển thành tín hiệu điện thông qua bộ biến đổi. Cấu tạo của
          microphone điện động gồm: sóng âm truyền tới làm màng rung rung động, dẫn tới cuộn dây
          đồng dao động. Cuộn dây đồng đặt trong khe từ trường của nam châm vĩnh cửu, khi dao động
          xuất hiện suất điện động cảm ứng tạo nên dòng điện xoay chiều.
        </P>
      </InfoBox>

      <SectionHeading>II — Một số mạch xử lí tín hiệu tương tự</SectionHeading>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Hệ thống truyền âm thanh tương tự hoạt động theo sơ đồ: Âm thanh → Bộ chuyển đổi → Khuếch
          đại → Điều chế → Bộ phát → Kênh → Bộ thu → Giải điều chế → Khuếch đại công suất → Loa →
          Âm thanh.
        </Callout>
      </div>

      <P>
        Mạch điện tử tương tự được xây dựng từ các linh kiện điện tử cơ bản như: điện trở, tụ
        điện, cuộn cảm, diode, transistor, khuếch đại thuật toán,... và được sử dụng để xử lí các
        tín hiệu tương tự theo yêu cầu đề ra.
      </P>

      <SubHeading>1. Mạch khuếch đại biên độ điện áp</SubHeading>
      <P>
        Mạch khuếch đại biên độ điện áp biến đổi biên độ tín hiệu lối ra lớn hơn biên độ tín hiệu
        lối vào. Hệ số khuếch đại của mạch được xác định bằng công thức: <strong>A = Ura / Uvào</strong>,
        trong đó Uvào là biên độ tín hiệu lối vào và Ura là biên độ tín hiệu lối ra.
      </P>
      <P>
        Các ứng dụng khuếch đại thường gặp trong thực tế như máy tăng âm để khuếch đại biên độ của
        tín hiệu âm thanh, mạch khuếch đại tín hiệu điện áp từ các cảm biến, bộ khuếch đại tín hiệu
        truyền hình cáp để tăng cường tín hiệu bù đắp lại suy hao tín hiệu trong quá trình truyền đi
        xa qua cáp,...
      </P>

      <SubHeading>2. Mạch điều chế biên độ</SubHeading>
      <P>
        Tín hiệu mang thông tin thường có tần số thấp nên muốn truyền đi xa, phải sử dụng sóng mang
        tần số cao với khả năng bức xạ thành sóng điện từ để truyền đi xa. Quá trình biến đổi biên
        độ sóng mang theo tín hiệu mang thông tin được gọi là <strong>điều chế biên độ</strong>.
      </P>
      <P>
        Hiện nay, điều chế biên độ được sử dụng trong các lĩnh vực thông tin liên lạc như trong bộ
        đàm cầm tay hai chiều, radio AM, radio VHF trên máy bay,...
      </P>

      <InfoBox title="Thông tin bổ sung">
        <P>
          Năm 1906, Reginald Fessenden, người Canada (1866 – 1932), là người phát minh ra điều chế
          biên độ (AM).
        </P>
        <P>
          Năm 1933, Edwin Howard Armstrong (1980 – 1954) đã phát minh ra điều chế tần số (FM — tần
          số sóng mang thay đổi theo tín hiệu được điều chế).
        </P>
        <P>AM và FM là hai kĩ thuật được sử dụng phổ biến trong đài phát thanh hiện nay.</P>
      </InfoBox>

      <SubHeading>3. Mạch giải điều chế biên độ</SubHeading>
      <P>
        Tín hiệu điều chế biên độ được truyền tới nơi thu. Tại nơi thu, mạch giải điều chế biên độ
        sẽ khôi phục lại tín hiệu mang thông tin ban đầu.
      </P>
      <P>
        Mạch giải điều chế biên độ sử dụng diode: Diode D thông ở nửa chu kì dương của tín hiệu
        UAM, tụ C nạp tới giá trị điện áp đỉnh dương và phóng qua điện trở R tạo thành tín hiệu răng
        cưa Um có dạng giống với tín hiệu mang thông tin ban đầu.
      </P>

      <div className="mt-6">
        <MiniQuiz
          title="Kiểm tra nhanh: Điện tử tương tự"
          questions={[
            {
              id: "q1",
              question: "Tín hiệu tương tự có đặc điểm gì?",
              options: [
                { id: "a", text: "Biên độ chỉ nhận một trong hai giá trị cố định" },
                { id: "b", text: "Biên độ biến đổi liên tục theo thời gian" },
                { id: "c", text: "Chỉ tồn tại dưới dạng xung vuông" },
                { id: "d", text: "Không thể biểu diễn bằng dòng điện hoặc điện áp" },
              ],
              correctId: "b",
              explanation:
                "Tín hiệu tương tự là tín hiệu có biên độ biến đổi liên tục theo thời gian, được biểu diễn thông qua dòng điện hoặc điện áp (tín hiệu điện).",
            },
            {
              id: "q2",
              question: "Hệ số khuếch đại A của mạch khuếch đại biên độ điện áp được xác định như thế nào?",
              options: [
                { id: "a", text: "A = Uvào / Ura" },
                { id: "b", text: "A = Uvào × Ura" },
                { id: "c", text: "A = Ura / Uvào" },
                { id: "d", text: "A = Ura − Uvào" },
              ],
              correctId: "c",
              explanation:
                "Hệ số khuếch đại của mạch được xác định bằng công thức A = Ura / Uvào, trong đó Uvào là biên độ tín hiệu lối vào, Ura là biên độ tín hiệu lối ra.",
            },
            {
              id: "q3",
              question:
                "Quá trình biến đổi biên độ sóng mang theo tín hiệu mang thông tin được gọi là gì?",
              options: [
                { id: "a", text: "Khuếch đại tín hiệu" },
                { id: "b", text: "Giải điều chế biên độ" },
                { id: "c", text: "Lọc tín hiệu" },
                { id: "d", text: "Điều chế biên độ" },
              ],
              correctId: "d",
              explanation:
                "Quá trình biến đổi biên độ sóng mang theo tín hiệu mang thông tin được gọi là điều chế biên độ, giúp tín hiệu tần số thấp truyền đi xa nhờ sóng mang tần số cao.",
            },
          ]}
        />
      </div>

      <SectionHeading>Luyện tập</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Quan sát và cho biết tín hiệu nào trong Hình 18.11 (a, b, c) là tín hiệu tương tự.</Bullet>
        <Bullet>
          Chọn tín hiệu Um ở Hình 18.12a hoặc Hình 18.12b kết hợp với tín hiệu Uc ở Hình 18.12c để
          tạo thành tín hiệu UAM ở Hình 18.12d.
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="van-dung">
          Tìm hiểu và cho biết tên các kênh phát sóng AM, FM hiện nay của Đài tiếng nói Việt Nam.
        </Callout>
      </div>
    </article>
  );
}
