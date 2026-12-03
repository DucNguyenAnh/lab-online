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

export function Bai14Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>Nhận biết được một số ngành nghề thuộc lĩnh vực kĩ thuật điện tử.</Bullet>
          <Bullet>
            Kể tên và mô tả được một số dịch vụ phổ biến trong xã hội có ứng dụng kĩ thuật điện tử.
          </Bullet>
        </ul>
      </Callout>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Quan sát và cho biết: Người trong Hình 14.1 (đang vẽ sơ đồ mạch điện tử trên bảng) làm
          nghề gì? So sánh hai công việc trong Hình 14.2: một bên hàn và đo kiểm mạch điện tử bằng
          tay, một bên vận hành tay máy robot và máy tính trong dây chuyền sản xuất — em thấy mình
          phù hợp với công việc nào hơn?
        </Callout>
      </div>

      <figure className="mt-5 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-14-ky-thuat-vien-sua-radio.jpg")}
          alt="Kĩ thuật viên thực hành sửa chữa thiết bị điện tử"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Kĩ thuật viên thực hành sửa chữa thiết bị điện tử (radio). Nguồn: Wikimedia Commons, tác
          phẩm của Chính phủ Hoa Kỳ (Public Domain).
        </figcaption>
      </figure>

      <SectionHeading>I — Một số ngành nghề thuộc lĩnh vực kĩ thuật điện tử</SectionHeading>

      <SubHeading>1. Thiết kế thiết bị điện tử</SubHeading>
      <P>
        <strong>Mô tả công việc:</strong> Thiết kế thiết bị điện tử là việc nghiên cứu, ứng dụng
        kiến thức về kĩ thuật điện tử để tạo ra bản thiết kế mạch nguyên lí, thử nghiệm hoạt động
        của mạch nguyên lí, bản thiết kế mạch in (mạch PCB) và các thành phần cần thiết khác của
        thiết bị nhằm đáp ứng được yêu cầu đặt ra.
      </P>
      <P>
        <strong>Yêu cầu trình độ:</strong> Vị trí kĩ sư phải có trình độ đại học ngành kĩ thuật
        điện; vị trí kĩ thuật viên có trình độ trung cấp và cao đẳng nghề kĩ thuật điện tử.
      </P>
      <P>
        <strong>Yêu cầu năng lực:</strong> Có kiến thức chuyên môn về linh kiện điện tử, phương
        pháp và quy trình thiết kế mạch điện, sử dụng thành thạo phần mềm thiết kế và kiểm thử mạch
        điện, có năng lực giải quyết vấn đề và sáng tạo.
      </P>
      <P>
        <strong>Môi trường làm việc:</strong> Phòng kĩ thuật hay trung tâm nghiên cứu phát triển
        sản phẩm của nhà máy, công ti, doanh nghiệp cung cấp dịch vụ tư vấn, thiết kế và sản xuất
        thiết bị điện tử; trường đại học và viện nghiên cứu; cơ quan quản lí nhà nước và các tổ
        chức khác có liên quan.
      </P>

      <SubHeading>2. Sản xuất, chế tạo thiết bị điện tử</SubHeading>
      <P>
        <strong>Mô tả công việc:</strong> Sản xuất, chế tạo thiết bị điện tử là việc sử dụng các
        dây chuyền công nghệ hoặc máy và công cụ hỗ trợ để tạo ra thiết bị điện tử từ vật liệu,
        linh kiện theo bản thiết kế ban đầu và quy trình kiểm soát chất lượng.
      </P>
      <P>
        <strong>Yêu cầu trình độ:</strong> Vị trí kĩ sư phải có trình độ đại học ngành kĩ thuật
        điện tử; vị trí thợ có trình độ trung cấp hoặc cao đẳng nghề kĩ thuật điện tử.
      </P>
      <P>
        <strong>Yêu cầu năng lực:</strong> Có kiến thức về kĩ thuật điện tử và hệ thống điện tử, am
        hiểu quy trình, quy chuẩn kĩ thuật trong sản xuất, chế tạo thiết bị điện tử, có kĩ năng sử
        dụng máy sản xuất và các công cụ, thiết bị đo lường, kĩ năng sử dụng thiết bị bảo hộ lao
        động, tuân thủ quy trình và quy tắc an toàn điện.
      </P>
      <P>
        <strong>Môi trường làm việc:</strong> Làm việc tại các nhà máy, xưởng sản xuất, chế tạo
        thiết bị điện tử. Ví dụ: nhà máy/xưởng sản xuất máy tính, điện thoại, điện tử dân dụng,...
      </P>

      <SubHeading>3. Lắp đặt thiết bị điện tử</SubHeading>
      <P>
        <strong>Mô tả công việc:</strong> Lắp đặt thiết bị điện tử là công việc kết nối và kiểm tra
        hoạt động của thiết bị điện tử riêng lẻ theo tiêu chuẩn kĩ thuật và an toàn.
      </P>
      <P>
        <strong>Yêu cầu trình độ:</strong> Vị trí kĩ sư phải có trình độ đại học ngành kĩ thuật
        điện tử; vị trí kĩ thuật viên có trình độ trung cấp hoặc cao đẳng nghề; vị trí thợ điện tử
        có trình độ sơ cấp nghề điện tử.
      </P>
      <P>
        <strong>Yêu cầu năng lực:</strong> Có kiến thức về kĩ thuật điện tử, thiết bị và hệ thống
        điện tử, có kĩ năng đọc hiểu sơ đồ lắp đặt, kĩ năng lắp đặt và sử dụng công cụ, thiết bị hỗ
        trợ lắp đặt, sử dụng các công cụ, dụng cụ bảo hộ, an toàn lao động, tuân thủ các quy chuẩn
        kĩ thuật và an toàn điện.
      </P>
      <P>
        <strong>Môi trường làm việc:</strong> Làm việc tại hiện trường, trong các trung tâm, phòng
        kĩ thuật của cơ sở kinh doanh thiết bị điện tử; trong các bộ phận quản lí thiết bị điện tử
        ở các phòng kĩ thuật của cơ quan, nhà máy, công ti.
      </P>

      <SubHeading>4. Vận hành thiết bị điện tử</SubHeading>
      <P>
        <strong>Mô tả công việc:</strong> Vận hành thiết bị điện tử là hoạt động nhằm duy trì chế
        độ làm việc bình thường của thiết bị điện đáp ứng các yêu cầu chất lượng, độ tin cậy và
        kinh tế. Kĩ sư có nhiệm vụ thiết lập các tiêu chuẩn và quy trình kiểm soát để đảm bảo hoạt
        động hiệu quả, an toàn cho các thiết bị và hệ thống điện tử; kĩ thuật viên có nhiệm vụ cài
        đặt và vận hành các thiết bị điện tử.
      </P>
      <P>
        <strong>Yêu cầu trình độ:</strong> Vị trí kĩ sư phải có trình độ đại học ngành kĩ thuật
        điện tử; vị trí kĩ thuật viên có trình độ trung cấp hoặc cao đẳng nghề kĩ thuật điện tử.
      </P>
      <P>
        <strong>Yêu cầu năng lực:</strong> Có kiến thức về kĩ thuật điện tử, thiết bị và hệ thống
        điện tử, nắm vững thông số kĩ thuật, quy trình vận hành của thiết bị và hệ thống điện tử,
        nắm vững quy định và quy chuẩn an toàn điện.
      </P>
      <P>
        <strong>Môi trường làm việc:</strong> Thường làm việc tại các phòng kĩ thuật của các cơ
        quan, tổ chức, nhà máy, xí nghiệp có sử dụng các thiết bị điện tử.
      </P>

      <SubHeading>5. Bảo dưỡng và sửa chữa</SubHeading>
      <P>
        <strong>Mô tả công việc:</strong> Bảo dưỡng và sửa chữa thiết bị điện tử là công việc kiểm
        tra, chẩn đoán trạng thái kĩ thuật, theo dõi thường xuyên, ngăn ngừa sự cố và khắc phục
        những hư hỏng đảm bảo sự hoạt động ổn định và an toàn của các thiết bị điện tử.
      </P>
      <P>
        <strong>Yêu cầu trình độ:</strong> Vị trí kĩ sư phải có trình độ đại học ngành kĩ thuật
        điện tử, trình độ trung cấp hoặc cao đẳng nghề kĩ thuật điện tử với vị trí kĩ thuật viên và
        trình độ sơ cấp nghề điện tử đối với vị trí thợ điện.
      </P>
      <P>
        <strong>Yêu cầu năng lực:</strong> Có kiến thức chuyên môn về kĩ thuật điện tương ứng với
        vị trí việc làm, có kĩ năng sử dụng thành thạo công cụ, thiết bị hỗ trợ lắp đặt, sử dụng các
        công cụ, dụng cụ bảo hộ, an toàn lao động, tuân thủ các quy chuẩn kĩ thuật và an toàn điện.
      </P>
      <P>
        <strong>Môi trường làm việc:</strong> Thường làm việc trong các công ti cung cấp dịch vụ
        bảo dưỡng, sửa chữa thiết bị điện tử; phòng kĩ thuật của các cơ quan, tổ chức, nhà máy, xí
        nghiệp có sử dụng các thiết bị điện tử.
      </P>

      <div className="mt-6">
        <MatchGame
          title="Ghép nhóm nghề nghiệp với mô tả công việc"
          instructions="Kéo (hoặc bấm) mỗi nhóm nghề nghiệp bên trái vào đúng mô tả công việc tương ứng bên phải."
          items={[
            {
              id: "thiet-ke",
              left: "Thiết kế thiết bị điện tử",
              right:
                "Nghiên cứu, thiết kế bản mạch nguyên lí, mạch in (PCB) và thử nghiệm mạch cho thiết bị điện tử",
            },
            {
              id: "san-xuat",
              left: "Sản xuất, chế tạo thiết bị điện tử",
              right:
                "Sử dụng dây chuyền công nghệ, máy móc để tạo ra thiết bị điện tử từ vật liệu, linh kiện theo bản thiết kế",
            },
            {
              id: "lap-dat",
              left: "Lắp đặt thiết bị điện tử",
              right:
                "Kết nối và kiểm tra hoạt động của thiết bị điện tử riêng lẻ theo tiêu chuẩn kĩ thuật và an toàn",
            },
            {
              id: "van-hanh",
              left: "Vận hành thiết bị điện tử",
              right:
                "Duy trì chế độ làm việc bình thường của thiết bị điện, đáp ứng yêu cầu chất lượng, độ tin cậy và kinh tế",
            },
            {
              id: "bao-duong",
              left: "Bảo dưỡng và sửa chữa",
              right:
                "Kiểm tra, chẩn đoán trạng thái kĩ thuật, theo dõi thường xuyên, ngăn ngừa sự cố và khắc phục hư hỏng",
            },
          ]}
        />
      </div>

      <SectionHeading>
        II — Một số dịch vụ phổ biến trong xã hội có ứng dụng kĩ thuật điện tử
      </SectionHeading>
      <P>
        Xã hội hiện nay có nhiều loại hình dịch vụ. Trong đó, có một số loại hình dịch vụ phổ biến
        và thiết yếu có ứng dụng kĩ thuật điện tử. Một trong số các loại hình dịch vụ đó có thể kể
        đến như:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Dịch vụ viễn thông">
          bao gồm dịch vụ như nhắn tin, thoại, fax, thư điện tử, internet, truyền hình hội nghị,...
          được thực hiện trên nền tảng các thiết bị điện tử như ti vi, điện thoại, máy tính, vệ
          tinh, hệ thống truyền dẫn cáp quang.
        </Bullet>
        <Bullet label="Dịch vụ tài chính">
          bao gồm dịch vụ như sử dụng thẻ điện tử để thực hiện các giao dịch tự động từ máy rút
          tiền tự động (ATM), dịch vụ ngân hàng điện tử (Smartbanking) và thương mại điện tử được
          thực hiện thông qua các thiết bị điện tử có kết nối internet như máy tính hay điện thoại
          thông minh.
        </Bullet>
        <Bullet label="Dịch vụ trong đào tạo">
          bao gồm dịch vụ như giáo dục trực tuyến, học liệu điện tử được triển khai trên công nghệ
          số với các thiết bị điện tử có kết nối internet như máy tính hay điện thoại thông minh.
        </Bullet>
        <Bullet label="Dịch vụ trong giao thông">
          bao gồm dịch vụ như đặt vé trực tuyến, giám sát các phương tiện tham gia giao thông, hệ
          thống thanh toán tự động qua trạm thu phí (ETC), Google Maps, hệ thống tàu điện hiện đại.
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Khách hàng sử dụng dịch vụ nào để nhắn tin và gọi điện bằng điện thoại di động?
        </Callout>
      </div>

      <SectionHeading>Luyện tập</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>
          Kĩ sư điện tử có những nhiệm vụ gì trong các ngành nghề thuộc lĩnh vực kĩ thuật điện tử?
        </Bullet>
        <Bullet>
          Kĩ sư điện tử, kĩ thuật viên kĩ thuật điện tử và thợ điện tử trong các ngành nghề thuộc
          lĩnh vực kĩ thuật điện tử tương ứng với trình độ đào tạo nào?
        </Bullet>
        <Bullet>
          Kể tên dịch vụ có ứng dụng kĩ thuật điện tử để thực hiện được các yêu cầu sau: a) Đặt vé
          máy bay trực tuyến. b) Sử dụng gói cước dữ liệu 4G. c) Thanh toán trực tuyến bằng tài
          khoản cá nhân.
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="van-dung">
          Đánh giá mức độ phù hợp của bản thân với các ngành nghề thuộc lĩnh vực kĩ thuật điện tử.
        </Callout>
      </div>
    </article>
  );
}
