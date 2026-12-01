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

export function Bai2Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>Nhận biết được một số ngành nghề thuộc lĩnh vực kĩ thuật điện.</Bullet>
        </ul>
      </Callout>

      <P>
        Kĩ thuật điện đóng vai trò quan trọng trong việc cung cấp hệ thống điện, thiết bị điện cho
        các ngành kinh tế, công nghiệp, cơ sở hạ tầng và cuộc sống hằng ngày. Sự phát triển mạnh mẽ
        và đầy triển vọng của lĩnh vực này tạo ra nhiều cơ hội việc làm. Nghề nghiệp trong lĩnh vực
        kĩ thuật điện rất đa dạng, gắn với 5 nhóm công việc chủ yếu: thiết kế điện, sản xuất và chế
        tạo thiết bị điện, lắp đặt điện, vận hành điện, và bảo dưỡng – sửa chữa điện.
      </P>

      <figure className="mt-6 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-2-tho-dien-lam-viec.jpg")}
          alt="Thợ điện đang sửa chữa động cơ điện"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Một thợ điện đang sửa chữa động cơ điện — công việc thuộc nhóm bảo dưỡng, sửa chữa điện.
          Nguồn: Wikimedia Commons (U.S. Navy, ảnh thuộc phạm vi công cộng).
        </figcaption>
      </figure>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Quan sát hình ảnh thực tế về những người làm việc trong ngành điện ở xung quanh em (thợ
          điện lắp đặt dây, kĩ sư kiểm tra tủ điện, công nhân lắp ráp thiết bị điện,...) và kể tên
          các công việc em nhận ra được.
        </Callout>
      </div>

      <SectionHeading>I — Thiết kế điện</SectionHeading>
      <SubHeading>Mô tả công việc</SubHeading>
      <P>
        Thiết kế điện là việc nghiên cứu, ứng dụng các kiến thức về kĩ thuật điện và các phương
        pháp tính toán để phân tích, thiết kế, lựa chọn vật liệu, thiết bị điện cho các hệ thống
        điện, thiết bị điện, đảm bảo các yêu cầu kinh tế, kĩ thuật, công năng sử dụng và tính thẩm
        mĩ. Sản phẩm của công việc thiết kế là các bản vẽ sơ đồ mạch điện và các tài liệu kĩ thuật
        mô tả hệ thống điện. Nhóm công việc này gồm: kĩ sư (nghiên cứu, tư vấn và thiết kế hệ thống
        điện, thiết bị điện) và kĩ thuật viên (hỗ trợ nghiên cứu, phát triển thiết bị điện, thiết
        kế hệ thống điện và mạch điện có độ phức tạp thấp).
      </P>
      <SubHeading>Yêu cầu trình độ</SubHeading>
      <P>Trình độ đại học ngành kĩ thuật điện đối với vị trí kĩ sư; trình độ trung cấp hoặc cao đẳng nghề kĩ thuật điện đối với vị trí kĩ thuật viên.</P>
      <SubHeading>Yêu cầu năng lực</SubHeading>
      <P>
        Có kiến thức chuyên môn về kĩ thuật điện, hệ thống điện và thiết bị điện tương ứng với vị
        trí việc làm; am hiểu các phương pháp tính toán và quy chuẩn kĩ thuật liên quan; thành thạo
        kĩ năng sử dụng các phần mềm thiết kế điện; có năng lực giải quyết vấn đề và sáng tạo.
      </P>
      <SubHeading>Môi trường làm việc</SubHeading>
      <P>
        Phòng kĩ thuật của các công ti tư vấn, thiết kế điện; công ti xây lắp công trình công
        nghiệp và dân dụng; công ti năng lượng; các trường đại học và viện nghiên cứu.
      </P>

      <SectionHeading>II — Sản xuất, chế tạo thiết bị điện</SectionHeading>
      <SubHeading>Mô tả công việc</SubHeading>
      <P>
        Là việc sử dụng các dây chuyền công nghệ hoặc máy và công cụ hỗ trợ để tạo ra các thiết bị
        điện từ vật liệu, linh kiện ban đầu theo quy trình sản xuất. Nhóm công việc gồm: kĩ sư sản
        xuất (tổ chức vận hành, đảm bảo kĩ thuật hệ thống sản xuất tối ưu, hiệu quả), kĩ sư quản lí
        chất lượng (kiểm soát chất lượng sản phẩm) và thợ sản xuất, chế tạo (thao tác các công việc
        cụ thể trong dây chuyền). Ví dụ, sản xuất đèn LED chiếu sáng gồm: kiểm tra linh kiện đầu
        vào; lắp ráp và hàn linh kiện; kiểm tra đặc tính kĩ thuật, chất lượng thành phẩm; đóng gói
        sản phẩm đạt chất lượng.
      </P>
      <SubHeading>Yêu cầu trình độ</SubHeading>
      <P>Trình độ đại học ngành kĩ thuật điện với vị trí kĩ sư; trình độ trung cấp hoặc cao đẳng nghề kĩ thuật điện với vị trí thợ.</P>
      <SubHeading>Yêu cầu năng lực</SubHeading>
      <P>
        Có kiến thức về kĩ thuật điện, hệ thống điện và thiết bị điện; am hiểu quy trình, quy chuẩn
        kĩ thuật trong sản xuất, chế tạo; có kĩ năng sử dụng máy sản xuất và thiết bị đo lường để
        kiểm tra, đánh giá chất lượng; kĩ năng sử dụng thiết bị bảo hộ lao động; tuân thủ quy trình
        sản xuất và quy tắc an toàn lao động.
      </P>
      <SubHeading>Môi trường làm việc</SubHeading>
      <P>
        Nhà máy, xưởng sản xuất mô tơ, máy phát điện, máy biến áp, thiết bị phân phối và điều khiển
        điện; sản xuất pin và ắc quy; sản xuất dây và thiết bị dây dẫn; sản xuất thiết bị chiếu
        sáng, đồ điện dân dụng và các thiết bị điện khác.
      </P>

      <SectionHeading>III — Lắp đặt điện</SectionHeading>
      <SubHeading>Mô tả công việc</SubHeading>
      <P>
        Là việc thi công, lắp đặt, kết nối đường dây điện và thiết bị điện cho các hệ thống điện,
        công trình điện theo hồ sơ thiết kế, quy chuẩn kĩ thuật và an toàn điện. Nhóm công việc
        gồm: kĩ sư thi công điện (chỉ huy, giám sát thi công), kĩ thuật viên lắp đặt điện (thi công
        và lắp đặt) và thợ điện (lắp đặt điện).
      </P>
      <SubHeading>Yêu cầu trình độ</SubHeading>
      <P>
        Trình độ đại học ngành kĩ thuật điện với vị trí kĩ sư; trình độ trung cấp hoặc cao đẳng
        nghề với vị trí kĩ thuật viên; trình độ sơ cấp nghề điện với vị trí thợ điện.
      </P>
      <SubHeading>Yêu cầu năng lực</SubHeading>
      <P>
        Có kiến thức về kĩ thuật điện, hệ thống điện và thiết bị điện phù hợp vị trí việc làm; kĩ
        năng đọc hiểu sơ đồ thiết kế điện; kĩ năng lắp đặt điện và sử dụng công cụ hỗ trợ lắp đặt;
        kĩ năng sử dụng thiết bị đo lường, kiểm tra mạch điện; kĩ năng sử dụng dụng cụ bảo hộ, an
        toàn điện; tuân thủ quy chuẩn kĩ thuật và an toàn điện.
      </P>
      <SubHeading>Môi trường làm việc</SubHeading>
      <P>
        Làm việc tại hiện trường, trong các công ti điện lực; công ti chiếu sáng đô thị; công ti
        xây lắp công trình điện dân dụng và công nghiệp; bộ phận quản lí hệ thống điện của các toà
        nhà, nhà máy, cơ quan, xí nghiệp.
      </P>

      <SectionHeading>IV — Vận hành điện</SectionHeading>
      <SubHeading>Mô tả công việc</SubHeading>
      <P>
        Là các hoạt động nhằm duy trì chế độ làm việc bình thường của hệ thống điện, đáp ứng yêu
        cầu chất lượng, độ tin cậy và kinh tế. Công việc vận hành điện có phạm vi rộng, từ vận hành
        nhà máy điện, lưới truyền tải, phân phối điện đến các mạng điện sản xuất, sinh hoạt. Nhóm
        công việc gồm: kĩ sư (chỉ đạo, tổ chức vận hành hệ thống điện) và kĩ thuật viên (vận hành
        hệ thống điện).
      </P>
      <SubHeading>Yêu cầu trình độ</SubHeading>
      <P>Trình độ đại học ngành kĩ thuật điện đối với vị trí kĩ sư; trình độ trung cấp hoặc cao đẳng nghề kĩ thuật điện đối với vị trí kĩ thuật viên.</P>
      <SubHeading>Yêu cầu năng lực</SubHeading>
      <P>
        Có kiến thức về kĩ thuật điện, hệ thống điện và thiết bị điện; nắm vững thông số kĩ thuật,
        quy trình vận hành và các quy định, quy chuẩn an toàn trong ngành điện; biết cách xử lí,
        đảm bảo an toàn điện; có tư duy logic, nhận biết được các nguy hiểm tiềm ẩn liên quan đến
        hệ thống điện và thiết bị điện.
      </P>
      <SubHeading>Môi trường làm việc</SubHeading>
      <P>
        Phòng điều hành, quản lí điện của các công ti điện lực; công ti chiếu sáng đô thị; bộ phận
        quản lí hệ thống điện trong các toà nhà, nhà máy, xí nghiệp, cơ quan, tổ chức.
      </P>

      <SectionHeading>V — Bảo dưỡng và sửa chữa điện</SectionHeading>
      <SubHeading>Mô tả công việc</SubHeading>
      <P>
        Bảo dưỡng điện là hoạt động thường kì nhằm duy trì hệ thống điện, thiết bị điện hoạt động
        bình thường, tránh hỏng hóc. Sửa chữa điện là hoạt động thực hiện khi có sự cố nhằm phục
        hồi hệ thống điện, thiết bị điện trở lại trạng thái hoạt động bình thường. Nhóm công việc
        gồm: kĩ sư (xác định phương pháp bảo trì và sửa chữa), kĩ thuật viên (giám sát kĩ thuật và
        thực hiện bảo trì, sửa chữa) và thợ điện (thực hiện bảo trì, sửa chữa).
      </P>
      <SubHeading>Yêu cầu trình độ</SubHeading>
      <P>
        Trình độ đại học ngành kĩ thuật điện với vị trí kĩ sư; trình độ trung cấp hoặc cao đẳng
        nghề kĩ thuật điện với vị trí kĩ thuật viên; trình độ sơ cấp nghề điện với vị trí thợ điện.
      </P>
      <SubHeading>Yêu cầu năng lực</SubHeading>
      <P>
        Có kiến thức chuyên môn về kĩ thuật điện tương ứng với vị trí việc làm; am hiểu về hệ thống
        điện và thiết bị điện; thành thạo sử dụng thiết bị đo, thiết bị chẩn đoán lỗi; có tư duy
        logic, khả năng suy luận, chẩn đoán lỗi; kĩ năng sử dụng dụng cụ bảo hộ, an toàn điện; tuân
        thủ quy chuẩn kĩ thuật và an toàn điện.
      </P>
      <SubHeading>Môi trường làm việc</SubHeading>
      <P>
        Các công ti cung cấp dịch vụ bảo dưỡng, sửa chữa điện; công ti vận hành lưới điện; đơn vị
        vận hành mạng điện trong các toà nhà, cơ quan, xí nghiệp, mạng điện công nghiệp, mạng điện
        chiếu sáng đô thị.
      </P>

      <div className="mt-6">
        <MatchGame
          title="Ghép nhóm nghề với môi trường làm việc"
          instructions="Kéo (hoặc bấm chọn) tên nhóm nghề bên trái khớp với môi trường làm việc phù hợp bên phải."
          items={[
            {
              id: "thiet-ke",
              left: "Thiết kế điện",
              right: "Phòng kĩ thuật của công ti tư vấn, thiết kế điện; viện nghiên cứu",
            },
            {
              id: "san-xuat",
              left: "Sản xuất, chế tạo thiết bị điện",
              right: "Nhà máy, xưởng sản xuất mô tơ, máy phát điện, máy biến áp",
            },
            {
              id: "lap-dat",
              left: "Lắp đặt điện",
              right: "Hiện trường thi công, công ti xây lắp công trình điện",
            },
            {
              id: "van-hanh",
              left: "Vận hành điện",
              right: "Phòng điều hành, quản lí điện của công ti điện lực",
            },
            {
              id: "bao-duong",
              left: "Bảo dưỡng và sửa chữa điện",
              right: "Công ti dịch vụ bảo dưỡng, sửa chữa điện; công ti vận hành lưới điện",
            },
          ]}
        />
      </div>

      <SectionHeading>Luyện tập</SectionHeading>
      <P>
        Hãy chọn các nội dung dưới đây cho phù hợp với vị trí kĩ sư, kĩ thuật viên và thợ trong
        lĩnh vực kĩ thuật điện:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="A">Có trình độ trung cấp hoặc cao đẳng nghề kĩ thuật điện.</Bullet>
        <Bullet label="B">Có trình độ đại học ngành kĩ thuật điện trở lên.</Bullet>
        <Bullet label="C">Có trình độ sơ cấp nghề kĩ thuật điện.</Bullet>
        <Bullet label="D">
          Có nhiệm vụ trực tiếp lắp đặt, bảo trì, sửa chữa hệ thống điện, đường dây truyền tải
          điện, máy và thiết bị điện.
        </Bullet>
        <Bullet label="E">
          Có nhiệm vụ nghiên cứu, tư vấn, chỉ đạo xây dựng, vận hành, bảo trì và sửa chữa hệ thống
          điện, linh kiện, động cơ và thiết bị điện; nghiên cứu và tư vấn về các khía cạnh công
          nghệ của vật liệu, sản phẩm và quy trình kĩ thuật điện.
        </Bullet>
        <Bullet label="G">
          Có nhiệm vụ hỗ trợ nghiên cứu, thiết kế, sản xuất, lắp ráp, xây dựng, vận hành, bảo trì
          và sửa chữa thiết bị điện và hệ thống phân phối điện.
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="van-dung">
          Đọc một thông báo tuyển dụng thực tế trong lĩnh vực kĩ thuật điện (ví dụ: vị trí thiết kế
          hệ thống điện hạ tầng ngoài nhà, yêu cầu tốt nghiệp đại học ngành điện, am hiểu quy chuẩn
          thiết kế, sử dụng thành thạo phần mềm AutoCAD và phần mềm thiết kế điện) và cho biết công
          việc được mô tả phù hợp với vị trí việc làm nào (kĩ sư, kĩ thuật viên hay thợ điện) đã
          học trong bài.
        </Callout>
      </div>
    </article>
  );
}
