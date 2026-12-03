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

export function Bai22Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>Trình bày được một số mạch xử lí tín hiệu trong điện tử số.</Bullet>
        </ul>
      </Callout>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Quan sát sơ đồ bộ so sánh hai số nhị phân A và B (1 bit) với ba lối ra: Y₁ (A &lt; B), Y
          (A = B), Y₂ (A &gt; B). Khi so sánh hai số nhị phân A và B (1 bit) thì có những khả năng
          nào xảy ra?
        </Callout>
      </div>

      <figure className="mt-5 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-22-breadboard-counter.jpg")}
          alt="Mạch đếm nhị phân lắp trên breadboard"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Mạch đếm nhị phân lắp trên breadboard, hiển thị kết quả qua đèn LED 7 đoạn. Nguồn:
          Wikimedia Commons (Fulladder, public domain).
        </figcaption>
      </figure>

      <SectionHeading>I — Mạch logic tổ hợp</SectionHeading>

      <SubHeading>1. Khái niệm mạch logic tổ hợp</SubHeading>
      <P>
        Mạch logic tổ hợp là mạch được tạo thành từ các cổng logic cơ bản, trạng thái lối ra của
        mạch tại một thời điểm bất kì chỉ phụ thuộc vào tổ hợp các trạng thái logic ở lối vào tại
        thời điểm hiện tại mà không phụ thuộc vào trạng thái lối ra ở thời điểm trước đó (trạng
        thái quá khứ).
      </P>
      <P>Các mạch logic tổ hợp bao gồm:</P>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Các mạch số học (cộng, trừ,...).</Bullet>
        <Bullet>Các bộ hợp kênh, phân kênh.</Bullet>
        <Bullet>Các bộ mã hoá, giải mã.</Bullet>
        <Bullet>Các mạch so sánh.</Bullet>
        <Bullet>Các bộ khoá, điều khiển logic,...</Bullet>
      </ul>

      <SubHeading>2. Mạch so sánh hai số</SubHeading>
      <P>
        Mạch so sánh thực hiện chức năng so sánh hai số A và B (1 bit), trong đó:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Nếu A = B thì lối ra C = 1.</Bullet>
        <Bullet>Nếu A ≠ B thì lối ra C = 0.</Bullet>
      </ul>

      <p className="mt-6 text-xs font-bold text-[#5b5568]">Bảng 22.1. Bảng chân lí của mạch so sánh</p>
      <div className="mt-3 overflow-hidden rounded-xl border-2 border-[#211d35]">
        <table className="w-full text-center text-xs font-bold">
          <thead>
            <tr className="bg-[#211d35] text-white">
              <th className="px-3 py-2">A</th>
              <th className="px-3 py-2">B</th>
              <th className="px-3 py-2">C</th>
              <th className="px-3 py-2">Kết luận</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["0", "0", "1", "A = B"],
              ["0", "1", "0", "A ≠ B"],
              ["1", "0", "0", "A ≠ B"],
              ["1", "1", "1", "A = B"],
            ].map((row, i) => (
              <tr key={i} className="border-t border-[#211d35]/10 bg-white">
                {row.map((cell, j) => (
                  <td key={j} className="px-3 py-2 text-[#211d35]">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <P>
        Từ bảng chân lí với các hàng C có giá trị bằng 1, ta viết được phương trình logic:{" "}
        <strong>C = Ā·B̄ + A·B</strong>.
      </P>
      <P>
        Từ phương trình logic ta thấy mạch sử dụng hai cổng NOT, hai cổng AND và một cổng OR để
        tạo thành mạch so sánh hai số bằng nhau.
      </P>

      <SectionHeading>II — Mạch dãy</SectionHeading>

      <SubHeading>1. Khái niệm mạch dãy</SubHeading>
      <P>
        Mạch dãy là mạch được tạo thành từ các cổng logic cơ bản, trạng thái lối ra của mạch không
        chỉ phụ thuộc vào tổ hợp các trạng thái lối vào ở thời điểm hiện tại mà còn phụ thuộc vào
        trạng thái logic ở lối ra của nó tại thời điểm trước đó (trạng thái quá khứ).
      </P>
      <P>Các mạch dãy bao gồm:</P>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Các phần tử nhớ.</Bullet>
        <Bullet>Các Flip-Flop (Trigger).</Bullet>
        <Bullet>Các bộ đếm.</Bullet>
        <Bullet>Các bộ ghi dịch.</Bullet>
        <Bullet>Các bộ chia tần.</Bullet>
      </ul>

      <SubHeading>2. Mạch đếm</SubHeading>

      <P>
        <strong>a) Flip-Flop (FF hay còn gọi là trigger)</strong>
      </P>
      <P>
        Flip-Flop là một phần tử nhớ có hai trạng thái cân bằng ổn định tương ứng với hai trạng
        thái logic 0 và 1. Dưới tác dụng của các tín hiệu điều khiển ở lối vào, FF có thể chuyển về
        một trong hai trạng thái cân bằng và giữ nguyên trạng thái đó chừng nào chưa có tín hiệu
        điều khiển tác động vào. Trạng thái tiếp theo của FF không chỉ phụ thuộc vào tín hiệu ở lối
        vào mà còn phụ thuộc vào cả trạng thái lối ra ở thời điểm hiện tại của nó.
      </P>
      <P>
        Trên thực tế, có nhiều loại FF như RS, JK, T, D,... Tuy nhiên, trong bài học này chúng ta sẽ
        sử dụng Flip-Flop D gồm:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Lối vào dữ liệu D.</Bullet>
        <Bullet>Lối vào xung CLK.</Bullet>
        <Bullet>2 lối ra Q và Q̄ (có trạng thái ngược nhau).</Bullet>
      </ul>

      <p className="mt-6 text-xs font-bold text-[#5b5568]">Bảng 22.2. Bảng chân lí của Flip-Flop D</p>
      <div className="mt-3 overflow-hidden rounded-xl border-2 border-[#211d35]">
        <table className="w-full text-center text-xs font-bold">
          <thead>
            <tr className="bg-[#211d35] text-white">
              <th className="px-3 py-2">CLK</th>
              <th className="px-3 py-2">D</th>
              <th className="px-3 py-2">Q</th>
              <th className="px-3 py-2">Q̄</th>
              <th className="px-3 py-2">Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["↓", "X", "Q", "Q̄", "Không thay đổi"],
              ["↑", "0", "0", "1", "Xoá"],
              ["↑", "1", "1", "0", "Đặt"],
            ].map((row, i) => (
              <tr key={i} className="border-t border-[#211d35]/10 bg-white">
                {row.map((cell, j) => (
                  <td key={j} className="px-3 py-2 text-[#211d35]">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <P>
        Ví dụ: Kí hiệu, sơ đồ chân và IC HD7474 tích hợp hai Flip-Flop D được sử dụng phổ biến trên
        thực tế.
      </P>

      <P>
        <strong>b) Mạch đếm nhị phân hai bit sử dụng Flip-Flop D</strong>
      </P>
      <P>
        Mạch đếm nhị phân là thành phần cơ bản của hệ thống số, dùng để đếm số xung, chia tần số,
        tạo xung thời gian làm các xung đồng hồ dùng trong máy tính và thiết bị thông tin.
      </P>
      <P>
        Mạch đếm nhị phân hai bit là mạch đếm nhị phân nối tiếp (lối ra của FF trước đưa vào lối
        vào CLK của FF sau), thực hiện đếm tiến. Xung đồng hồ được đưa vào lối vào CLK của FF0 làm
        chuyển trạng thái của FF0, lối ra Q̄ của FF0 lại được đưa tới lối vào CLK của FF1 làm chuyển
        trạng thái của FF1.
      </P>
      <P>
        Mạch thực hiện đếm từ 0 đến 3, khi xung thứ tư tác dụng, mạch trở lại trạng thái ban đầu,
        tiếp tục một chu trình đếm mới.
      </P>

      <p className="mt-6 text-xs font-bold text-[#5b5568]">
        Bảng 22.3. Bảng chân lí của bộ đếm nhị phân 2 bit
      </p>
      <div className="mt-3 overflow-hidden rounded-xl border-2 border-[#211d35]">
        <table className="w-full text-center text-xs font-bold">
          <thead>
            <tr className="bg-[#211d35] text-white">
              <th className="px-3 py-2">Xung vào</th>
              <th className="px-3 py-2">Q₁</th>
              <th className="px-3 py-2">Q₀</th>
              <th className="px-3 py-2">Giá trị thập phân</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Xung xoá", "0", "0", "0"],
              ["Xung 1", "0", "1", "1"],
              ["Xung 2", "1", "0", "2"],
              ["Xung 3", "1", "1", "3"],
            ].map((row, i) => (
              <tr key={i} className="border-t border-[#211d35]/10 bg-white">
                {row.map((cell, j) => (
                  <td key={j} className="px-3 py-2 text-[#211d35]">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5 rounded-2xl border-2 border-[#211d35] bg-[#e0f2fe] p-5 shadow-[3px_3px_0px_#211d35]">
        <p className="text-sm font-extrabold text-[#211d35]">
          Thông tin bổ sung — Phương pháp thiết kế các mạch logic tổ hợp
        </p>
        <P>
          Với một mạch logic tổ hợp bất kì, nếu cho trước chức năng, ta đều có thể thiết kế và thực
          hiện được. Các bước tiến hành như sau:
        </P>
        <ul className="mt-2 space-y-2.5">
          <Bullet>1) Từ yêu cầu chức năng, ta lập bảng chân lí của hàm.</Bullet>
          <Bullet>2) Từ bảng chân lí, ta suy ra phương trình/hàm logic.</Bullet>
          <Bullet>3) Tối giản (rút gọn) hàm logic.</Bullet>
          <Bullet>4) Từ hàm logic, vẽ mạch sử dụng các phần tử logic cơ bản.</Bullet>
        </ul>
      </div>

      <div className="mt-6">
        <SequencePuzzle
          title="Sắp xếp đúng quy trình thiết kế mạch logic tổ hợp"
          instructions="Hãy kéo hoặc bấm để sắp xếp 4 bước thiết kế một mạch logic tổ hợp bất kì theo đúng thứ tự."
          items={[
            { id: "s1", label: "Lập bảng chân lí của hàm từ yêu cầu chức năng" },
            { id: "s2", label: "Suy ra phương trình (hàm) logic từ bảng chân lí" },
            { id: "s3", label: "Tối giản (rút gọn) hàm logic" },
            { id: "s4", label: "Vẽ mạch sử dụng các phần tử logic cơ bản" },
          ]}
        />
      </div>

      <SectionHeading>Luyện tập</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>
          Xây dựng bộ đếm nhị phân ba bit sử dụng Flip-Flop D. Vẽ mạch, giải thích nguyên lí hoạt
          động, lập bảng chân lí và trình bày giản đồ thời gian của bộ đếm.
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="van-dung">
          Em hãy tìm hiểu trong gia đình, cộng đồng và cho biết mạch so sánh, mạch đếm được sử dụng
          ở những sản phẩm, hệ thống kĩ thuật nào?
        </Callout>
      </div>
    </article>
  );
}
