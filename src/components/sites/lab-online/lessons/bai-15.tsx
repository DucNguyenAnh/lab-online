import { Callout } from "@/components/sites/lab-online/callout";
import { ResistorColorCode } from "@/components/sites/lab-online/games/resistor-color-code";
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

export function Bai15Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>
            Vẽ được kí hiệu, trình bày được công dụng và thông số kĩ thuật của linh kiện điện tử:
            điện trở, tụ điện, cuộn cảm.
          </Bullet>
          <Bullet>
            Nhận biết, đọc số liệu kĩ thuật, lựa chọn, kiểm tra được linh kiện điện tử: điện trở, tụ
            điện, cuộn cảm.
          </Bullet>
        </ul>
      </Callout>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Quan sát và cho biết bảng mạch trong Hình 15.1 sử dụng những linh kiện điện tử gì?
        </Callout>
      </div>

      <figure className="mt-5 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-15-ma-mau-dien-tro.jpg")}
          alt="Các điện trở với vạch màu khác nhau"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Các điện trở với vạch màu khác nhau dùng để minh hoạ cách đọc mã màu. Nguồn: Wikimedia
          Commons (Omegatron, CC BY-SA 3.0).
        </figcaption>
      </figure>

      <YoutubeEmbed
        videoId="kCp10v03Vso"
        title="Điện trở, tụ điện, cuộn cảm — cấu tạo và công dụng"
        caption="Điện trở, tụ điện, cuộn cảm — cấu tạo và công dụng của ba linh kiện thụ động cơ bản (kênh Hoàng Tùng)."
      />

      <SectionHeading>I — Điện trở</SectionHeading>

      <SubHeading>1. Công dụng</SubHeading>
      <P>
        Điện trở được sử dụng để hạn chế hoặc điều chỉnh dòng điện và phân chia điện áp trong các
        mạch điện, điện tử.
      </P>

      <SubHeading>2. Hình dạng và kí hiệu</SubHeading>
      <P>Một số loại điện trở thông dụng (Bảng 15.1):</P>
      <div className="mt-3 overflow-hidden rounded-xl border-2 border-[#211d35]">
        <table className="w-full text-left text-xs font-bold">
          <thead>
            <tr className="bg-[#211d35] text-white">
              <th className="px-3 py-2">Tên gọi</th>
              <th className="px-3 py-2">Đặc điểm kí hiệu</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Điện trở cố định", "Hình chữ nhật dẹt (châu Âu) hoặc đường gấp khúc hình zích zắc (Mỹ)."],
              ["Biến trở", "Kí hiệu điện trở cố định có thêm mũi tên chéo đi qua, biểu thị giá trị thay đổi được."],
              ["Điện trở nhiệt", "Kí hiệu điện trở có thêm một gạch chéo kèm chữ t° (thay đổi theo nhiệt độ)."],
              ["Điện trở quang", "Kí hiệu điện trở có thêm hai mũi tên chỉ vào, biểu thị thay đổi theo ánh sáng."],
            ].map(([name, desc]) => (
              <tr key={name} className="border-t border-[#211d35]/10 bg-white">
                <td className="px-3 py-2 align-top text-[#211d35]">{name}</td>
                <td className="px-3 py-2 align-top font-normal text-[#5b5568]">{desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SubHeading>3. Thông số kĩ thuật</SubHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Giá trị điện trở">
          cho biết mức độ cản trở dòng điện của điện trở, đơn vị đo là ohm, kí hiệu là Ω.
        </Bullet>
        <Bullet label="Công suất định mức">
          là công suất tiêu hao trên điện trở mà nó có thể làm việc được trong thời gian dài, không
          bị cháy hoặc đứt.
        </Bullet>
      </ul>

      <SubHeading>4. Đọc số liệu kĩ thuật</SubHeading>
      <P>
        Trên thân điện trở thường ghi các mã (gồm chữ số và chữ cái) hoặc theo các vạch màu tuỳ theo
        hình dáng cụ thể của mỗi loại điện trở.
      </P>
      <P>
        Trường hợp trên thân điện trở có <strong>4 vạch màu</strong>: vạch màu 1 biểu thị giá trị
        hàng chục, vạch màu 2 biểu thị giá trị hàng đơn vị, vạch màu 3 biểu thị hệ số nhân theo luỹ
        thừa của 10, vạch màu 4 biểu thị giá trị sai số của điện trở.
      </P>
      <P>
        Trường hợp trên thân điện trở có <strong>5 vạch màu</strong>: vạch màu 1 biểu thị giá trị
        hàng trăm, vạch màu 2 biểu thị giá trị hàng chục, vạch màu 3 biểu thị giá trị hàng đơn vị,
        vạch màu 4 biểu thị hệ số nhân theo luỹ thừa của 10, vạch màu 5 biểu thị giá trị sai số của
        điện trở.
      </P>

      <div className="mt-5 rounded-2xl border-2 border-[#211d35] bg-white p-5 shadow-[3px_3px_0px_#211d35]">
        <p className="text-xs font-bold text-[#5b5568]">Ví dụ — Đọc giá trị điện trở theo vạch màu</p>
        <ul className="mt-3 space-y-2.5">
          <Bullet>
            Điện trở R₁ có các vạch màu: xanh lục, xanh lam, cam, nhũ vàng. Tra cứu quy ước mã màu:
            xanh lục = 5, xanh lam = 6, cam = 3 (hệ số nhân 10³), nhũ vàng = sai số 5%. Vậy
            R₁ = 56.10³ ± 5% = 56 kΩ ± 5%.
          </Bullet>
          <Bullet>
            Điện trở R₂ có các vạch màu: vàng, tím, đen, đỏ, nâu. Tra cứu: vàng = 4, tím = 7,
            đen = 0, đỏ = hệ số nhân 10², nâu = sai số 1%. Vậy R₂ = 470.10² ± 1% = 47 kΩ ± 1%.
          </Bullet>
        </ul>
      </div>

      <div className="mt-6">
        <ResistorColorCode />
      </div>

      <SectionHeading>II — Tụ điện</SectionHeading>

      <SubHeading>1. Công dụng</SubHeading>
      <P>
        Tụ điện dùng để ngăn dòng điện một chiều và cho dòng điện xoay chiều đi qua. Tụ điện khi mắc
        phối hợp với cuộn cảm sẽ tạo thành mạch cộng hưởng. Ngoài ra, tụ điện còn được sử dụng để lọc
        nguồn, truyền tín hiệu, tích trữ năng lượng điện,...
      </P>

      <SubHeading>2. Hình dạng và kí hiệu</SubHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Tụ không phân cực (tụ thường)">
          không quy định cực tính khi lắp vào mạch điện.
        </Bullet>
        <Bullet label="Tụ có điều chỉnh (tụ xoay)">
          cho phép thay đổi được giá trị điện dung.
        </Bullet>
        <Bullet label="Tụ phân cực (tụ hoá)">
          có quy định cực tính (+ và −), cần lắp đúng chiều khi mắc vào mạch điện.
        </Bullet>
      </ul>

      <SubHeading>3. Thông số kĩ thuật</SubHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Điện dung của tụ điện (C)">
          cho biết khả năng tích luỹ năng lượng điện trường của tụ điện khi có điện áp thuận đặt lên
          hai cực của nó, đơn vị đo là fara, kí hiệu là F.
        </Bullet>
        <Bullet label="Điện áp định mức (Uđm)">
          là trị số điện áp lớn nhất cho phép đặt lên hai cực của tụ điện.
        </Bullet>
        <Bullet label="Dung kháng của tụ điện (Xc)">
          là đại lượng vật lí đặc trưng cho sự cản trở của tụ điện đối với dòng điện chạy qua nó, đơn
          vị đo là ohm.
        </Bullet>
      </ul>
      <div className="mt-3 rounded-xl border-2 border-dashed border-[#211d35]/25 bg-[#f9f8fc] px-4 py-3 text-center text-sm font-bold text-[#211d35]">
        X<sub>C</sub> = 1 / (2πfC)
      </div>
      <P>Trong đó: f là tần số của dòng điện qua tụ điện; C là điện dung của tụ điện.</P>

      <SubHeading>4. Đọc số liệu kĩ thuật</SubHeading>
      <P>Trên tụ điện thường ghi hai thông số kĩ thuật quan trọng là điện áp định mức và giá trị điện dung.</P>
      <div className="mt-3 rounded-2xl border-2 border-[#211d35] bg-white p-5 shadow-[3px_3px_0px_#211d35]">
        <p className="text-xs font-bold text-[#5b5568]">Ví dụ — Đọc thông số ghi trên tụ điện</p>
        <ul className="mt-3 space-y-2.5">
          <Bullet>
            Tụ điện ghi &quot;8.2µF 400V&quot; có giá trị điện áp định mức là 400 V, điện dung là 8,2 µF.
          </Bullet>
          <Bullet>
            Tụ điện ghi &quot;10V 0.1µF&quot; có giá trị điện áp định mức là 10 V, điện dung là 0,1 µF.
          </Bullet>
          <Bullet>
            Trong một số trường hợp, tụ điện chỉ ghi con số mà không ghi đơn vị: hai số đầu tương
            ứng với trị số điện dung, số thứ ba tương ứng với hệ số nhân theo luỹ thừa của 10, đơn vị
            mặc định là pico fara (pF). Ví dụ: 101 tương ứng với điện dung 10.10¹ = 100 pF; 103 tương
            ứng với 10.10³ = 10 000 pF.
          </Bullet>
        </ul>
      </div>

      <SectionHeading>III — Cuộn cảm</SectionHeading>

      <SubHeading>1. Công dụng</SubHeading>
      <P>
        Cuộn cảm được dùng để dẫn dòng điện một chiều, cản trở dòng điện cao tần và khi mắc phối hợp
        với tụ điện sẽ tạo thành mạch cộng hưởng. Cuộn cảm được sử dụng trong các mạch điều khiển tín
        hiệu, ổn định điện áp, mạch lọc,...
      </P>

      <SubHeading>2. Hình dạng và kí hiệu</SubHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Cuộn cảm lõi không khí">quấn dây dẫn quanh một lõi rỗng, không dùng vật liệu từ.</Bullet>
        <Bullet label="Cuộn cảm lõi ferrite">quấn dây dẫn quanh một lõi làm bằng vật liệu ferrite.</Bullet>
        <Bullet label="Cuộn cảm lõi sắt">quấn dây dẫn quanh một lõi làm bằng sắt.</Bullet>
      </ul>

      <SubHeading>3. Thông số kĩ thuật</SubHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Điện cảm (L)">
          cho biết khả năng tích luỹ năng lượng từ trường của cuộn cảm khi có dòng điện chạy qua nó,
          đơn vị đo là henry, kí hiệu là H.
        </Bullet>
        <Bullet label="Dòng định mức (Iđm)">
          là trị số dòng điện lớn nhất cho phép chạy qua cuộn cảm và khả năng tích luỹ năng lượng từ
          trường.
        </Bullet>
        <Bullet label="Cảm kháng của cuộn cảm (XL)">
          là đại lượng vật lí đặc trưng cho sự cản trở của cuộn cảm đối với dòng điện xoay chiều
          (biến thiên) chạy qua nó, đơn vị đo là ohm.
        </Bullet>
      </ul>
      <div className="mt-3 rounded-xl border-2 border-dashed border-[#211d35]/25 bg-[#f9f8fc] px-4 py-3 text-center text-sm font-bold text-[#211d35]">
        X<sub>L</sub> = 2πfL
      </div>
      <P>Trong đó: f là tần số dòng điện chạy qua cuộn cảm; L là hệ số điện cảm của cuộn cảm.</P>

      <SubHeading>4. Đọc số liệu kĩ thuật</SubHeading>
      <P>
        Trong một số trường hợp, trên thân cuộn cảm ghi mã gồm ba hoặc bốn chữ số và chữ cái: hai chữ
        số đầu tiên cho biết giá trị hàng chục và hàng đơn vị của hệ số điện cảm, chữ số thứ ba tương
        ứng với hệ số nhân theo số mũ của 10 và chữ cái thứ tư (nếu có) cho biết dung sai của điện
        cảm. Đơn vị mặc định của hệ số điện cảm trong trường hợp này là micro henry (µH).
      </P>
      <div className="mt-3 rounded-2xl border-2 border-[#211d35] bg-white p-5 shadow-[3px_3px_0px_#211d35]">
        <p className="text-xs font-bold text-[#5b5568]">Ví dụ — Đọc mã ghi trên cuộn cảm</p>
        <P>
          Trên thân cuộn cảm L có ghi mã số là: 220. Khi đó, giá trị hệ số điện cảm của cuộn cảm này
          được xác định như sau: L = 22.10⁰ (µH) = 22 µH.
        </P>
      </div>

      <SectionHeading>IV — Thực hành: Đo và kiểm tra linh kiện</SectionHeading>
      <P>
        Đồng hồ vạn năng là thiết bị điện tử đo điện có nhiều chức năng, dùng để đo và kiểm tra các
        thông số của mạch điện và linh kiện điện tử như cường độ dòng điện, điện áp, giá trị điện
        trở, điện dung,...
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Đo và kiểm tra điện trở">
          chuyển đồng hồ vạn năng về chế độ đo điện trở (Ω), đặt hai que đo vào hai đầu điện trở, rồi
          đọc giá trị hiển thị trên màn hình.
        </Bullet>
        <Bullet label="Đo và kiểm tra tụ điện">
          chuyển đồng hồ vạn năng về chế độ đo điện dung, đặt hai que đo vào hai đầu tụ điện, rồi đọc
          giá trị điện dung hiển thị. Nếu giá trị hiển thị gần với giá trị thực của tụ điện thì tụ
          điện còn hoạt động tốt; nếu giá trị thấp hơn nhiều hoặc không hiển thị thì tụ điện có thể
          đã hỏng.
        </Bullet>
        <Bullet label="Đo và kiểm tra cuộn cảm">
          chuyển đồng hồ vạn năng về chế độ đo điện trở (Ω), đặt hai que đo vào hai đầu cuộn cảm, rồi
          đọc giá trị điện trở hiển thị. Nếu giá trị đo được rất nhỏ (khoảng vài Ω) thì cuộn cảm hoạt
          động tốt; nếu giá trị đo được lớn (khoảng vài trăm kΩ) thì có thể cuộn cảm đã hỏng.
        </Bullet>
      </ul>

      <SectionHeading>Luyện tập</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Đọc giá trị của các điện trở có vạch màu ở Hình 15.4.</Bullet>
        <Bullet>
          Cho các điện trở như Hình 15.5a. Hãy chọn ra những điện trở có kí hiệu như Hình 15.5b (kí
          hiệu biến trở).
        </Bullet>
        <Bullet>Đọc và cho biết ý nghĩa của các thông số ghi trên tụ điện ở Hình 15.8.</Bullet>
        <Bullet>
          Cho các tụ điện như Hình 15.9a. Hãy chọn ra trong số các tụ điện này tụ nào có kí hiệu như
          Hình 15.9b (kí hiệu tụ điện phân cực).
        </Bullet>
        <Bullet>Đọc giá trị hệ số điện cảm của các cuộn cảm có trong Hình 15.12.</Bullet>
        <Bullet>Quan sát Hình 15.13 và cho biết linh kiện nào là cuộn cảm.</Bullet>
      </ul>
    </article>
  );
}
