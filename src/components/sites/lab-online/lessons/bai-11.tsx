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

export function Bai11Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>Trình bày được khái niệm an toàn điện.</Bullet>
          <Bullet>Trình bày và thực hiện được một số biện pháp an toàn điện.</Bullet>
        </ul>
      </Callout>

      <SectionHeading>I — Khái niệm an toàn điện</SectionHeading>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Quan sát biển cảnh báo nguy hiểm điện và cho biết ý nghĩa của cảnh báo này. Cần thực
          hiện điều gì khi gặp biển báo này?
        </Callout>
      </div>

      <figure className="mt-6 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-11-bien-bao-nguy-hiem-dien.jpg")}
          alt="Biển cảnh báo nguy hiểm điện"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Biển cảnh báo nguy hiểm điện — khi gặp biển này cần tránh xa khu vực và không tự ý tiếp
          cận. Nguồn: Wikimedia Commons (ProjectManhattan, CC BY-SA 3.0).
        </figcaption>
      </figure>

      <P>
        An toàn điện là những quy định, quy tắc và kĩ năng cần thiết trong thiết kế, sử dụng và
        bảo dưỡng sửa chữa điện được đặt ra nhằm đảm bảo an toàn cho con người, thiết bị và hệ
        thống lưới điện.
      </P>

      <SectionHeading>II — Một số biện pháp an toàn điện</SectionHeading>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Quan sát hình và chỉ ra một số nguy cơ gây mất an toàn điện.
        </Callout>
      </div>

      <P>
        Một số nguyên nhân chính gây mất an toàn điện gồm: chạm trực tiếp vào phần có điện của
        thiết bị hay đồ dùng điện mà không dùng đồ bảo hộ và dụng cụ an toàn. Ví dụ: chạm trực
        tiếp vào cực của ổ cắm điện, phích cắm điện; chạm vào dây dẫn điện bị hở cách điện; sửa
        chữa điện khi chưa cắt nguồn điện; đến gần đường dây điện bị đứt rơi xuống đất; vi phạm
        hành lang an toàn lưới điện,...
      </P>
      <P>
        Dưới đây là một số biện pháp nhằm đảm bảo an toàn cho con người, phòng ngừa, hạn chế tối
        đa các tai nạn điện có thể xảy ra.
      </P>

      <SubHeading>1. Trong thiết kế, lắp đặt điện</SubHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Dây dẫn và cáp điện">
          Cần tính toán lựa chọn dây dẫn và cáp điện có thông số điện áp phù hợp với điện áp của
          hệ thống. Tiết diện lõi dây phải phù hợp với công suất tiêu thụ của thiết bị. Dây dẫn và
          cáp điện cần được bố trí và đánh dấu sao cho dễ dàng nhận biết để kiểm tra, bảo dưỡng.
          Đấu nối dây dẫn và cáp điện với thiết bị phải chắc chắn, dùng cầu đấu hoặc bằng cách
          điện phù hợp.
        </Bullet>
        <Bullet label="Các thiết bị đóng – cắt và bảo vệ">
          Sử dụng các thiết bị đóng – cắt và bảo vệ phù hợp với công suất tiêu thụ của thiết bị,
          được lắp trong các tủ điện tổng, tủ điện nhánh hoặc có nắp đậy che kín phần mang điện; vị
          trí lắp đặt trên cao để tránh trẻ em tiếp xúc, nơi khô ráo, dễ thao tác. Hiện nay thường
          dùng hai loại aptomat: aptomat có chức năng cắt điện tự động để bảo vệ mạch điện, thiết
          bị điện khi có sự cố quá tải hoặc ngắn mạch; và aptomat có thêm chức năng bảo vệ khi có
          dòng điện rò, giúp chống giật điện cho người sử dụng khi thiết bị hay đồ dùng điện bị rò
          điện.
        </Bullet>
        <Bullet label="Nối đất">
          Là một trong những biện pháp bảo vệ an toàn cho con người, tránh nguy cơ bị điện giật
          khi các thiết bị có vỏ bằng kim loại bị rò điện (tủ điện, bình nước nóng, tủ lạnh, máy
          rửa bát,...). Thực hiện bằng cách nối dây tiếp đất với vỏ kim loại của thiết bị hoặc sử
          dụng phích cắm và ổ cắm ba chấu (chấu thứ ba nối với dây nối đất).
        </Bullet>
        <Bullet label="Hệ thống chống sét">
          Giúp bảo vệ hệ thống điện, hệ thống truyền tải điện, loại bỏ nguy cơ điện áp cao từ sét
          truyền qua dây dẫn điện làm chập cháy thiết bị gây hoả hoạn. Cần thiết kế, lắp đặt các
          thiết bị chống sét (dây thoát sét nối kim thu sét với cọc tiếp đất) cho các toà nhà và
          công trình xây dựng.
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="luyen-tap">
          <ol className="list-decimal space-y-1.5 pl-4">
            <li>Thiết kế, lắp đặt dây dẫn và cáp điện như thế nào để đảm bảo an toàn?</li>
            <li>
              Thiết kế, lắp đặt hệ thống nối đất và hệ thống chống sét tránh được nguy cơ mất an
              toàn nào?
            </li>
          </ol>
        </Callout>
      </div>

      <SubHeading>2. Trong sử dụng điện</SubHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>
          Sử dụng các thiết bị điện, đồ dùng điện như dây điện, ổ cắm, phích cắm có chất lượng
          cao, lớp cách điện chống cháy, chịu được nhiệt độ cao. Không dùng các đồ dùng điện không
          rõ nguồn gốc.
        </Bullet>
        <Bullet>Không sử dụng các thiết bị thiếu chỉ dẫn hoặc không có thiết bị bảo vệ.</Bullet>
        <Bullet>Không sử dụng các đồ dùng điện khi đang sạc.</Bullet>
        <Bullet>Không chạm đến đồ dùng điện khi tay còn ướt hoặc đi chân trần trên nền ẩm ướt.</Bullet>
        <Bullet>
          Dùng găng tay cách điện khi sử dụng các công cụ điện cầm tay như máy khoan, máy mài, máy
          cắt,...
        </Bullet>
        <Bullet>Cắt nguồn cấp điện tới các thiết bị và đồ dùng điện khi không sử dụng.</Bullet>
        <Bullet>Không sử dụng nhiều đồ dùng điện có công suất lớn cùng một ổ cắm.</Bullet>
      </ul>

      <SubHeading>3. Trong bảo dưỡng, sửa chữa</SubHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>
          Trước khi tiến hành bảo dưỡng hay sửa chữa thiết bị điện, cần sử dụng bút thử điện để
          kiểm tra những nơi có điện, bị rò điện. Khi tiến hành bảo dưỡng, sửa chữa điện cần thực
          hiện các quy định an toàn điện; tìm hiểu đầy đủ thông tin, nguyên tắc hoạt động của thiết
          bị, hệ thống điện cần sửa để đưa ra phương án bảo dưỡng hay sửa chữa phù hợp.
        </Bullet>
        <Bullet>
          Thường xuyên kiểm tra lớp vỏ cách điện và vỏ bảo vệ của các thiết bị điện, khi thấy nứt,
          hỏng cần sửa chữa hoặc thay thế. Thực hiện băng cách điện đảm bảo yêu cầu kĩ thuật tại
          các vị trí hở, hỏng cách điện hay các vị trí đấu nối trên dây dẫn, cáp điện.
        </Bullet>
        <Bullet>
          Khi bảo dưỡng, sửa chữa điện cần cắt nguồn điện, treo biển thông báo và sử dụng các
          trang bị bảo hộ như găng tay cách điện, thảm cao su cách điện, ghế cao su cách điện,...
          cùng các dụng cụ bảo vệ an toàn điện như kìm cách điện, tua vít cách điện,...
        </Bullet>
      </ul>

      <SubHeading>4. Một số biện pháp an toàn khác</SubHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>
          Đảm bảo khoảng cách an toàn với lưới điện cao áp và trạm biến áp để tránh hiện tượng
          phóng điện.
        </Bullet>
        <Bullet>
          Không trú mưa tại chân cột điện, dưới mái hiên trạm biến áp, gần công trình điện, dưới
          cây cao khi trời mưa, dông sét; khi thấy dây điện bị đứt rơi xuống đất cần tránh xa, cảnh
          báo cho người xung quanh biết; cắt ngay nguồn điện nếu khu vực trong nhà bị ướt, ngập
          nước.
        </Bullet>
      </ul>

      <SubHeading>Thực hành</SubHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Bước 1">
          Sử dụng bút thử điện để kiểm tra rò điện, dây pha và dây trung tính trong ổ cắm điện.
        </Bullet>
        <Bullet label="Bước 2">
          Sử dụng kìm cách điện, tua vít cách điện để đấu nối dây điện với ổ cắm điện, phích cắm
          điện.
        </Bullet>
      </ul>

      <div className="mt-6">
        <MiniQuiz
          title="Kiểm tra nhanh: Em có đang an toàn điện không?"
          questions={[
            {
              id: "q1",
              question: "Loại aptomat nào giúp chống giật điện khi thiết bị hay đồ dùng điện bị rò điện?",
              options: [
                { id: "a", text: "Aptomat chỉ cắt khi quá tải hoặc ngắn mạch" },
                { id: "b", text: "Aptomat có thêm chức năng bảo vệ khi có dòng điện rò" },
                { id: "c", text: "Cầu chì thường" },
                { id: "d", text: "Ổ cắm ba chấu" },
              ],
              correctId: "b",
              explanation:
                "Aptomat có thêm chức năng bảo vệ khi có dòng điện rò giúp chống giật điện cho người sử dụng khi thiết bị hay đồ dùng điện bị rò điện.",
            },
            {
              id: "q2",
              question: "Khi tay còn ướt hoặc đang đi chân trần trên nền ẩm ướt, em có nên chạm vào đồ dùng điện không?",
              options: [
                { id: "a", text: "Có, vì nước sạch không dẫn điện" },
                { id: "b", text: "Không, vì rất dễ bị điện giật" },
                { id: "c", text: "Chỉ được nếu thiết bị đang tắt nguồn" },
                { id: "d", text: "Không sao nếu đi dép nhựa" },
              ],
              correctId: "b",
              explanation:
                "Không chạm đến đồ dùng điện khi tay còn ướt hoặc đi chân trần trên nền ẩm ướt — đây là một biện pháp an toàn quan trọng trong sử dụng điện.",
            },
            {
              id: "q3",
              question: "Trước khi bảo dưỡng hay sửa chữa thiết bị điện, việc đầu tiên cần làm là gì?",
              options: [
                { id: "a", text: "Dùng bút thử điện để kiểm tra nơi có điện, bị rò điện" },
                { id: "b", text: "Tháo rời thiết bị ngay lập tức" },
                { id: "c", text: "Lau chùi bề mặt thiết bị" },
                { id: "d", text: "Không cần kiểm tra gì trước" },
              ],
              correctId: "a",
              explanation:
                "Trước khi tiến hành bảo dưỡng hay sửa chữa thiết bị điện, cần sử dụng bút thử điện để kiểm tra những nơi có điện, bị rò điện.",
            },
            {
              id: "q4",
              question: "Khi trời mưa, dông sét, em có nên trú mưa dưới mái hiên trạm biến áp không?",
              options: [
                { id: "a", text: "Có, vì mái hiên che mưa rất tốt" },
                { id: "b", text: "Không, vì đây là nơi không an toàn khi mưa dông" },
                { id: "c", text: "Chỉ cần đứng cách xa 1 mét" },
                { id: "d", text: "Không sao nếu đi cùng người lớn" },
              ],
              correctId: "b",
              explanation:
                "Không trú mưa tại chân cột điện, dưới mái hiên trạm biến áp, gần công trình điện, dưới cây cao khi trời mưa, dông sét.",
            },
          ]}
        />
      </div>

      <SectionHeading>Luyện tập</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Tóm tắt một số biện pháp an toàn điện.</Bullet>
        <Bullet>Có nên vừa sạc pin cho điện thoại vừa sử dụng điện thoại không? Hãy giải thích.</Bullet>
        <Bullet>Khi sử dụng tủ lạnh, ta cần thực hiện các biện pháp an toàn nào?</Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="van-dung">
          Quan sát việc sử dụng điện trong gia đình em và nêu một số biện pháp an toàn điện mà gia
          đình em đã thực hiện.
        </Callout>
      </div>
    </article>
  );
}
