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

export function Bai24Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>Trình bày được khái niệm, phân loại và ứng dụng của vi điều khiển.</Bullet>
          <Bullet>Vẽ và giải thích được sơ đồ chức năng của vi điều khiển.</Bullet>
        </ul>
      </Callout>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Bên trong khoá cửa thông minh có một vi điều khiển. Theo em, vi điều khiển đóng vai trò
          gì trong khoá thông minh này?
        </Callout>
      </div>

      <figure className="mt-5 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-24-atmega328p.jpg")}
          alt="Chip vi điều khiển ATmega328P-PU"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Chip vi điều khiển ATmega328P-PU, loại 8-bit thường dùng trong các bo mạch lập trình.
          Nguồn: Wikimedia Commons (oomlout, CC BY-SA 2.0).
        </figcaption>
      </figure>

      <SectionHeading>I — Giới thiệu</SectionHeading>

      <SubHeading>1. Khái niệm về vi điều khiển</SubHeading>
      <P>
        Vi điều khiển được coi là một máy tính thu nhỏ trong một mạch tích hợp. So với các thành
        phần cơ bản của một máy tính cá nhân, bộ nhớ ROM, bộ xử lí trung tâm (CPU), bộ nhớ RAM và
        bộ điều khiển vào/ra đều được thu nhỏ vào trong vi điều khiển. Tuy nhiên, các thành phần
        như màn hình, bàn phím, con chuột, loa, ổ cứng hay bộ giao tiếp mạng của máy tính cá nhân
        thì không được thu nhỏ vào trong vi điều khiển.
      </P>
      <P>
        <strong>Vi điều khiển</strong> là một mạch tích hợp (IC) có thể lập trình để thực hiện các
        chức năng tính toán và điều khiển cho một mục đích sử dụng cụ thể.
      </P>
      <P>
        So với các IC thông thường, vi điều khiển cho phép triển khai các giải pháp linh hoạt hơn
        thông qua lập trình. Ví dụ, để thay đổi chu kì đếm của đèn LED điều khiển giao thông, ta sẽ
        phải thay IC mới nếu sử dụng IC đếm ngược thông thường, trong khi vẫn có thể tái sử dụng vi
        điều khiển cũ, chỉ cần viết và nạp lại chương trình.
      </P>
      <P>
        Khác với máy tính truyền thống có thể thực hiện nhiều nhiệm vụ khác nhau (soạn thảo văn
        bản, truy cập internet, nghe nhạc, xem phim,...), vi điều khiển được thiết kế tối giản cho
        một mục đích sử dụng cụ thể, chủ yếu đảm nhiệm chức năng đo lường và điều khiển trong một hệ
        thống.
      </P>

      <div className="mt-5 rounded-2xl border-2 border-[#211d35] bg-[#e0f2fe] p-4 shadow-[3px_3px_0px_#211d35] sm:p-5">
        <p className="text-sm font-extrabold text-[#211d35]">Thông tin bổ sung</p>
        <p className="mt-1.5 text-sm leading-relaxed text-[#211d35]">
          Vi điều khiển thường được tích hợp vào bên trong thiết bị chủ, khi đó chúng còn được gọi
          là các <strong>máy tính nhúng</strong>. Bên trong một thiết bị có thể tích hợp nhiều vi
          điều khiển khác nhau, ví dụ một chiếc ô tô hiện đại có thể sử dụng các vi điều khiển riêng
          để kiểm soát quá trình phun xăng vào động cơ, chống bó cứng phanh (ABS), điều hoà nhiệt
          độ,...
        </p>
      </div>

      <SubHeading>2. Ứng dụng của vi điều khiển</SubHeading>
      <P>
        Vi điều khiển có mặt trong hầu hết thiết bị hiện đại quanh ta, trong các lĩnh vực giao
        thông vận tải, y tế, sản xuất công nghiệp, nông nghiệp, thông tin liên lạc,... Cụ thể, vi
        điều khiển được sử dụng phổ biến trong:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Giao thông vận tải">
          các phương tiện giao thông (thiết bị phun xăng điện tử, thiết bị giám sát hành trình).
        </Bullet>
        <Bullet label="Y tế">
          nhiệt kế điện tử, máy đo huyết áp điện tử, máy siêu âm, máy chụp X-quang, máy chụp cộng
          hưởng từ.
        </Bullet>
        <Bullet label="Công nghiệp">
          máy công nghiệp (máy CNC, tay máy robot, dây chuyền sản xuất tự động).
        </Bullet>
        <Bullet label="Nông nghiệp">công cụ nông nghiệp (nhà màng, nhà kính, lò ấp trứng).</Bullet>
        <Bullet label="Viễn thông">
          thiết bị viễn thông (điện thoại di động, bộ thu phát wifi, trung tâm dữ liệu).
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="luyen-tap">
          Hãy chỉ ra một ứng dụng của vi điều khiển trong thiết bị điện gia dụng.
        </Callout>
      </div>

      <SubHeading>3. Phân loại vi điều khiển</SubHeading>
      <P>
        Có rất nhiều cách để phân loại vi điều khiển, thông thường người ta sử dụng hai cách phân
        loại chính sau đây:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Theo độ rộng dữ liệu">
          mà vi điều khiển có thể xử lí tính theo đơn vị bit, ví dụ: vi điều khiển 8 bit, vi điều
          khiển 16 bit, vi điều khiển 32 bit,...
        </Bullet>
        <Bullet label="Theo họ vi điều khiển">
          ví dụ vi điều khiển họ 8051, vi điều khiển họ PIC, vi điều khiển họ AVR,...
        </Bullet>
      </ul>

      <div className="mt-5 rounded-2xl border-2 border-[#211d35] bg-[#fef9c3] p-4 shadow-[3px_3px_0px_#211d35] sm:p-5">
        <p className="text-sm font-extrabold text-[#211d35]">Kết nối năng lực</p>
        <p className="mt-1.5 text-sm leading-relaxed text-[#211d35]">
          Một bo mạch Arduino Uno R3 sử dụng vi điều khiển ATmega328P. Hãy tìm hiểu xem vi điều
          khiển này thuộc loại nào theo hai cách phân loại phổ biến phía trên.
        </p>
      </div>

      <SectionHeading>II — Sơ đồ chức năng của vi điều khiển</SectionHeading>

      <SubHeading>1. Sơ đồ chức năng</SubHeading>
      <P>
        Hoạt động của một khoá thông minh minh hoạ rõ các khối chức năng cần thiết của vi điều
        khiển: cảm biến vân tay thu nhận dữ liệu, dữ liệu được tiếp nhận rồi đưa tới khối xử lí dữ
        liệu để so khớp với dữ liệu vân tay đã lưu, từ đó tạo ra tín hiệu ra điều khiển cơ cấu chấp
        hành (ví dụ mở khoá).
      </P>
      <P>
        Một vi điều khiển thường có cấu tạo gồm bốn khối chức năng cơ bản là: khối đầu vào, khối
        đầu ra, bộ xử lí trung tâm và bộ nhớ. Tín hiệu mang dữ liệu và thông tin trao đổi giữa các
        khối được truyền trên các đường bus theo sơ đồ: Đầu vào → Bộ xử lí trung tâm (trao đổi dữ
        liệu hai chiều với Bộ nhớ) → Đầu ra.
      </P>

      <SubHeading>2. Vai trò của các khối chức năng</SubHeading>
      <P>
        <strong>a) Bộ xử lí trung tâm</strong>
      </P>
      <P>
        Mọi thao tác tính toán và điều khiển của vi điều khiển đều được thực hiện tại bộ xử lí
        trung tâm (Central Processing Unit — CPU), vì thế vai trò của CPU trong vi điều khiển tương
        tự như não bộ đối với cơ thể người.
      </P>
      <P>
        Về cơ bản, các tính toán mà CPU đảm nhiệm gồm có các phép tính số học (cộng, trừ, nhân,
        chia,...) và logic (AND, OR, XOR, NOT,...); cũng như đọc dữ liệu từ bên ngoài vào CPU và
        chuyển dữ liệu từ CPU ra ngoài. Tất cả các hoạt động này phải được đồng bộ chính xác theo
        xung nhịp của một đồng hồ. Tần số xung càng cao thì tốc độ xử lí của CPU càng nhanh.
      </P>

      <P>
        <strong>b) Bộ nhớ</strong>
      </P>
      <P>
        Bộ nhớ dùng để lưu trữ mọi dữ liệu của vi điều khiển, bao gồm câu lệnh và số liệu. Dữ liệu
        trên bộ nhớ được tổ chức thành các đơn vị cơ bản (thường là theo byte), mỗi đơn vị được
        chứa trong một ô nhớ có địa chỉ cố định. Vi điều khiển thường được trang bị hai loại bộ nhớ:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Bộ nhớ chỉ đọc (ROM)">
          là loại bộ nhớ mà dữ liệu không bị mất đi khi vi điều khiển bị ngắt khỏi nguồn điện, do đó
          thường được dùng để lưu câu lệnh. Đa số các vi điều khiển hiện nay sử dụng loại ROM cho
          phép xoá và ghi lại dữ liệu bằng tín hiệu điện gọi là EEPROM.
        </Bullet>
        <Bullet label="Bộ nhớ truy cập ngẫu nhiên (RAM)">
          là loại bộ nhớ mà dữ liệu sẽ bị mất đi khi vi điều khiển bị tắt nguồn nuôi và thường được
          dùng để lưu các dữ liệu tạm thời. So với bộ nhớ ROM, tốc độ bộ nhớ RAM nhanh hơn đáng kể.
        </Bullet>
      </ul>

      <P>
        <strong>c) Khối đầu vào và khối đầu ra</strong>
      </P>
      <P>
        Hai khối chức năng đầu vào và đầu ra thường được gộp chung thành khối vào ra (I/O), đảm
        nhận nhiệm vụ ghép nối vi điều khiển với các thiết bị ngoại vi thông qua các cổng vào ra.
      </P>
      <P>
        Giống như bộ nhớ, mỗi cổng vào/ra cũng được gắn với một địa chỉ cố định. Thông thường, các
        cổng tại mỗi khối vào/ra lại được chia thành hai loại là cổng số và cổng tương tự để ghép
        nối với các thiết bị ngoại vi tương ứng.
      </P>

      <div className="mt-5">
        <Callout variant="luyen-tap">
          Một vi điều khiển được dùng để điều khiển một LED nhấp nháy theo chu kì thay đổi. Hãy cho
          biết LED cần được kết nối với cổng vào hay cổng ra của vi điều khiển.
        </Callout>
      </div>

      <div className="mt-5 rounded-2xl border-2 border-[#211d35] bg-[#e0f2fe] p-4 shadow-[3px_3px_0px_#211d35] sm:p-5">
        <p className="text-sm font-extrabold text-[#211d35]">Thông tin bổ sung</p>
        <p className="mt-1.5 text-sm leading-relaxed text-[#211d35]">
          Các khối chức năng được kết nối với nhau qua các đường bus, được chia thành ba loại sau:
        </p>
        <ul className="mt-2 space-y-2.5">
          <Bullet label="Bus dữ liệu">truyền tín hiệu mang dữ liệu và thông tin giữa các khối.</Bullet>
          <Bullet label="Bus địa chỉ">
            truyền tín hiệu mang địa chỉ mà CPU cần truy cập đến bộ nhớ hay I/O.
          </Bullet>
          <Bullet label="Bus điều khiển">
            truyền các tín hiệu mà CPU dùng để điều khiển bộ nhớ hay I/O, ví dụ tín hiệu cho các
            khối liên quan biết CPU muốn đọc hay ghi dữ liệu.
          </Bullet>
        </ul>
      </div>

      <div className="mt-6">
        <MatchGame
          title="Ghép khối chức năng với vai trò của nó"
          items={[
            {
              id: "cpu",
              left: "Bộ xử lí trung tâm (CPU)",
              right:
                "Thực hiện mọi thao tác tính toán và điều khiển của vi điều khiển, đóng vai trò tương tự não bộ đối với cơ thể người",
            },
            {
              id: "rom",
              left: "Bộ nhớ ROM",
              right:
                "Lưu trữ câu lệnh và dữ liệu không bị mất đi khi vi điều khiển bị ngắt khỏi nguồn điện",
            },
            {
              id: "ram",
              left: "Bộ nhớ RAM",
              right:
                "Lưu trữ dữ liệu tạm thời với tốc độ nhanh hơn ROM, nhưng dữ liệu sẽ mất khi tắt nguồn",
            },
            {
              id: "io",
              left: "Khối đầu vào và đầu ra (I/O)",
              right: "Ghép nối vi điều khiển với các thiết bị ngoại vi thông qua các cổng vào/ra",
            },
          ]}
        />
      </div>

      <SectionHeading>Luyện tập</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Hãy chỉ ra một ứng dụng của vi điều khiển trong thiết bị điện gia dụng.</Bullet>
        <Bullet>
          Một vi điều khiển được dùng để điều khiển một LED nhấp nháy theo chu kì thay đổi. Hãy cho
          biết LED cần được kết nối với cổng vào hay cổng ra của vi điều khiển.
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="van-dung">
          <ul className="space-y-1.5">
            <Bullet>
              Một vi điều khiển có CPU hoạt động ở tần số 1 MHz. Một xung nhịp của CPU có chu kì
              bao nhiêu giây?
            </Bullet>
            <Bullet>
              Biết vi điều khiển cần 100 xung nhịp để hoàn thành một câu lệnh, tính thời gian cần
              thiết để thực hiện câu lệnh.
            </Bullet>
            <Bullet>
              Biết vi điều khiển được lập trình để điều khiển bật và tắt LED thông qua hai câu lệnh
              khác nhau, tính tần số nhấp nháy tối đa của LED.
            </Bullet>
          </ul>
        </Callout>
      </div>
    </article>
  );
}
