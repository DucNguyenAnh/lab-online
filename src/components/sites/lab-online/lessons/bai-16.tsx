import { Callout } from "@/components/sites/lab-online/callout";
import { MiniQuiz } from "@/components/sites/lab-online/games/mini-quiz";
import { YoutubeEmbed } from "@/components/sites/lab-online/youtube-embed";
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

export function Bai16Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>
            Vẽ được kí hiệu, trình bày được công dụng và thông số kĩ thuật của linh kiện bán dẫn
            diode, transistor và IC.
          </Bullet>
          <Bullet>
            Nhận biết, đọc số liệu kĩ thuật, lựa chọn, kiểm tra được linh kiện bán dẫn diode,
            transistor và IC.
          </Bullet>
        </ul>
      </Callout>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Trong mạch lắp ráp trên bo mạch thử có các linh kiện: điện trở, tụ điện, diode, transistor
          và IC. Hãy cho biết linh kiện nào là diode, transistor và IC.
        </Callout>
      </div>

      <figure className="mt-5 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-16-ic-dip.jpg")}
          alt="Các IC đóng gói dạng DIP"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Các IC đóng gói dạng DIP (74HC595). Nguồn: Wikimedia Commons (snazzyguy/Bomazi, CC
          BY-SA 2.0).
        </figcaption>
      </figure>

      <YoutubeEmbed
        videoId="aJ23Owvgdyc"
        title="Diode hoạt động như thế nào?"
        caption="Diode hoạt động như thế nào? — cấu tạo, nguyên lí và ứng dụng (kênh Tri Thức Nhân Loại)."
      />

      <SectionHeading>I — Diode</SectionHeading>

      <SubHeading>1. Công dụng</SubHeading>
      <P>
        Diode có công dụng cho dòng điện đi qua theo một chiều nhất định. Do vậy, diode thường được
        sử dụng để biến đổi dòng điện xoay chiều thành dòng điện một chiều. Ngoài ra diode còn sử
        dụng để ổn áp,...
      </P>

      <SubHeading>2. Hình dạng và kí hiệu</SubHeading>
      <P>
        Diode là một linh kiện được tạo thành từ hai lớp vật liệu bán dẫn P, N. Lớp bán dẫn P mang
        điện tích dương được nối với cực anode (A), lớp bán dẫn N mang điện tích âm được nối với
        cực cathode (K).
      </P>
      <P>
        Khi được phân cực thuận (U<sub>AK</sub> &gt; 0) thì diode dẫn, cho dòng điện đi theo chiều
        thuận từ A đến K. Diode dẫn hoàn toàn khi U<sub>AK</sub> &gt; U<sub>F</sub> (U<sub>F</sub>{" "}
        là điện áp ngưỡng. Với diode Si, U<sub>F</sub> có giá trị trong khoảng từ 0,6 V đến 0,8 V).
        Ngược lại, khi được phân cực ngược (U<sub>AK</sub> &lt; 0) thì diode không cho dòng điện đi
        qua.
      </P>
      <P>Hai loại diode cơ bản: diode thường (diode chỉnh lưu) và diode ổn áp.</P>

      <SubHeading>3. Thông số kĩ thuật</SubHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Dòng định mức (Iđm)">
          là trị số dòng điện lớn nhất cho phép chạy qua diode mà vẫn đảm bảo an toàn.
        </Bullet>
        <Bullet label="Điện áp ngược lớn nhất (UnMax)">
          là trị số điện áp lớn nhất cho phép đặt lên hai cực của diode mà vẫn đảm bảo an toàn,
          diode không bị đánh thủng.
        </Bullet>
      </ul>
      <P>
        Diode có nhiều loại với các số liệu kĩ thuật khác nhau. Để đọc và hiểu được các số liệu kĩ
        thuật này, ta cần tra cứu theo bảng dữ liệu (datasheet) cung cấp bởi nhà sản xuất.
      </P>

      <p className="mt-6 text-xs font-bold text-[#5b5568]">
        Bảng 16.2. Thông số kĩ thuật của diode
      </p>
      <div className="mt-3 overflow-hidden rounded-xl border-2 border-[#211d35]">
        <table className="w-full text-center text-xs font-bold">
          <thead>
            <tr className="bg-[#211d35] text-white">
              <th className="px-3 py-2">Thứ tự</th>
              <th className="px-3 py-2">Kí hiệu diode</th>
              <th className="px-3 py-2">UnMax (V)</th>
              <th className="px-3 py-2">Iđm (A)</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["1", "1N5400", "50", "3"],
              ["2", "1N5402", "200", "3"],
              ["3", "1N4002G", "100", "1"],
            ].map(([stt, name, u, i]) => (
              <tr key={name} className="border-t border-[#211d35]/10 bg-white">
                <td className="px-3 py-2 text-[#211d35]">{stt}</td>
                <td className="px-3 py-2 text-[#211d35]">{name}</td>
                <td className="px-3 py-2 text-[#211d35]">{u}</td>
                <td className="px-3 py-2 text-[#211d35]">{i}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5">
        <Callout variant="luyen-tap">
          Đọc và cho biết ý nghĩa của các thông số kĩ thuật tương ứng với ba diode trong Bảng 16.2.
        </Callout>
      </div>

      <YoutubeEmbed
        videoId="5M6wclkmJ28"
        title="Transistor hoạt động như thế nào?"
        caption="Transistor hoạt động như thế nào? — cấu tạo, nguyên lí của bóng bán dẫn (kênh Tri Thức Nhân Loại)."
      />

      <SectionHeading>II — Transistor lưỡng cực</SectionHeading>

      <SubHeading>1. Công dụng</SubHeading>
      <P>
        Transistor lưỡng cực thường được sử dụng để thực hiện các chức năng như khuếch đại tín
        hiệu, chuyển mạch điện tử với hai trạng thái đóng và mở (ON/OFF).
      </P>

      <SubHeading>2. Hình dạng và kí hiệu</SubHeading>
      <P>
        Transistor lưỡng cực có cấu tạo gồm ba lớp vật liệu bán dẫn tương ứng với đầu ra là ba cực:
        Base (B), Collector (C) và Emitter (E). Có hai loại transistor lưỡng cực là NPN và PNP.
      </P>
      <P>
        Hoạt động của transistor lưỡng cực phụ thuộc vào trạng thái phân cực của lớp tiếp giáp (B-E)
        giữa cực B và E, lớp tiếp giáp (B-C) giữa cực B và C. Cụ thể, transistor loại NPN dẫn dòng
        khi U<sub>BE</sub> &gt; U<sub>F</sub> và U<sub>CE</sub> &gt; 0; transistor loại PNP dẫn dòng
        khi U<sub>BE</sub> &lt; −U<sub>F</sub> và U<sub>CE</sub> &lt; 0, trong đó U<sub>F</sub> là
        điện áp ngưỡng. Tuỳ theo vật liệu chế tạo transistor, U<sub>F</sub> có giá trị từ 0,3 V đến
        0,7 V.
      </P>

      <SubHeading>3. Thông số kĩ thuật</SubHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Điện áp định mức collector – emitter (UCEO)">
          là điện áp lớn nhất cho phép đặt lên hai cực C và E để transistor có thể làm việc mà
          không bị đánh hỏng.
        </Bullet>
        <Bullet label="Điện áp định mức base – emitter (UBEO)">
          là điện áp lớn nhất cho phép đặt vào hai cực B và E để transistor có thể làm việc mà không
          bị đánh hỏng.
        </Bullet>
        <Bullet label="Dòng điện collector định mức (IC)">
          là dòng điện collector lớn nhất cho phép chạy qua transistor.
        </Bullet>
        <Bullet label="Dòng điện base định mức (IB)">
          là dòng điện base lớn nhất cho phép chạy qua transistor.
        </Bullet>
        <Bullet label="Hệ số khuếch đại dòng (β)">
          là tỉ số giữa dòng điện I<sub>C</sub> và I<sub>B</sub> của transistor.
        </Bullet>
      </ul>
      <P>
        Trên thực tế, transistor do Nhật Bản sản xuất được sử dụng rộng rãi. Kí hiệu tên của
        transistor này thường có dạng: Axxxx, Bxxxx, Cxxxx và Dxxxx. Ví dụ: A564, B733, C828, D1555.
        Trong đó, &quot;A&quot; và &quot;B&quot; là kí hiệu dùng cho transistor PNP, &quot;C&quot; và &quot;D&quot; là kí
        hiệu dùng cho transistor NPN.
      </P>

      <div className="mt-5">
        <Callout variant="luyen-tap">
          Trên thân của ba linh kiện transistor khác nhau ghi các kí hiệu: C945, A1015, C1815. Em
          hãy cho biết tên của nước sản xuất và phân loại (NPN hay PNP) các transistor này.
        </Callout>
      </div>

      <SectionHeading>III — Mạch tích hợp IC</SectionHeading>

      <SubHeading>1. Công dụng</SubHeading>
      <P>
        IC là tên viết tắt tiếng Anh của thuật ngữ mạch tích hợp (Integrated Circuit). IC được chế
        tạo bằng các công nghệ đặc biệt với độ chính xác cao, trong đó tích hợp một lượng lớn các
        linh kiện điện tử siêu nhỏ.
      </P>
      <P>
        IC có nhiều công dụng và được ứng dụng rộng rãi trong hầu hết các thiết bị điện tử của đời
        sống. Trong mạch điện tử, IC có thể thực hiện các chức năng như: khuếch đại, tạo dao động,
        bộ nhớ máy tính, vi xử lí,... IC với các đặc điểm: kích thước nhỏ gọn, giá thành rẻ đã góp
        phần quan trọng nhằm làm giảm kích thước và giá thành đồng thời cũng làm tăng hiệu năng và
        độ chính xác trong xử lí của các thiết bị điện tử.
      </P>

      <SubHeading>2. Nhận biết và phân loại</SubHeading>
      <P>
        Mỗi IC có kí hiệu và các chân (pin) khác nhau. Khi sử dụng IC cần tra cứu sổ tay và các tài
        liệu kĩ thuật đi kèm tương ứng để hiểu rõ về đặc điểm của từng chân IC, chức năng và thông
        số kĩ thuật chung của mỗi IC. Thông thường, các chân của IC được bố trí theo kiểu hình răng
        lược có một hàng chân hoặc kiểu chân rết có hai hàng chân.
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="IC có một hàng chân">
          nhìn theo mặt bên phải, tức là mặt có ghi các chữ số kí hiệu của IC, ta đếm từ số 1 đến số
          cuối theo chiều từ trái sang phải.
        </Bullet>
        <Bullet label="IC có hai hàng chân">
          nhìn từ trên xuống, đếm từ số 1 đến số cuối theo chiều ngược kim đồng hồ, bắt đầu từ bên
          có đánh dấu trên thân của IC.
        </Bullet>
      </ul>
      <P>
        IC có thể được phân loại dựa trên nhiều tiêu chí khác nhau. Ở đây, ta phân loại IC theo ba
        tiêu chí cơ bản như sau:
      </P>
      <P>
        <strong>Phân loại dựa theo mật độ tích hợp:</strong>
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="SSI">Mật độ tích hợp nhỏ, chỉ loại IC chứa vài chục transistor.</Bullet>
        <Bullet label="MSI">Mật độ tích hợp trung bình, chỉ loại IC chứa vài trăm transistor.</Bullet>
        <Bullet label="LSI">Mật độ tích hợp lớn, chỉ loại IC chứa hàng nghìn transistor.</Bullet>
        <Bullet label="VLSI">
          Mật độ tích hợp rất lớn, chỉ loại IC có hàng trăm ngàn đến vài tỉ transistor.
        </Bullet>
      </ul>
      <P>
        <strong>Phân loại theo đặc điểm tín hiệu xử lí:</strong>
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="IC tương tự">
          Làm việc với tín hiệu tương tự, điển hình là các IC tuyến tính, IC công suất và IC cao
          tần.
        </Bullet>
        <Bullet label="IC số">
          Làm việc với tín hiệu số. IC số được thiết kế với phần tử cơ bản là cổng logic, mạch logic
          tổ hợp.
        </Bullet>
        <Bullet label="IC kết hợp tương tự và số">
          IC này gồm các khối có khả năng xử lí và làm việc với cả tín hiệu tương tự và tín hiệu số.
        </Bullet>
      </ul>
      <P>
        <strong>Phân loại theo công dụng:</strong>
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet>
          IC sử dụng trong các bộ xử lí trung tâm (CPU), bộ vi xử lí, vi điều khiển và bộ nhớ máy
          tính.
        </Bullet>
        <Bullet>
          IC sử dụng trong các thiết bị cảm biến như: cảm biến nhiệt, cảm biến ánh sáng, cảm biến áp
          suất,...
        </Bullet>
        <Bullet>IC dùng trong các mạch xử lí dòng điện và điện áp lớn (IC công suất).</Bullet>
      </ul>

      <SectionHeading>IV — Thực hành: Đo và kiểm tra linh kiện</SectionHeading>
      <P>
        Dùng đồng hồ vạn năng để đo và kiểm tra diode, transistor và IC còn hoạt động tốt hay không,
        theo các quy trình sau:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Đo và kiểm tra diode">
          Chuyển đồng hồ vạn năng về chế độ đo diode; chạm que đen vào cực cathode (K), que đỏ vào
          cực anode (A). Nếu giá trị hiển thị nằm trong dải 0,3 V đến 0,8 V thì diode hoạt động tốt;
          nếu giá trị là 0 V hoặc hiển thị kí tự đặc biệt &quot;OL&quot; thì diode đã bị hỏng.
        </Bullet>
        <Bullet label="Đo và kiểm tra transistor">
          Chuyển đồng hồ về chế độ đo diode, dùng datasheet để xác định đúng chân B, C, E và loại
          transistor; sau đó đo tương tự giữa chân B-E rồi B-C. Nếu cả hai lần đo đều cho giá trị từ
          0,3 V đến 0,8 V thì transistor hoạt động tốt.
        </Bullet>
        <Bullet label="Đo và kiểm tra IC">
          Chuyển đồng hồ vạn năng về chế độ đo thông mạch, chạm lần lượt que đỏ và que đen vào các
          chân (pin) nằm trên mỗi cạnh của IC. Nếu đồng hồ phát ra tiếng &quot;bíp&quot; thì đó là dấu hiệu
          cho thấy IC bị ngắn mạch, cần thay thế vì IC có thể đã bị hỏng.
        </Bullet>
      </ul>

      <div className="mt-6">
        <MiniQuiz
          title="Kiểm tra nhanh: Diode, transistor, IC"
          questions={[
            {
              id: "q1",
              question:
                "Khi dùng đồng hồ vạn năng ở chế độ đo diode (que đen vào K, que đỏ vào A), giá trị hiển thị là 0,55 V. Diode này đang ở trạng thái nào?",
              options: [
                { id: "a", text: "Diode đã bị hỏng" },
                { id: "b", text: "Diode hoạt động tốt" },
                { id: "c", text: "Diode bị ngắn mạch" },
                { id: "d", text: "Không xác định được" },
              ],
              correctId: "b",
              explanation:
                "Nếu giá trị hiển thị nằm trong dải 0,3 V đến 0,8 V thì có nghĩa diode hoạt động tốt. Giá trị 0 V hoặc kí tự 'OL' mới cho thấy diode đã hỏng.",
            },
            {
              id: "q2",
              question: "Transistor lưỡng cực loại NPN dẫn dòng khi nào?",
              options: [
                { id: "a", text: "Khi UBE > UF và UCE > 0" },
                { id: "b", text: "Khi UBE < −UF và UCE < 0" },
                { id: "c", text: "Khi UCE = 0 bất kể UBE" },
                { id: "d", text: "Khi UBE = 0" },
              ],
              correctId: "a",
              explanation:
                "Transistor loại NPN dẫn dòng khi UBE > UF và UCE > 0; ngược lại, loại PNP dẫn dòng khi UBE < −UF và UCE < 0.",
            },
            {
              id: "q3",
              question: "Một IC chỉ chứa khoảng vài nghìn transistor thuộc loại mật độ tích hợp nào?",
              options: [
                { id: "a", text: "SSI" },
                { id: "b", text: "MSI" },
                { id: "c", text: "LSI" },
                { id: "d", text: "VLSI" },
              ],
              correctId: "c",
              explanation:
                "LSI (mật độ tích hợp lớn) là loại IC chứa hàng nghìn transistor. SSI chứa vài chục, MSI chứa vài trăm, còn VLSI chứa từ hàng trăm ngàn đến vài tỉ transistor.",
            },
          ]}
        />
      </div>

      <SectionHeading>Luyện tập</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>
          Đọc và cho biết ý nghĩa của các thông số kĩ thuật tương ứng với ba diode trong Bảng 16.2.
        </Bullet>
        <Bullet>
          Trên thân của ba linh kiện transistor khác nhau ghi các kí hiệu: C945, A1015, C1815. Em
          hãy cho biết tên của nước sản xuất và phân loại (NPN hay PNP) các transistor này.
        </Bullet>
      </ul>
    </article>
  );
}
