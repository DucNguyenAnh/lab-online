import Link from "next/link";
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

export function Bai25Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>Mô tả được cấu trúc, ứng dụng của một bo mạch lập trình vi điều khiển.</Bullet>
          <Bullet>Mô tả được công cụ lập trình của một bo mạch lập trình vi điều khiển.</Bullet>
        </ul>
      </Callout>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Các thao tác lập trình trên máy tính truyền thống được thực hiện thông qua các thiết bị
          vào/ra tiêu chuẩn như bàn phím, chuột, màn hình. Vi điều khiển không có các thiết bị này,
          bằng cách nào ta có thể viết và nạp chương trình cho chúng?
        </Callout>
      </div>

      <figure className="mt-5 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-25-arduino-uno.jpg")}
          alt="Bo mạch lập trình Arduino Uno R3"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Bo mạch lập trình Arduino Uno R3, sử dụng vi điều khiển ATmega328P. Nguồn: Wikimedia
          Commons (Dllu, CC BY-SA 4.0).
        </figcaption>
      </figure>

      <SectionHeading>I — Giới thiệu về bo mạch lập trình vi điều khiển</SectionHeading>
      <P>
        Vi điều khiển thường có tài nguyên phần cứng tối giản nên có thể không kết nối trực tiếp
        được với các thiết bị tiêu chuẩn trên máy tính cá nhân như bàn phím, con chuột, hay màn
        hình. Vì vậy, trong đa số trường hợp, việc lập trình cho vi điều khiển được thực hiện trên
        máy tính, sau đó mới nạp vào vi điều khiển thông qua một thiết bị gọi là{" "}
        <strong>bo mạch lập trình</strong>.
      </P>
      <P>
        Nhiệm vụ của một bo mạch lập trình là cung cấp các giao diện kết nối về điện và cơ khí
        nhằm đảm bảo tính tương thích và thuận tiện khi kết nối vi điều khiển với các thiết bị
        khác. Ngoài kết nối với máy tính, thông qua các giao diện này, ta có thể dễ dàng kết nối
        vi điều khiển với các cảm biến hay cơ cấu chấp hành bên ngoài, tạo ra nhiều giải pháp đo
        lường và điều khiển hữu ích trong cuộc sống.
      </P>

      <div className="mt-5 rounded-2xl border-2 border-[#211d35] bg-[#e0f2fe] p-5 shadow-[3px_3px_0px_#211d35]">
        <p className="text-sm font-extrabold text-[#211d35]">Thông tin bổ sung</p>
        <p className="mt-2 text-sm leading-relaxed text-[#211d35]">
          Một số nhà sản xuất thường đóng gói luôn các phụ kiện cần thiết (dây nối, đầu chuyển đổi,
          cảm biến,...) đi cùng bo mạch lập trình để tạo thành bộ công cụ phát triển (development
          kit) cho vi điều khiển (Hình 25.2). Người dùng có thể sử dụng các bộ công cụ phát triển
          này để tạo mẫu nhanh các hệ thống nhúng, rút ngắn thời gian kiểm chứng ý tưởng.
        </p>
      </div>

      <SectionHeading>II — Cấu trúc của bo mạch lập trình vi điều khiển</SectionHeading>
      <P>
        Hiện nay, có rất nhiều bo mạch lập trình vi điều khiển; một bo mạch điển hình thường được
        tổ chức theo sơ đồ khối (Hình 25.3): nguồn cấp ngoài đi vào{" "}
        <strong>khối nguồn</strong>; khối nguồn và <strong>khối dao động</strong> cùng cấp cho{" "}
        <strong>vi điều khiển</strong>; vi điều khiển trao đổi hai chiều với{" "}
        <strong>khối truyền thông</strong> (nối ra thiết bị ngoài) và với{" "}
        <strong>khối tín hiệu vào/ra</strong> (nối với cảm biến và thiết bị chấp hành), với các
        thành phần chính sau đây:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Khối nguồn">
          bao gồm giao diện với nguồn cấp điện ngoài và các mạch ổn áp, có nhiệm vụ cung cấp nguồn
          nuôi ổn định cho các khối chức năng khác trên bo mạch.
        </Bullet>
        <Bullet label="Vi điều khiển">
          là thành phần chính của bo mạch lập trình, nơi lưu trữ và thực thi các chương trình phần
          mềm được nạp từ máy tính vào bo mạch.
        </Bullet>
        <Bullet label="Khối dao động">
          phát ra chuỗi xung tuần hoàn để đồng bộ hoạt động của các khối chức năng bên trong vi
          điều khiển.
        </Bullet>
        <Bullet label="Khối truyền thông">
          đa số vi điều khiển hiện nay truyền hay nhận dữ liệu theo chuẩn kết nối UART, trong khi
          các thiết bị bên ngoài như máy tính thường sử dụng các chuẩn kết nối khác, ví dụ USB hay
          wifi. Do đó, khối truyền thông cung cấp giao diện chuyển đổi giữa các chuẩn truyền
          thông, giúp trao đổi dữ liệu giữa vi điều khiển với các thiết bị bên ngoài trở nên thuận
          lợi.
        </Bullet>
        <Bullet label="Khối tín hiệu vào/ra">
          cung cấp giao diện thuận tiện để kết nối các cổng vào/ra của vi điều khiển với cảm biến
          hay thiết bị chấp hành.
        </Bullet>
      </ul>
      <P>
        Ví dụ sơ đồ bố trí linh kiện thực tế của một bo mạch lập trình vi điều khiển Arduino Uno
        được cho trên Hình 25.4. Bên cạnh linh kiện của các khối chức năng cơ bản, còn có một số
        LED chỉ thị hay phím bấm reset dùng để hỗ trợ quá trình kiểm thử và sửa lỗi phần mềm trên
        vi điều khiển: phím bấm reset; cổng kết nối USB; khối dao động; vi điều khiển; khe cắm
        nguồn; các chân tín hiệu vào/ra số (DIGITAL PWM); các chân tín hiệu tương tự (ANALOG IN);
        các LED chỉ thị — LED &quot;ON&quot; báo trạng thái nguồn nuôi, LED &quot;TX/RX&quot; báo trạng thái
        đang truyền hay nhận dữ liệu.
      </P>

      <SectionHeading>III — Ứng dụng bo mạch lập trình vi điều khiển</SectionHeading>
      <P>
        Bo mạch lập trình vi điều khiển được sử dụng rộng rãi trong các thiết bị đo lường và điều
        khiển.
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Trong đo lường">
          bo mạch lập trình vi điều khiển được kết nối với cảm biến cho phép đọc dữ liệu từ cảm
          biến thông qua lệnh đọc cổng vào tương ứng, phục vụ cho các ứng dụng giám sát thông số
          như giám sát nhiệt độ, độ ẩm, ánh sáng môi trường,... Hình 25.5 là ví dụ sử dụng bo mạch
          Arduino Uno kết nối với cảm biến để đo và giám sát độ ẩm đất.
        </Bullet>
        <Bullet label="Trong điều khiển">
          bo mạch lập trình vi điều khiển kết nối với các thiết bị chấp hành cho phép điều khiển
          chúng theo kịch bản định trước, thông qua các lệnh ghi vào cổng ra tương ứng. Điều này
          cho phép chúng ta phát triển các ứng dụng tự động như bật, tắt đèn; đóng, mở cửa,... Hình
          25.6 là ví dụ sử dụng bo mạch Arduino Uno để điều khiển LED.
        </Bullet>
      </ul>

      <div className="mt-5 rounded-2xl border-2 border-[#211d35] bg-[#fef9c3] p-5 shadow-[3px_3px_0px_#211d35]">
        <p className="text-sm font-extrabold text-[#211d35]">Kết nối năng lực</p>
        <p className="mt-2 text-sm leading-relaxed text-[#211d35]">
          Hãy tìm hiểu thêm các ứng dụng khác của bo mạch lập trình vi điều khiển trong cuộc sống.
          Trong ứng dụng mà em tìm được, vi điều khiển thực hiện chức năng đọc hay ghi dữ liệu trên
          các cổng vào/ra của nó.
        </p>
      </div>

      <SectionHeading>IV — Công cụ lập trình cho bo mạch lập trình vi điều khiển</SectionHeading>
      <SubHeading>1. Các bước lập trình cho vi điều khiển</SubHeading>
      <P>
        Đa số các vi điều khiển phổ thông hiện nay được lập trình bậc cao bằng ngôn ngữ C hay các
        biến thể của nó. Từ mã nguồn viết bằng ngôn ngữ C, mỗi dòng vi điều khiển khác nhau có thể
        yêu cầu các chương trình dịch khác nhau để dịch ra mã máy phù hợp với kiến trúc của nó.
      </P>
      <P>
        Các bước lập trình cho một bo mạch lập trình được minh hoạ trên Hình 25.7, bao gồm biên
        soạn mã nguồn theo một ngôn ngữ lập trình bậc cao, kiểm tra và sửa lỗi, biên dịch mã nguồn
        sang mã máy và nạp mã máy vào vi điều khiển:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Trên máy tính — Lập trình bậc cao">
          biên soạn mã nguồn, sửa lỗi.
        </Bullet>
        <Bullet label="Trên máy tính — Biên dịch và nạp mã máy">
          biên dịch ra mã máy, truyền mã máy sang bo mạch lập trình vi điều khiển.
        </Bullet>
        <Bullet label="Trên bo mạch lập trình vi điều khiển — Nạp mã máy vào bộ nhớ">
          mã máy được nạp và lưu vào vi điều khiển.
        </Bullet>
      </ul>

      <div className="mt-5 rounded-2xl border-2 border-[#211d35] bg-[#e0f2fe] p-5 shadow-[3px_3px_0px_#211d35]">
        <p className="text-sm font-extrabold text-[#211d35]">Thông tin bổ sung</p>
        <p className="mt-2 text-sm leading-relaxed text-[#211d35]">
          Khi lập trình viên yêu cầu IDE nạp đoạn mã máy vào vi điều khiển, IDE sẽ phải phối hợp
          với một phần mềm được nhà sản xuất cài đặt sẵn trên bo mạch lập trình gọi là trình tải
          khởi động (bootloader) để tiếp nhận file mã máy mà IDE truyền sang và nạp vào bộ nhớ của
          vi điều khiển. Quá trình này diễn ra hoàn toàn tự động, không cần sự can thiệp của lập
          trình viên.
        </p>
      </div>

      <SubHeading>2. Môi trường lập trình tích hợp</SubHeading>
      <P>
        Hiện nay, đa số nhà sản xuất thường cung cấp kèm bo mạch lập trình vi điều khiển một phần
        mềm cho phép hợp nhất tất cả các bước lập trình trên máy tính, gọi là{" "}
        <strong>môi trường lập trình tích hợp (IDE)</strong>. Giao diện của một Arduino IDE (Hình
        25.8) gồm ba thành phần chính:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Thanh công cụ">
          cung cấp các nút chức năng cần thiết cho việc lập trình như: biên dịch đoạn lệnh thành mã
          máy, nạp mã máy vào bộ nhớ của vi điều khiển, lưu đoạn lệnh hiện tại vào một file trên ổ
          cứng của máy tính, hay mở mới một file mã nguồn khác,...
        </Bullet>
        <Bullet label="Cửa sổ lập trình">
          thực chất là một ứng dụng soạn thảo văn bản được bổ sung các tính năng hỗ trợ lập trình
          như đánh dấu từ khoá, đánh số dòng lệnh, tự động căn lề, tự động gợi ý hoàn thiện câu
          lệnh,... Lập trình viên chủ yếu làm việc trên cửa sổ này.
        </Bullet>
        <Bullet label="Cửa sổ thông báo">
          liệt kê tất cả các thông báo của chương trình biên dịch khi lập trình viên yêu cầu IDE
          dịch mã nguồn sang mã máy, ví dụ như đoạn mã nguồn có lỗi hay không, nếu có thì là lỗi
          gì, xảy ra ở vị trí (câu lệnh) nào trong khối mã nguồn, mã máy sẽ chiếm bao nhiêu không
          gian của bộ nhớ,...
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="van-dung">
          Cài đặt ứng dụng Arduino IDE lên máy tính, mở ứng dụng và chỉ ra vị trí của ba thành phần
          cơ bản trên giao diện của nó.
        </Callout>
      </div>

      <div className="mt-6">
        <MiniQuiz
          title="Kiểm tra nhanh: Bo mạch lập trình vi điều khiển"
          questions={[
            {
              id: "q1",
              question:
                "Khối chức năng nào trên bo mạch lập trình vi điều khiển có nhiệm vụ cung cấp nguồn nuôi ổn định cho các khối chức năng khác trên bo mạch?",
              options: [
                { id: "a", text: "Khối nguồn" },
                { id: "b", text: "Khối dao động" },
                { id: "c", text: "Khối truyền thông" },
                { id: "d", text: "Khối tín hiệu vào/ra" },
              ],
              correctId: "a",
              explanation:
                "Khối nguồn bao gồm giao diện với nguồn cấp điện ngoài và các mạch ổn áp, có nhiệm vụ cung cấp nguồn nuôi ổn định cho các khối chức năng khác trên bo mạch.",
            },
            {
              id: "q2",
              question:
                "Đa số vi điều khiển hiện nay truyền hay nhận dữ liệu theo chuẩn kết nối nào?",
              options: [
                { id: "a", text: "USB" },
                { id: "b", text: "Wifi" },
                { id: "c", text: "UART" },
                { id: "d", text: "Bluetooth" },
              ],
              correctId: "c",
              explanation:
                "Đa số vi điều khiển hiện nay truyền hay nhận dữ liệu theo chuẩn kết nối UART, trong khi thiết bị bên ngoài như máy tính thường dùng USB hay wifi — khối truyền thông làm nhiệm vụ chuyển đổi giữa các chuẩn này.",
            },
            {
              id: "q3",
              question:
                "Thành phần nào trong giao diện IDE liệt kê các thông báo lỗi khi biên dịch mã nguồn?",
              options: [
                { id: "a", text: "Thanh công cụ" },
                { id: "b", text: "Cửa sổ lập trình" },
                { id: "c", text: "Cửa sổ thông báo" },
                { id: "d", text: "Bootloader" },
              ],
              correctId: "c",
              explanation:
                "Cửa sổ thông báo liệt kê tất cả các thông báo của chương trình biên dịch, ví dụ đoạn mã nguồn có lỗi hay không, lỗi gì, ở vị trí nào, và mã máy chiếm bao nhiêu không gian bộ nhớ.",
            },
          ]}
        />
      </div>

      <div className="mt-6 rounded-2xl border-2 border-[#211d35] bg-[#eef2ff] p-5 text-center shadow-[3px_3px_0px_#211d35]">
        <p className="text-sm leading-relaxed text-[#211d35]">
          Muốn thử lập trình một bo mạch Arduino thật ngay trên trình duyệt?
        </p>
        <Link
          href="/labs/lap-trinh-arduino"
          className="mt-3 inline-flex items-center gap-1.5 rounded-xl border-2 border-[#211d35] bg-[#4f46e5] px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0px_#211d35] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#211d35]"
        >
          Thử lập trình trực tiếp ở Phòng thực hành ảo: Lập trình Arduino
        </Link>
      </div>
    </article>
  );
}
