import Link from "next/link";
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

const ARDUINO_CODE = `// Khai báo các hằng số
const int sensorPin = A0; // Chân nối với điện trở quang
const int ledPin = 9;     // Chân nối với LED
// Khởi tạo các biến số
int sensorValue = 0;      // Giá trị đọc từ điện trở quang (ĐTQ)
int sensorMin = 1023;     // Giá trị khi ĐTQ được chiếu sáng yếu nhất
int sensorMax = 0;        // Giá trị khi ĐTQ được chiếu sáng mạnh nhất

void setup(){
  // Dùng LED trên bo để báo hiệu quá trình hiệu chuẩn điện trở quang
  pinMode(LED_BUILTIN, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  // Tiến hành thủ tục hiệu chuẩn ĐTQ trong 5s đầu tiên
  calib();
  // Đọc giá trị trên ĐTQ
  sensorValue = analogRead(sensorPin);
  // Ánh xạ giá trị đọc được sang dải giá trị đã hiệu chuẩn
  sensorValue = map(sensorValue, sensorMin, sensorMax, 255, 0);
  // Xử lí trường hợp giá trị ĐTQ nằm ngoài dải hiệu chuẩn
  sensorValue = constrain(sensorValue, 0, 255);
  // Xuất ra tín hiệu điều chế độ rộng xung để điều chỉnh độ sáng thích hợp cho LED
  analogWrite(ledPin, sensorValue);
  delay(50);
  Serial.println(sensorValue);
}

void calib() {
  // Báo hiệu bắt đầu hiệu chuẩn điện trở quang, bật sáng LED
  digitalWrite(LED_BUILTIN, HIGH);
  // Quá trình hiệu chuẩn diễn ra trong 5s, bao gồm 2 hành động:
  // - Che kín điện trở quang;
  // - Ngừng che, rọi trực tiếp đèn pin/flash vào điện trở quang
  while (millis() < 5000) {
    sensorValue = analogRead(sensorPin);
    // Ghi lại giá trị khi ĐTQ được chiếu sáng yếu nhất
    if (sensorValue > sensorMax) {
      sensorMax = sensorValue;
    }
    // Ghi lại giá trị khi ĐTQ được chiếu sáng mạnh nhất
    if (sensorValue < sensorMin) {
      sensorMin = sensorValue;
    }
    delay(50);
  }
  // Báo hiệu kết thúc quá trình hiệu chuẩn, tắt LED
  digitalWrite(LED_BUILTIN, LOW);
}`;

export function Bai26Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>
            Thiết kế, lắp ráp, kiểm tra được mạch điện tử ứng dụng dùng bo mạch lập trình vi điều
            khiển.
          </Bullet>
        </ul>
      </Callout>

      <SectionHeading>I — Mục đích, yêu cầu</SectionHeading>

      <SubHeading>1. Mục đích</SubHeading>
      <P>
        Giúp học sinh nắm vững nguyên lí thiết kế cũng như làm quen với các hoạt động lắp ráp và
        kiểm tra mạch điện tử ứng dụng bo mạch lập trình vi điều khiển để tự động điều chỉnh cường
        độ sáng của LED thích nghi với môi trường xung quanh.
      </P>

      <SubHeading>2. Yêu cầu</SubHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>
          Lắp ráp được mạch điện tử và lập trình được vi điều khiển để tự động tăng/giảm cường độ
          sáng của đèn tuỳ theo mức độ ánh sáng mạnh/yếu của môi trường.
        </Bullet>
        <Bullet>
          Kiểm tra được hoạt động của mạch điện thông qua đồng hồ vạn năng và môi trường lập trình
          tích hợp Arduino IDE.
        </Bullet>
      </ul>

      <figure className="mt-5 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-26-dien-tro-quang.jpg")}
          alt="Điện trở quang (photoresistor/LDR)"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Điện trở quang (photoresistor/LDR) loại GL5528 dùng để cảm biến ánh sáng môi trường.
          Nguồn: Wikimedia Commons (Retired electrician, CC0).
        </figcaption>
      </figure>

      <SubHeading>3. Sơ đồ mạch điện</SubHeading>
      <P>
        Giá trị điện áp qua điện trở quang R1 được đưa vào cổng tương tự A0, còn tín hiệu điều
        khiển LED D1 được xuất ra cổng số 9 của Arduino Uno. Mạch gồm điện trở quang R1, điện trở
        R3 = 10 kΩ tạo mạch phân áp cho R1, điện trở R2 = 220 Ω hạn dòng cho LED D1, sử dụng nguồn
        5 V.
      </P>
      <P>
        Mạch hoạt động dựa trên nguyên lí: giá trị điện áp đưa vào cổng A0 tỉ lệ với cường độ sáng
        trên R1 — khi bị chiếu sáng yếu, R1 tăng cao khiến điện áp vào cổng A0 thấp; ngược lại, khi
        bị chiếu sáng mạnh, R1 giảm đi làm điện áp vào cổng A0 tăng lên. Từ đó, ta có thể lập trình
        sao cho độ lớn của tín hiệu điều khiển xuất ra cổng số 9 tỉ lệ với giá trị đọc được trên
        cổng A0.
      </P>

      <SectionHeading>II — Chuẩn bị dụng cụ và vật liệu</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Máy tính cá nhân: 1 chiếc.</Bullet>
        <Bullet>Bo mạch Arduino Uno: 1 chiếc.</Bullet>
        <Bullet>Bo mạch thử: 1 chiếc.</Bullet>
        <Bullet>Điện trở quang: 1 chiếc.</Bullet>
        <Bullet>Điện trở 220 Ω: 1 chiếc.</Bullet>
        <Bullet>Điện trở 10 kΩ: 1 chiếc.</Bullet>
        <Bullet>LED: 1 chiếc.</Bullet>
        <Bullet>Dây nối: 1 m.</Bullet>
      </ul>

      <SectionHeading>III — Nội dung và quy trình thực hành</SectionHeading>

      <SubHeading>
        Bước 1: Lắp ráp linh kiện và kết nối bo mạch lập trình vi điều khiển với máy tính
      </SubHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="a">Lắp ráp các linh kiện lên bo mạch thử theo sơ đồ nguyên lí ở Hình 26.1.</Bullet>
        <Bullet label="b">
          Kết nối bo mạch Arduino Uno với máy tính qua cổng USB. Mở ứng dụng Arduino IDE trên máy
          tính và chọn phím chức năng &quot;Select board&quot; trên thanh công cụ của IDE để kiểm
          tra xem IDE có tự động nhận dạng được bo mạch Arduino Uno đang được nối với máy tính hay
          không. Nếu không, ta phải chọn &quot;Select Other Board and Port&quot; từ danh sách thả
          xuống để hướng dẫn máy tính nhận dạng bo mạch Arduino Uno một cách thủ công.
        </Bullet>
      </ul>

      <SubHeading>Bước 2: Lập trình cho vi điều khiển trên IDE theo mã nguồn mẫu</SubHeading>
      <P>
        Đoạn mã nguồn mẫu khai báo chân A0 cho điện trở quang và chân số 9 cho LED, có hàm{" "}
        <code>calib()</code> để hiệu chuẩn điện trở quang trong 5 giây đầu tiên (che kín rồi rọi
        đèn trực tiếp vào điện trở quang để xác định giá trị sáng nhất/tối nhất), và hàm{" "}
        <code>loop()</code> đọc giá trị cảm biến, ánh xạ (map) sang dải giá trị 0-255, giới hạn
        (constrain) trong khoảng hợp lệ, rồi xuất tín hiệu điều chế độ rộng xung (PWM) ra LED bằng{" "}
        <code>analogWrite</code>.
      </P>
      <pre className="mt-3 overflow-x-auto rounded-xl border-2 border-[#211d35] bg-[#1e1b2e] p-4 text-xs leading-relaxed text-[#e0e7ff]">
        <code>{ARDUINO_CODE}</code>
      </pre>
      <P>
        Gõ đoạn mã nguồn vào cửa sổ lập trình của Arduino IDE rồi thử biên dịch và nạp vào vi điều
        khiển. Rà soát kĩ đoạn mã nguồn cho đến khi: quá trình biên dịch và nạp chương trình vào vi
        điều khiển không bị báo lỗi; các giá trị hợp lí của biến <code>sensorValue</code> được hiển
        thị trên cửa sổ truyền thông.
      </P>

      <SubHeading>Bước 3: Kiểm tra, đánh giá hoạt động của mạch điện</SubHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="a">
          Biên dịch và nạp lại chương trình trên vào vi điều khiển. Hiệu chuẩn điện trở quang bằng
          cách che kín và rọi đèn theo hướng dẫn trong đoạn mã nguồn đã cho.
        </Bullet>
        <Bullet label="b">
          Đánh giá hoạt động của mạch điện so với yêu cầu cũng như các đề xuất cải tiến (nếu có).
        </Bullet>
      </ul>

      <div className="mt-6">
        <SequencePuzzle
          title="Sắp xếp đúng quy trình thực hành"
          instructions="Kéo hoặc bấm chọn từng thẻ để sắp xếp lại đúng thứ tự các bước thực hành mạch tự động điều chỉnh cường độ sáng của LED."
          items={[
            { id: "b1", label: "Lắp ráp các linh kiện lên bo mạch thử theo sơ đồ nguyên lí" },
            { id: "b2", label: "Kết nối bo mạch Arduino Uno với máy tính qua cổng USB" },
            { id: "b3", label: "Lập trình cho vi điều khiển trên IDE rồi nạp chương trình vào bo mạch" },
            { id: "b4", label: "Hiệu chuẩn điện trở quang và kiểm tra, đánh giá hoạt động của mạch điện" },
          ]}
        />
      </div>

      <div className="mt-6 rounded-2xl border-2 border-[#211d35] bg-[#eef2ff] p-5 text-center shadow-[3px_3px_0px_#211d35]">
        <p className="text-sm leading-relaxed text-[#211d35]">
          Muốn tự tay hiệu chuẩn và chạy đúng mã nguồn mẫu của bài này?
        </p>
        <Link
          href="/labs/lap-trinh-arduino"
          className="mt-3 inline-flex items-center gap-1.5 rounded-xl border-2 border-[#211d35] bg-[#4f46e5] px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0px_#211d35] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#211d35]"
        >
          Chạy mô phỏng ở Phòng thực hành ảo: Lập trình Arduino — mục &quot;Đèn tự động theo ánh sáng&quot;
        </Link>
      </div>

      <SectionHeading>IV — Tổng kết, đánh giá kết quả thực hành</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Học sinh hoàn thành báo cáo theo mẫu, thảo luận và tự đánh giá.</Bullet>
        <Bullet>
          Giáo viên đánh giá dựa trên quá trình theo dõi và chấm bài báo cáo của học sinh.
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="van-dung">
          Tìm hiểu, thiết kế một mạch tự động báo cháy ứng dụng bo mạch lập trình vi điều khiển.
        </Callout>
      </div>
    </article>
  );
}
