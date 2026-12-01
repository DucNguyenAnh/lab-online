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
    slug: "bai-8-he-thong-dien-trong-gia-dinh",
    number: "8",
    title: "Hệ thống điện trong gia đình",
    subject: "Công nghệ - Điện tử",
    grade: "Lớp 12",
    curriculum: "Kết nối tri thức với cuộc sống",
    summary:
      "Tìm hiểu cấu trúc chung của hệ thống điện trong gia đình, cách đọc và vẽ sơ đồ nguyên lí, sơ đồ lắp đặt theo đúng kí hiệu tiêu chuẩn TCVN.",
  },
];

export function getLessonBySlug(slug: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.slug === slug);
}
