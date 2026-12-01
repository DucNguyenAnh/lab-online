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
      "Viết mã Arduino thật (setup/loop, digitalWrite, digitalRead, delay, Serial…) và chạy mô phỏng ngay trên trình duyệt qua 3 bài: nhấp nháy LED, điều khiển đèn giao thông và cảm biến chuyển động PIR.",
    status: "ready",
  },
];

export function getPracticeBySlug(slug: string): Practice | undefined {
  return practices.find((practice) => practice.slug === slug);
}
