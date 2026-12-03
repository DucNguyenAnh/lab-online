import Link from "next/link";
import { Callout } from "@/components/sites/lab-online/callout";
import { LogicGateExplorer } from "@/components/sites/lab-online/games/logic-gate-explorer";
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

function TruthTable({
  rows,
}: {
  rows: { inputs: [string, string] | [string]; output: string }[];
}) {
  const twoInputs = rows[0].inputs.length === 2;
  return (
    <div className="mt-3 overflow-hidden rounded-xl border-2 border-[#211d35]">
      <table className="w-full text-center text-xs font-bold">
        <thead>
          <tr className="bg-[#211d35] text-white">
            <th className="px-3 py-2">x₁</th>
            {twoInputs && <th className="px-3 py-2">x₂</th>}
            <th className="px-3 py-2">y</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-[#211d35]/10 bg-white">
              {row.inputs.map((v, j) => (
                <td key={j} className="px-3 py-2 text-[#211d35]">
                  {v}
                </td>
              ))}
              <td className="px-3 py-2 text-[#211d35]">{row.output}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Bai21Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>Vẽ được kí hiệu, trình bày được công dụng của một số cổng logic cơ bản.</Bullet>
          <Bullet>Nhận biết được một số cổng logic cơ bản.</Bullet>
        </ul>
      </Callout>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Quan sát hai mạch công tắc: mạch thứ nhất có hai công tắc K₁ và K₂ mắc song song điều
          khiển đèn Đ₁; mạch thứ hai có hai công tắc K₁ và K₂ mắc nối tiếp điều khiển đèn Đ₂. Hãy
          lập bảng các trạng thái đèn Đ₁ và Đ₂ (sáng/tối) khi các khoá K₁ và K₂ đóng/mở.
        </Callout>
      </div>

      <figure className="mt-5 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-21-ic-74hc595-dip.jpg")}
          alt="Các IC họ 74xx đóng gói DIP"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Các IC họ 74xx đóng gói DIP — cùng kiểu vỏ với các IC cổng logic 74LS32, 74LS08, 74LS04
          nhắc đến trong bài. Nguồn: Wikimedia Commons (oomlout, CC BY-SA 2.0).
        </figcaption>
      </figure>

      <SectionHeading>I — Tín hiệu số và các tham số đặc trưng</SectionHeading>

      <SubHeading>1. Khái niệm tín hiệu số</SubHeading>
      <P>
        Tín hiệu số là một chuỗi các tín hiệu rời rạc, có biên độ không đổi trong một khoảng thời
        gian nhất định.
      </P>
      <P>
        Tín hiệu số có đặc điểm: ít bị ảnh hưởng bởi nhiễu, dễ dàng khôi phục bằng cách sử dụng bộ
        lặp hoặc các bộ khuếch đại. Tín hiệu số được sử dụng phổ biến trong máy tính và các thiết
        bị kĩ thuật số, cho phép nhiều người dùng đồng thời, có thể nén, xử lí, mã hoá và bảo mật
        tốt hơn tín hiệu tương tự.
      </P>

      <SubHeading>2. Các tham số đặc trưng của tín hiệu số</SubHeading>
      <P>
        <strong>a) Bit và mức điện áp</strong>
      </P>
      <P>
        Trong tín hiệu số, bit (0 hoặc 1) thường được biểu diễn bằng một mức điện áp (ví dụ mức
        thấp 0 V cho bit 0 và mức cao 5 V cho bit 1).
      </P>
      <P>
        <strong>b) Tốc độ bit và khoảng bit</strong>
      </P>
      <P>
        Tốc độ bit là số bit trên 1 giây, kí hiệu là R, đơn vị là bit/giây (bit/s). Khoảng bit
        (nghịch đảo của tốc độ bit) là thời gian kéo dài của một bit, kí hiệu là T<sub>b</sub>,
        được tính theo công thức: T<sub>b</sub> = 1/R, đơn vị là giây.
      </P>

      <SectionHeading>II — Khái niệm cổng logic</SectionHeading>
      <P>
        Đại số logic được nhà toán học người Anh George Boole đề xuất vào năm 1847, đây là công cụ
        toán học được dùng trong hệ thống đếm nhị phân.
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet>
          Với đại số logic, các biến và các hàm chỉ nhận một trong hai giá trị 0 hoặc 1. Hai giá
          trị này biểu diễn hai trạng thái logic đúng hoặc sai, điện áp cao (V<sub>H</sub>) hoặc
          thấp (V<sub>L</sub>), công tắc đóng hoặc ngắt, có hoặc không có dòng điện chạy trong
          mạch,...
        </Bullet>
        <Bullet>
          Đại số logic có ba phép toán cơ bản là phép cộng logic, phép nhân logic và phép phủ
          định.
        </Bullet>
        <Bullet>
          Bảng chân lí: là bảng mô tả quan hệ giữa biến logic đầu ra với các biến logic đầu vào
          theo một hàm logic nào đó.
        </Bullet>
      </ul>
      <P>
        Cổng logic là một mạch điện thực hiện chức năng của một hàm logic (hàm Boole). Mỗi cổng
        logic thực hiện một phép toán đại số logic trên một hoặc nhiều lối vào để tạo ra một kết
        quả logic duy nhất ở đầu ra.
      </P>

      <SectionHeading>III — Một số cổng logic cơ bản</SectionHeading>

      <SubHeading>1. Cổng OR</SubHeading>
      <P>
        Hàm logic: <strong>y = x₁ + x₂</strong>
      </P>
      <TruthTable
        rows={[
          { inputs: ["0", "0"], output: "0" },
          { inputs: ["1", "0"], output: "1" },
          { inputs: ["0", "1"], output: "1" },
          { inputs: ["1", "1"], output: "1" },
        ]}
      />
      <P>
        Khi ít nhất một trong hai lối vào x₁ và x₂ bằng 1 thì lối ra y bằng 1. Còn khi cả hai lối
        vào bằng 0 thì lối ra bằng 0. Trên thực tế, khi chế tạo các cổng OR, người ta thường tích
        hợp nhiều cổng trên một IC. Ví dụ IC 74LS32 có 4 cổng OR.
      </P>
      <P>
        <strong>Công dụng:</strong> Cổng OR được sử dụng trong việc cộng logic hai hoặc nhiều tín
        hiệu đầu vào thành một tín hiệu đầu ra và tạo ra kết quả logic phức tạp từ các tín hiệu
        đơn giản như mạch cộng tín hiệu, mạch điều khiển đóng/ngắt,...
      </P>

      <SubHeading>2. Cổng AND</SubHeading>
      <P>
        Hàm logic: <strong>y = x₁.x₂</strong>
      </P>
      <TruthTable
        rows={[
          { inputs: ["0", "0"], output: "0" },
          { inputs: ["1", "0"], output: "0" },
          { inputs: ["0", "1"], output: "0" },
          { inputs: ["1", "1"], output: "1" },
        ]}
      />
      <P>
        Khi cả hai lối vào x₁ và x₂ bằng 1 thì lối ra bằng 1. Còn khi ít nhất một trong hai lối
        vào bằng 0 thì lối ra bằng 0. Trên thực tế, khi chế tạo các cổng AND, người ta tích hợp
        nhiều cổng trên một IC. Ví dụ IC 74LS08 có 4 cổng AND.
      </P>
      <P>
        <strong>Công dụng:</strong> Cổng AND được sử dụng trong việc nhân logic hai hoặc nhiều tín
        hiệu đầu vào thành một tín hiệu đầu ra và tạo ra kết quả logic phức tạp từ các tín hiệu đơn
        giản như mạch nhân tín hiệu, mạch điều khiển đóng/ngắt.
      </P>

      <SubHeading>3. Cổng NOT</SubHeading>
      <P>
        Hàm logic: <strong>y = x̄</strong>
      </P>
      <TruthTable rows={[{ inputs: ["0"], output: "1" }, { inputs: ["1"], output: "0" }]} />
      <P>
        Lối ra y luôn có trạng thái ngược (đảo) với lối vào x. Trên thực tế, khi chế tạo các cổng
        NOT, người ta tích hợp nhiều cổng trên một IC. Ví dụ IC 74LS04 có 6 cổng NOT.
      </P>
      <P>
        <strong>Công dụng:</strong> Cổng NOT thường được sử dụng để đảo ngược trạng thái tín hiệu
        đầu vào hoặc điều khiển các tín hiệu logic trong mạch điện tử, mạch cảm biến,...
      </P>

      <SubHeading>4. Cổng NOR</SubHeading>
      <P>
        Hàm logic: <strong>y = x₁ + x₂ (đảo)</strong>
      </P>
      <TruthTable
        rows={[
          { inputs: ["0", "0"], output: "1" },
          { inputs: ["1", "0"], output: "0" },
          { inputs: ["0", "1"], output: "0" },
          { inputs: ["1", "1"], output: "0" },
        ]}
      />
      <P>
        Cổng NOR có thể được thiết lập bằng cách mắc nối tiếp một cổng OR với một cổng NOT. Khi ít
        nhất một trong hai lối vào bằng 1 thì lối ra bằng 0. Còn khi cả hai lối vào bằng 0 thì lối
        ra bằng 1. Trên thực tế, người ta tích hợp nhiều cổng NOR trên một IC. Ví dụ IC 74LS02 có 4
        cổng NOR.
      </P>
      <P>
        <strong>Công dụng:</strong> Cổng NOR được sử dụng để đảo ngược trạng thái của mạch cộng
        logic hoặc điều khiển các tín hiệu logic trong mạch điện tử, mạch cảm biến,...
      </P>

      <SubHeading>5. Cổng NAND</SubHeading>
      <P>
        Hàm logic: <strong>y = x₁.x₂ (đảo)</strong>
      </P>
      <TruthTable
        rows={[
          { inputs: ["0", "0"], output: "1" },
          { inputs: ["1", "0"], output: "1" },
          { inputs: ["0", "1"], output: "1" },
          { inputs: ["1", "1"], output: "0" },
        ]}
      />
      <P>
        Cổng NAND có thể được tạo ra bằng cách mắc nối tiếp một cổng AND với một cổng NOT. Khi cả
        hai lối vào bằng 1 thì lối ra bằng 0. Còn khi ít nhất một trong hai lối vào bằng 0 thì lối
        ra bằng 1. Trên thực tế, người ta tích hợp nhiều cổng NAND trên một IC. Ví dụ IC 74LS00 có
        4 cổng NAND.
      </P>
      <P>
        <strong>Công dụng:</strong> Cổng NAND được sử dụng để đảo ngược trạng thái của mạch nhân
        logic hoặc điều khiển các tín hiệu logic trong mạch điện tử, mạch cảm biến,...
      </P>

      <div className="mt-6">
        <LogicGateExplorer />
      </div>

      <div className="mt-5 rounded-2xl border-2 border-[#211d35] bg-[#f1eefa] p-5 text-center shadow-[3px_3px_0px_#211d35]">
        <p className="text-sm font-bold text-[#211d35]">
          Muốn thực hành sâu hơn với các cổng logic?
        </p>
        <Link
          href="/labs/dien-tu-so"
          className="mt-3 inline-flex items-center gap-1.5 rounded-xl border-2 border-[#211d35] bg-[#4f46e5] px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0px_#211d35] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#211d35]"
        >
          Khám phá sâu hơn ở Phòng thực hành ảo: Điện tử số &amp; Cổng logic
        </Link>
      </div>

      <SectionHeading>Luyện tập</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Vẽ sơ đồ logic của hàm y = (x₁ + x₂) + x₃ sử dụng kí hiệu logic đã học.</Bullet>
        <Bullet>
          Quan sát sơ đồ hàm logic Y (gồm hai cổng NOT ở hai lối vào, nối tới một cổng OR) và viết
          hàm logic cùng bảng chân lí của hàm Y theo x₁ và x₂.
        </Bullet>
        <Bullet>
          Cho hàm logic y = Ā + BC. Hãy vẽ sơ đồ của hàm logic này sử dụng các cổng logic cơ bản đã
          học ở trên.
        </Bullet>
        <Bullet>
          Cho sơ đồ của hàm logic Y gồm các cổng AND, NOT, OR phối hợp theo ba lối vào A, B, C. Hãy
          xác định trạng thái lối ra của Y khi A = B = C = 0, và khi A = B = C = 1.
        </Bullet>
      </ul>
    </article>
  );
}
