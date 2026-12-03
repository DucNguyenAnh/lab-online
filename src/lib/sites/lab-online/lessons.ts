export interface Lesson {
  slug: string;
  number: string;
  title: string;
  subject: string;
  grade: string;
  curriculum: string;
  summary: string;
}

export const lessons: Lesson[] = [
  {
    slug: "bai-1-gioi-thieu-tong-quan-ve-ki-thuat-dien",
    number: "1",
    title: "Giới thiệu tổng quan về kĩ thuật điện",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Tìm hiểu khái niệm kĩ thuật điện, vị trí – vai trò của nó trong sản xuất và đời sống, cùng các xu hướng phát triển mới như lưới điện thông minh, nhà máy thông minh và xe điện.",
  },
  {
    slug: "bai-2-nganh-nghe-trong-linh-vuc-ki-thuat-dien",
    number: "2",
    title: "Ngành nghề trong lĩnh vực kĩ thuật điện",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Tìm hiểu 5 nhóm nghề nghiệp chính trong lĩnh vực kĩ thuật điện (thiết kế, sản xuất - chế tạo, lắp đặt, vận hành, bảo dưỡng - sửa chữa điện) cùng yêu cầu trình độ, năng lực và môi trường làm việc của từng vị trí.",
  },
  {
    slug: "bai-3-mach-dien-xoay-chieu-ba-pha",
    number: "3",
    title: "Mạch điện xoay chiều ba pha",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Tìm hiểu nguyên lí tạo ra dòng điện xoay chiều ba pha, hai cách nối nguồn/tải hình sao và hình tam giác, và cách tính các thông số dòng điện, điện áp dây – pha trong mạch ba pha đối xứng.",
  },
  {
    slug: "bai-4-he-thong-dien-quoc-gia",
    number: "4",
    title: "Hệ thống điện quốc gia",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Tìm hiểu cấu trúc chung và vai trò của nguồn điện, lưới điện (truyền tải và phân phối), tải tiêu thụ trong hệ thống điện quốc gia, cùng các cấp điện áp từ hạ áp đến siêu cao áp.",
  },
  {
    slug: "bai-5-san-xuat-dien-nang",
    number: "5",
    title: "Sản xuất điện năng",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Tìm hiểu các phương pháp sản xuất điện năng chủ yếu — thuỷ điện, nhiệt điện, điện hạt nhân, điện gió, điện mặt trời — cùng ưu điểm, hạn chế của từng phương pháp.",
  },
  {
    slug: "bai-6-mang-dien-san-xuat-quy-mo-nho",
    number: "6",
    title: "Mạng điện sản xuất quy mô nhỏ",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Tìm hiểu cấu trúc chung của mạng điện sản xuất quy mô nhỏ và vai trò của trạm biến áp, các tủ điện phân phối, tủ điện động lực, tủ điện chiếu sáng trong một xưởng sản xuất.",
  },
  {
    slug: "bai-7-mang-dien-ha-ap-dung-trong-sinh-hoat",
    number: "7",
    title: "Mạng điện hạ áp dùng trong sinh hoạt",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Tìm hiểu sơ đồ mạng điện hạ áp từ trạm biến áp, tủ điện phân phối tổng/khu vực đến hộ gia đình, cùng các thông số kĩ thuật (điện áp, tần số, công suất) theo tiêu chuẩn thực tế.",
  },
  {
    slug: "bai-8-he-thong-dien-trong-gia-dinh",
    number: "8",
    title: "Hệ thống điện trong gia đình",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Tìm hiểu cấu trúc chung của hệ thống điện trong gia đình, cách đọc và vẽ sơ đồ nguyên lí, sơ đồ lắp đặt theo đúng kí hiệu tiêu chuẩn TCVN.",
  },
  {
    slug: "bai-9-thiet-bi-dien-trong-he-thong-dien-gia-dinh",
    number: "9",
    title: "Thiết bị điện trong hệ thống điện gia đình",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Tìm hiểu chức năng, thông số kĩ thuật của công tơ, cầu dao, aptomat, ổ cắm, công tắc, dây dẫn điện, và cách tính toán, lựa chọn tiết diện dây dẫn cùng dòng điện định mức của aptomat cho các thiết bị trong gia đình.",
  },
  {
    slug: "bai-10-thiet-ke-va-lap-dat-mach-dien-dieu-khien-trong-gia-dinh",
    number: "10",
    title: "Thiết kế và lắp đặt mạch điện điều khiển đèn sân nhà",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Thiết kế và lắp đặt một mạch điện điều khiển bật/tắt đèn sân nhà từ 2 vị trí bằng công tắc ba cực, theo đúng quy trình từ sơ đồ nguyên lí đến thi công và kiểm tra an toàn.",
  },
  {
    slug: "bai-11-an-toan-dien",
    number: "11",
    title: "An toàn điện",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Tìm hiểu khái niệm an toàn điện và các biện pháp đảm bảo an toàn trong thiết kế, lắp đặt, sử dụng và bảo dưỡng, sửa chữa hệ thống điện gia đình.",
  },
  {
    slug: "bai-12-tiet-kiem-dien-nang",
    number: "12",
    title: "Tiết kiệm điện năng",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Tìm hiểu khái niệm tiết kiệm điện năng và các biện pháp cụ thể trong thiết kế, lựa chọn - lắp đặt thiết bị, sử dụng điện và xây dựng nhà ở để giảm tiêu thụ điện mà vẫn đáp ứng nhu cầu sử dụng.",
  },
  {
    slug: "bai-13-khai-quat-ve-ki-thuat-dien-tu",
    number: "13",
    title: "Khái quát về kĩ thuật điện tử",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Tìm hiểu khái niệm kĩ thuật điện tử, vị trí – vai trò của nó đối với sản xuất và đời sống, cùng triển vọng phát triển với robot, máy thông minh và công nghệ số.",
  },
  {
    slug: "bai-14-nganh-nghe-va-dich-vu-trong-linh-vuc-ki-thuat-dien-tu",
    number: "14",
    title: "Ngành nghề và dịch vụ trong lĩnh vực kĩ thuật điện tử",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Tìm hiểu 5 nhóm nghề nghiệp trong lĩnh vực kĩ thuật điện tử (thiết kế, sản xuất - chế tạo, lắp đặt, vận hành, bảo dưỡng - sửa chữa) cùng các dịch vụ phổ biến ứng dụng kĩ thuật điện tử trong xã hội.",
  },
  {
    slug: "bai-15-dien-tro-tu-dien-va-cuon-cam",
    number: "15",
    title: "Điện trở, tụ điện và cuộn cảm",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Tìm hiểu kí hiệu, công dụng, thông số kĩ thuật và cách đọc số liệu của ba linh kiện điện tử cơ bản: điện trở, tụ điện và cuộn cảm.",
  },
  {
    slug: "bai-16-diode-transistor-va-mach-tich-hop-ic",
    number: "16",
    title: "Diode, transistor và mạch tích hợp IC",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Tìm hiểu kí hiệu, công dụng, thông số kĩ thuật của diode và transistor lưỡng cực, cùng cách nhận biết, phân loại mạch tích hợp IC.",
  },
  {
    slug: "bai-17-thuc-hanh-mach-phat-hien-dong-dien-xoay-chieu-trong-day-dan",
    number: "17",
    title: "Thực hành: Mạch phát hiện dòng điện xoay chiều trong dây dẫn",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Lắp ráp và khảo sát hoạt động của mạch phát hiện dòng điện xoay chiều trong dây dẫn, sử dụng cuộn cảm, tụ điện, transistor và LED trên mạch thử.",
  },
  {
    slug: "bai-18-gioi-thieu-ve-dien-tu-tuong-tu",
    number: "18",
    title: "Giới thiệu về điện tử tương tự",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Tìm hiểu khái niệm tín hiệu tương tự và một số mạch xử lí tín hiệu tương tự cơ bản: khuếch đại biên độ, điều chế biên độ và giải điều chế biên độ.",
  },
  {
    slug: "bai-19-khuech-dai-thuat-toan",
    number: "19",
    title: "Khuếch đại thuật toán",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Tìm hiểu kí hiệu, nguyên lí làm việc và các ứng dụng cơ bản của khuếch đại thuật toán: khuếch đại đảo, không đảo, cộng, trừ và so sánh.",
  },
  {
    slug: "bai-20-thuc-hanh-mach-khuech-dai-dao",
    number: "20",
    title: "Thực hành: Mạch khuếch đại đảo",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Lắp ráp và khảo sát hoạt động của mạch khuếch đại đảo sử dụng IC khuếch đại thuật toán LM741, đo và so sánh điện áp lối ra với tính toán lí thuyết.",
  },
  {
    slug: "bai-21-tin-hieu-so-va-cac-cong-logic-co-ban",
    number: "21",
    title: "Tín hiệu số và các cổng logic cơ bản",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Tìm hiểu khái niệm tín hiệu số, các tham số đặc trưng, khái niệm cổng logic và năm cổng logic cơ bản: OR, AND, NOT, NOR, NAND.",
  },
  {
    slug: "bai-22-mot-so-mach-xu-li-tin-hieu-trong-dien-tu-so",
    number: "22",
    title: "Một số mạch xử lí tín hiệu trong điện tử số",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Tìm hiểu mạch logic tổ hợp (mạch so sánh), mạch dãy (Flip-Flop D) và nguyên lí hoạt động của mạch đếm nhị phân.",
  },
  {
    slug: "bai-23-thuc-hanh-lap-rap-kiem-tra-mach-bao-chay-su-dung-cac-cong-logic-co-ban",
    number: "23",
    title: "Thực hành: Lắp ráp, kiểm tra mạch báo cháy sử dụng các cổng logic cơ bản",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Lắp ráp và khảo sát hoạt động của một mạch báo cháy dùng cảm biến khói, cảm biến nhiệt phối hợp với các cổng logic AND, OR, NOT cơ bản.",
  },
  {
    slug: "bai-24-khai-quat-ve-vi-dieu-khien",
    number: "24",
    title: "Khái quát về vi điều khiển",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Tìm hiểu khái niệm, phân loại, ứng dụng của vi điều khiển, cùng sơ đồ chức năng và vai trò của CPU, bộ nhớ, khối đầu vào/đầu ra.",
  },
  {
    slug: "bai-25-bo-mach-lap-trinh-vi-dieu-khien",
    number: "25",
    title: "Bo mạch lập trình vi điều khiển",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Tìm hiểu cấu trúc, ứng dụng của bo mạch lập trình vi điều khiển (ví dụ Arduino Uno) và công cụ lập trình tích hợp (IDE) cho vi điều khiển.",
  },
  {
    slug: "bai-26-thuc-hanh-lap-rap-kiem-tra-mach-tu-dong-dieu-chinh-cuong-do-sang-cua-led-theo-moi-truong-xung-quanh",
    number: "26",
    title: "Thực hành: Thiết kế, lắp ráp, kiểm tra mạch tự động điều chỉnh cường độ sáng của LED theo môi trường xung quanh",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Thiết kế, lắp ráp và lập trình mạch điện tử dùng bo mạch Arduino Uno để tự động điều chỉnh cường độ sáng của LED theo mức ánh sáng môi trường đo được qua điện trở quang.",
  },
];

export function getLessonBySlug(slug: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.slug === slug);
}
