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

export function Bai9Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>
            Trình bày được chức năng và thông số kĩ thuật của một số thiết bị điện phổ biến sử
            dụng trong hệ thống điện trong gia đình.
          </Bullet>
          <Bullet>
            Xác định được thông số kĩ thuật cho thiết bị đóng cắt, bảo vệ, truyền dẫn điện trong hệ
            thống điện.
          </Bullet>
        </ul>
      </Callout>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Khi lắp đặt và sử dụng các thiết bị tiêu thụ điện có công suất lớn (như bếp từ, bình nóng
          lạnh, điều hoà nhiệt độ) trong mạng điện gia đình, chúng ta cần quan tâm những vấn đề gì?
        </Callout>
      </div>

      <SectionHeading>I — Chức năng và thông số kĩ thuật của một số thiết bị điện</SectionHeading>

      <P>
        Các thiết bị điện được sử dụng phổ biến trong mạng điện gia đình gồm: công tơ điện,
        aptomat, cầu dao, ổ cắm, công tắc và dây dẫn điện. Chức năng và các thông số chủ yếu của
        từng thiết bị được mô tả như sau.
      </P>

      <SubHeading>1. Công tơ điện</SubHeading>
      <P>
        <strong>Chức năng:</strong> Công tơ điện là dụng cụ đo lượng điện năng tiêu thụ của mạng
        điện. Mạng điện gia đình thường sử dụng nguồn điện một pha, do vậy công tơ điện cũng sử
        dụng loại một pha.
      </P>
      <P>
        <strong>Thông số kĩ thuật:</strong>
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Điện áp định mức">
          là giá trị điện áp theo thiết kế để công tơ hoạt động tin cậy. Công tơ một pha có điện
          áp định mức 220 V.
        </Bullet>
        <Bullet label="Dòng điện định mức">
          là giá trị dòng điện theo thiết kế để công tơ điện hoạt động tin cậy.
        </Bullet>
        <Bullet label="Dòng điện quá tải cho phép">
          là dòng quá tải có thể đi qua công tơ mà vẫn đảm bảo hoạt động chính xác. Ví dụ, thông số
          dòng điện ghi 5(20) A nghĩa là dòng điện định mức của công tơ là 5 A và dòng điện cho
          phép quá tải tối đa là 20 A (tương đương 400%).
        </Bullet>
        <Bullet label="Cấp chính xác">
          là mức sai số của công tơ trong quá trình đo lượng điện năng tiêu thụ của tải. Công tơ
          điện gia đình có ba cấp chính xác: cấp 2 (sai số 2%), cấp 1 (sai số 1%) và cấp 0,5 (sai
          số 0,5%).
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="luyen-tap">
          Quan sát một công tơ điện gia đình và cho biết ý nghĩa các giá trị thông số kĩ thuật cơ
          bản ghi trên đó.
        </Callout>
      </div>

      <SubHeading>2. Cầu dao điện</SubHeading>
      <P>
        <strong>Chức năng:</strong> Cầu dao điện là thiết bị có chức năng đóng – cắt điện bằng tay.
        Trong thực tế, người ta thường mắc thêm cầu chì để bảo vệ mạch điện và các thiết bị khi
        quá tải, ngắn mạch.
      </P>
      <P>
        <strong>Thông số kĩ thuật:</strong>
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Điện áp định mức">là giá trị điện áp tối đa mà cầu dao có thể chịu đựng.</Bullet>
        <Bullet label="Dòng điện định mức">
          là giá trị dòng điện tối đa mà cầu dao có thể chịu được trong điều kiện làm việc bình
          thường, thường có giá trị từ 6 A đến 60 A. Khi dòng điện chạy qua cầu dao lớn hơn dòng
          điện định mức sẽ làm dây chảy trong cầu dao nóng lên và đứt, gây hở mạch và ngắt điện.
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="luyen-tap">
          Quan sát một cầu dao điện thực tế và cho biết ý nghĩa giá trị các thông số kĩ thuật ghi
          trên đó.
        </Callout>
      </div>

      <SubHeading>3. Aptomat</SubHeading>
      <figure className="mt-5 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-9-aptomat.jpg")}
          alt="Các aptomat lắp trong hộp điện"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Các aptomat (cầu dao tự động) với dòng định mức khác nhau (8A, 16A, 20A, 32A) lắp trong
          hộp điện gia đình. Nguồn: Wikimedia Commons (Bidgee, CC BY-SA 3.0).
        </figcaption>
      </figure>
      <P>
        <strong>Chức năng:</strong> Aptomat là thiết bị có chức năng đóng – cắt điện và tự động cắt
        điện để bảo vệ quá tải, ngắn mạch cho mạch điện.
      </P>
      <P>
        <strong>Thông số kĩ thuật:</strong>
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Điện áp định mức">là giá trị điện áp để aptomat có thể hoạt động bình thường.</Bullet>
        <Bullet label="Dòng điện định mức">là giá trị dòng điện để aptomat có thể hoạt động bình thường.</Bullet>
        <Bullet label="Dòng ngắn mạch">
          là giá trị dòng điện ngắn mạch lớn nhất mà aptomat có thể cắt trong một giây mà không bị
          phá huỷ.
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="luyen-tap">
          Quan sát một aptomat thực tế và cho biết ý nghĩa các giá trị thông số kĩ thuật ghi trên
          đó.
        </Callout>
      </div>

      <SubHeading>4. Ổ cắm cố định và ổ cắm kéo dài</SubHeading>
      <P>
        <strong>Chức năng:</strong>
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Ổ cắm cố định">
          là thiết bị lấy điện, có chức năng kết nối nguồn điện với các thiết bị tiêu thụ điện,
          được gắn cố định tại một vị trí theo thiết kế.
        </Bullet>
        <Bullet label="Ổ cắm kéo dài">
          là thiết bị lấy điện, có chức năng kết nối với ổ cắm cố định để di chuyển ổ lấy điện tới
          vị trí thuận lợi cho tải tiêu thụ điện.
        </Bullet>
      </ul>
      <P>
        <strong>Thông số kĩ thuật:</strong>
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Điện áp định mức">
          là giá trị điện áp tối đa mà ổ cắm có thể chịu đựng, thường có giá trị lớn hơn hoặc bằng
          điện áp định mức của thiết bị tiêu thụ điện.
        </Bullet>
        <Bullet label="Dòng điện định mức">là giá trị dòng điện tối đa mà ổ cắm có thể chịu đựng.</Bullet>
      </ul>

      <p className="mt-6 text-xs font-bold text-[#5b5568]">
        Bảng 9.1. Ví dụ thông số kĩ thuật của một ổ cắm điện kéo dài
      </p>
      <div className="mt-3 overflow-hidden rounded-xl border-2 border-[#211d35]">
        <table className="w-full text-center text-xs font-bold">
          <thead>
            <tr className="bg-[#211d35] text-white">
              <th className="px-3 py-2">Điện áp</th>
              <th className="px-3 py-2">Dòng điện định mức</th>
              <th className="px-3 py-2">Công suất tối đa (Pmax)</th>
              <th className="px-3 py-2">Chiều dài dây</th>
              <th className="px-3 py-2">Tiêu chuẩn</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-[#211d35]/10 bg-white">
              <td className="px-3 py-2 text-[#211d35]">220 V / 50 Hz</td>
              <td className="px-3 py-2 text-[#211d35]">10 A</td>
              <td className="px-3 py-2 text-[#211d35]">2 200 W</td>
              <td className="px-3 py-2 text-[#211d35]">3 m</td>
              <td className="px-3 py-2 text-[#211d35]">TCVN 6188-1</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-5">
        <Callout variant="luyen-tap">
          Quan sát một ổ cắm điện kéo dài, cho biết chức năng và ý nghĩa các thông số kĩ thuật ghi
          trên đó.
        </Callout>
      </div>

      <SubHeading>5. Công tắc điện</SubHeading>
      <P>
        <strong>Chức năng:</strong> Công tắc điện có chức năng đóng – cắt điện cho các đồ dùng
        điện, thiết bị điện công suất nhỏ.
      </P>
      <P>
        <strong>Thông số kĩ thuật:</strong>
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Điện áp định mức">là giá trị điện áp tối đa mà công tắc có thể chịu đựng.</Bullet>
        <Bullet label="Dòng điện định mức">là giá trị dòng điện tối đa mà công tắc có thể chịu đựng.</Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="luyen-tap">Hãy so sánh chức năng của công tắc điện và cầu dao điện.</Callout>
      </div>

      <SubHeading>6. Dây dẫn điện</SubHeading>
      <P>
        <strong>Chức năng:</strong> Dây dẫn điện có chức năng kết nối các thiết bị trong mạng điện
        và dẫn điện từ nguồn tới tải tiêu thụ.
      </P>
      <P>
        <strong>Thông số kĩ thuật:</strong>
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Điện áp định mức">
          là điện áp mà dây dẫn điện được thiết kế để hoạt động tin cậy, ổn định, không gây nguy
          hiểm đến tuổi thọ của dây dẫn. Điện áp định mức của dây dẫn điện trong gia đình có giá
          trị 220 V.
        </Bullet>
        <Bullet label="Tiết diện dây dẫn">
          là diện tích mặt cắt ngang của lõi dây điện. Tiết diện dây dẫn càng lớn thì dòng điện
          cho phép trên dây càng lớn. Người dùng có thể tra cứu bảng tiết diện dây và dòng điện để
          xác định dòng điện định mức ứng với mỗi tiết diện dây.
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="luyen-tap">
          <ul className="space-y-1.5">
            <Bullet>
              Trên vỏ một dây dẫn điện có ghi: Cu – 220 V – 1,0 mm². Em hãy cho biết ý nghĩa thông
              tin đó.
            </Bullet>
            <Bullet>
              Một công tơ điện có thông số kĩ thuật 220 V, 10(40) A, cấp 2. Hãy cho biết ý nghĩa
              thông số đó.
            </Bullet>
            <Bullet>
              So sánh chức năng của cầu dao và aptomat. Hiện nay thiết bị nào được sử dụng nhiều
              hơn?
            </Bullet>
          </ul>
        </Callout>
      </div>

      <div className="mt-5">
        <Callout variant="van-dung">Hãy tìm hiểu các thông số kĩ thuật của một số thiết bị điện trong gia đình em.</Callout>
      </div>

      <SectionHeading>II — Xác định thông số cho các thiết bị điện</SectionHeading>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Trong hệ thống điện gia đình hiện nay, loại aptomat nào thường được sử dụng phổ biến
          nhất?
        </Callout>
      </div>

      <SubHeading>1. Công suất tiêu thụ của hệ thống điện gia đình</SubHeading>
      <P>
        Để xác định thông số cho các thiết bị điện, ta phải xác định được công suất tiêu thụ của
        hệ thống điện cũng như công suất tiêu thụ của từng nhánh. Khi tính toán công suất tiêu thụ,
        phải xét đến các yếu tố sau:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet>
          Khả năng phát triển thêm nhu cầu sử dụng điện trong gia đình. Ví dụ: sau này lắp thêm
          điều hoà, bình nóng lạnh,...
        </Bullet>
        <Bullet>Các tải trong hệ thống điện thường không sử dụng đồng thời.</Bullet>
        <Bullet>Các tải không làm việc hết công suất định mức.</Bullet>
      </ul>

      <P>
        Công suất tiêu thụ của hệ thống điện được tính bằng tổng công suất tiêu thụ của các tải
        thành phần: <strong>P = ΣPᵢ</strong>, trong đó Pᵢ là công suất tiêu thụ của tải thành phần
        thứ i, n là số lượng tải trong hệ thống điện.
      </P>
      <P>
        Từ công thức công suất một pha <strong>P = U × I × cosφ</strong>, ta tính được dòng điện đi
        qua dây dẫn: <strong>I = P / (U × cosφ)</strong>, trong đó U là điện áp lưới điện một pha
        (220 V), P là công suất tiêu thụ của hệ thống điện, cosφ là hệ số công suất.
      </P>
      <P>
        Hệ số công suất của tải có động cơ thường có giá trị 0,8 (ví dụ: tủ lạnh); đối với tải
        không có động cơ, ta chọn hệ số công suất là 1,0 (ví dụ: bóng điện).
      </P>

      <SubHeading>2. Thông số kĩ thuật của thiết bị điện</SubHeading>

      <P>
        <strong>a) Thông số kĩ thuật dây dẫn</strong>
      </P>
      <P>
        Thông số kĩ thuật cần xác định của dây dẫn là tiết diện dây dẫn, tính theo công thức{" "}
        <strong>S = I / J</strong>, trong đó S là tiết diện dây dẫn (mm²), I là dòng điện chạy qua
        dây dẫn, J là mật độ dòng điện cho phép.
      </P>
      <P>
        Mật độ dòng điện cho phép phụ thuộc vào loại vật liệu dẫn điện (lõi đồng hoặc lõi nhôm),
        có giá trị từ 4 A/mm² đến 8 A/mm², tuỳ kinh nghiệm thiết kế, số lượng dây trong mỗi đường
        ống và kinh phí đầu tư. Chọn mật độ dòng điện cho phép quá lớn có thể ảnh hưởng đến tuổi
        thọ của dây dẫn cũng như tổn hao công suất. Sau khi tính được tiết diện S, ta chọn loại dây
        dẫn trên thị trường có tiết diện lớn hơn hoặc bằng giá trị tính toán. Các tiết diện dây dẫn
        tiêu chuẩn phổ biến: 0,5; 0,75; 1,0; 1,5; 2,0; 2,5; 4,0; 6,0 (mm²).
      </P>

      <div className="mt-5 rounded-2xl border-2 border-[#211d35] bg-white p-5 shadow-[3px_3px_0px_#211d35]">
        <p className="text-xs font-bold text-[#5b5568]">
          Ví dụ — Chọn tiết diện dây dẫn cho điều hoà 2 000 W, cosφ = 0,8
        </p>
        <ul className="mt-3 space-y-2.5">
          <Bullet>Dòng điện chạy qua dây dẫn: I = 2000 / (220 × 0,8) ≈ 11,4 A.</Bullet>
          <Bullet>
            Với dây dẫn lõi đồng, mật độ dòng J = 6 A/mm², tiết diện cần thiết: S = 11,4 / 6 ≈ 1,9
            mm².
          </Bullet>
          <Bullet>Chọn dây dẫn lõi đồng có tiết diện tiêu chuẩn 2,0 mm² đang có trên thị trường.</Bullet>
        </ul>
      </div>

      <P>
        <strong>b) Thông số kĩ thuật của thiết bị đóng, cắt, bảo vệ</strong>
      </P>
      <P>
        Hiện nay, aptomat là thiết bị đóng, cắt, bảo vệ được sử dụng phổ biến trong hệ thống điện
        gia đình. Để sử dụng hiệu quả, phải chọn đúng loại thoả mãn các yêu cầu sau:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Thiết bị bảo vệ phải tác động khi có sự cố ngắn mạch.</Bullet>
        <Bullet>
          Thiết bị bảo vệ phải có tính &quot;chọn lọc&quot;, tức là tác động nhanh, kịp thời, tách phần mạch
          điện bị sự cố mà không làm ảnh hưởng tới mạng điện chung.
        </Bullet>
      </ul>
      <P>
        Thông số kĩ thuật cần xác định cho aptomat là dòng điện định mức, tính theo công thức{" "}
        <strong>Iđm = I × kat</strong>, trong đó I là dòng điện chạy qua dây dẫn, kat là hệ số an
        toàn: đối với tải không có động cơ, kat = 1,2; đối với tải có động cơ, kat = 2,0 đến 2,5.
        Khi lựa chọn aptomat trên thị trường, nên chọn loại có dòng điện định mức lớn hơn giá trị
        tính toán được.
      </P>

      <div className="mt-5 rounded-2xl border-2 border-[#211d35] bg-white p-5 shadow-[3px_3px_0px_#211d35]">
        <p className="text-xs font-bold text-[#5b5568]">
          Ví dụ — Chọn aptomat cho bình nước nóng 2 200 W
        </p>
        <ul className="mt-3 space-y-2.5">
          <Bullet>Bình nước nóng là tải không có động cơ nên cosφ = 1,0, hệ số an toàn kat = 1,2.</Bullet>
          <Bullet>Dòng điện chạy qua dây dẫn tính được là 10 A.</Bullet>
          <Bullet>Dòng điện định mức của aptomat cần chọn: Iđm = 10 × 1,2 = 12 A.</Bullet>
        </ul>
      </div>

      <p className="mt-6 text-xs font-bold text-[#5b5568]">
        Bảng 9.2. Một số loại aptomat dùng trong hệ thống điện gia đình có trên thị trường
      </p>
      <div className="mt-3 overflow-hidden rounded-xl border-2 border-[#211d35]">
        <table className="w-full text-center text-xs font-bold">
          <thead>
            <tr className="bg-[#211d35] text-white">
              <th className="px-3 py-2">Loại aptomat</th>
              <th className="px-3 py-2">Dòng định mức (A)</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["MCB1P/6A hoặc MCCB1P/6A", "6"],
              ["MCB1P/10A hoặc MCCB1P/10A", "10"],
              ["MCB1P/16A hoặc MCCB1P/16A", "16"],
              ["MCB1P/20A hoặc MCCB1P/20A", "20"],
              ["MCB1P/25A hoặc MCCB1P/25A", "25"],
              ["MCB1P/32A hoặc MCCB1P/32A", "32"],
            ].map(([name, value]) => (
              <tr key={name} className="border-t border-[#211d35]/10 bg-white">
                <td className="px-3 py-2 text-[#211d35]">{name}</td>
                <td className="px-3 py-2 text-[#211d35]">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5 rounded-2xl border-2 border-[#211d35] bg-white p-5 shadow-[3px_3px_0px_#211d35]">
        <p className="text-xs font-bold text-[#5b5568]">
          Ví dụ — Chọn aptomat và dây dẫn cho máy bơm nước 850 W, cosφ = 0,8
        </p>
        <ul className="mt-3 space-y-2.5">
          <Bullet>Dòng điện chạy qua dây dẫn: I = 850 / (220 × 0,8) ≈ 4,83 A.</Bullet>
          <Bullet>
            Chọn dây dẫn lõi đồng, mật độ dòng J = 6 A/mm², tiết diện: S = 4,83 / 6 ≈ 0,81 mm² → chọn
            dây tiết diện tiêu chuẩn 1 mm².
          </Bullet>
          <Bullet>
            Máy bơm là tải có động cơ nên kat = 2,0. Dòng điện định mức của aptomat: Iđm = 4,83 × 2
            ≈ 9,6 A → chọn aptomat có dòng định mức 10 A, loại MCB1P/10A hoặc MCCB1P/10A.
          </Bullet>
        </ul>
      </div>

      <div className="mt-5">
        <Callout variant="luyen-tap">
          <ul className="space-y-1.5">
            <Bullet>
              Hãy xác định tiết diện của dây dẫn và thiết bị bảo vệ cho bếp từ có công suất 2 000
              W. Biết mật độ dòng J = 6 A/mm².
            </Bullet>
            <Bullet>
              Hãy xác định tiết diện của dây dẫn dùng cho ổ cắm trong gia đình có công suất tối đa
              là 3 500 W. Biết mật độ dòng J = 4 A/mm².
            </Bullet>
          </ul>
        </Callout>
      </div>

      <div className="mt-6">
        <MiniQuiz
          title="Kiểm tra nhanh: Thiết bị điện trong gia đình"
          questions={[
            {
              id: "q1",
              question:
                "Bình nước nóng 2 200 W có dòng điện định mức tính toán cho aptomat là Iđm = 12 A. Theo Bảng 9.2, nên chọn loại aptomat nào?",
              options: [
                { id: "a", text: "MCB1P/10A" },
                { id: "b", text: "MCB1P/16A" },
                { id: "c", text: "MCB1P/20A" },
                { id: "d", text: "MCB1P/25A" },
              ],
              correctId: "b",
              explanation:
                "Khi lựa chọn aptomat, nên chọn loại có dòng điện định mức lớn hơn giá trị tính toán được (12 A) — trong Bảng 9.2, loại gần nhất lớn hơn 12 A là 16 A.",
            },
            {
              id: "q2",
              question: "Công tơ điện cấp chính xác 1 có sai số trong phép đo là bao nhiêu?",
              options: [
                { id: "a", text: "2%" },
                { id: "b", text: "1%" },
                { id: "c", text: "0,5%" },
                { id: "d", text: "5%" },
              ],
              correctId: "b",
              explanation:
                "Công tơ điện gia đình có ba cấp chính xác: cấp 2 (sai số 2%), cấp 1 (sai số 1%) và cấp 0,5 (sai số 0,5%).",
            },
            {
              id: "q3",
              question:
                "Thiết bị nào trong mạng điện gia đình có khả năng tự động cắt điện để bảo vệ khi quá tải hoặc ngắn mạch?",
              options: [
                { id: "a", text: "Cầu dao điện" },
                { id: "b", text: "Công tắc điện" },
                { id: "c", text: "Aptomat" },
                { id: "d", text: "Ổ cắm điện" },
              ],
              correctId: "c",
              explanation:
                "Aptomat có chức năng đóng – cắt điện và tự động cắt điện để bảo vệ quá tải, ngắn mạch cho mạch điện; cầu dao chỉ đóng – cắt bằng tay.",
            },
          ]}
        />
      </div>

      <SectionHeading>Luyện tập</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>
          Trên vỏ một dây dẫn điện có ghi: Cu – 220 V – 1,0 mm². Em hãy cho biết ý nghĩa thông tin
          đó.
        </Bullet>
        <Bullet>
          Một công tơ điện có thông số kĩ thuật 220 V, 10(40) A, cấp 2. Hãy cho biết ý nghĩa thông
          số đó.
        </Bullet>
        <Bullet>
          So sánh chức năng của cầu dao và aptomat. Hiện nay thiết bị nào được sử dụng nhiều hơn?
        </Bullet>
        <Bullet>
          Hãy xác định tiết diện dây dẫn và dòng điện định mức của aptomat cho một thiết bị điện
          công suất lớn trong gia đình em.
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="van-dung">
          Hãy kiểm tra dây dẫn và thiết bị đóng cắt cho các tải trong hệ thống điện của gia đình em
          đã phù hợp chưa. Nếu chưa, hãy nêu phương án thay thế.
        </Callout>
      </div>
    </article>
  );
}
