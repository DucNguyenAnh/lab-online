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
];

export function getPracticeBySlug(slug: string): Practice | undefined {
  return practices.find((practice) => practice.slug === slug);
}
