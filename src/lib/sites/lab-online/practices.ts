export interface Practice {
  slug: string;
  title: string;
  subject: string;
  grade: string;
  summary: string;
  status: "ready" | "coming-soon";
}

export const practices: Practice[] = [
  {
    slug: "mach-dien-cau-thang",
    title: "Mạch điện cầu thang",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    summary:
      "Tự tay nối dây Nguồn, Aptomat, 2 công tắc 3 cực và bóng đèn trên bảng mạch ảo. Cấp nguồn để kiểm tra mạch chạy đúng, hoặc phát hiện chập mạch khi lắp sai.",
    status: "ready",
  },
  {
    slug: "dinh-luat-ohm",
    title: "Định luật Ohm & Vạch màu điện trở",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    summary:
      "Đọc giá trị điện trở qua 4 vạch màu, sau đó chỉnh điện áp nguồn để khảo sát định luật Ohm U = I·R qua đồ thị trực quan và thử thách tính nhanh.",
    status: "ready",
  },
  {
    slug: "dien-tu-so",
    title: "Điện tử số & Cổng logic",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    summary:
      "Tương tác với các cổng AND, OR, NOT, NAND, NOR, XOR qua bảng chân trị trực quan, sau đó tự ghép nhiều cổng lại thành một mạch điện tử số hoàn chỉnh trong phần thực hành tổng.",
    status: "ready",
  },
  {
    slug: "lap-trinh-arduino",
    title: "Lập trình Arduino",
    subject: "Công nghệ - Tin học",
    grade: "Lớp 12",
    summary:
      "Viết mã Arduino thật (setup/loop, digitalWrite, digitalRead, delay, Serial…) và chạy mô phỏng ngay trên trình duyệt qua 4 bài: nhấp nháy LED, điều khiển đèn giao thông, cảm biến chuyển động PIR và đèn tự động theo ánh sáng.",
    status: "ready",
  },
  {
    slug: "mach-phat-hien-dong-dien-xoay-chieu",
    title: "Mạch phát hiện dòng điện xoay chiều",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    summary:
      "Bật dòng điện trong một dây dẫn, đưa cuộn cảm L lại gần để khảo sát hiện tượng cảm ứng điện từ làm sáng LED — đúng mạch thực hành của Bài 17.",
    status: "ready",
  },
  {
    slug: "mach-khuech-dai-dao",
    title: "Mạch khuếch đại đảo (LM741)",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    summary:
      "Chọn số pin 1,5V và cực tính để tạo U_vào, cấp nguồn ±12V cho IC LM741 rồi đo U_ra trên đồng hồ vạn năng — đúng quy trình thực hành của Bài 20.",
    status: "ready",
  },
];

export function getPracticeBySlug(slug: string): Practice | undefined {
  return practices.find((practice) => practice.slug === slug);
}
