import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Navbar } from "@/components/sites/lab-online/navbar";
import { Footer } from "@/components/sites/lab-online/footer";
import { Bai1Content } from "@/components/sites/lab-online/lessons/bai-1";
import { Bai2Content } from "@/components/sites/lab-online/lessons/bai-2";
import { Bai3Content } from "@/components/sites/lab-online/lessons/bai-3";
import { Bai4Content } from "@/components/sites/lab-online/lessons/bai-4";
import { Bai5Content } from "@/components/sites/lab-online/lessons/bai-5";
import { Bai6Content } from "@/components/sites/lab-online/lessons/bai-6";
import { Bai7Content } from "@/components/sites/lab-online/lessons/bai-7";
import { Bai8Content } from "@/components/sites/lab-online/lessons/bai-8";
import { Bai9Content } from "@/components/sites/lab-online/lessons/bai-9";
import { Bai10Content } from "@/components/sites/lab-online/lessons/bai-10";
import { Bai11Content } from "@/components/sites/lab-online/lessons/bai-11";
import { Bai12Content } from "@/components/sites/lab-online/lessons/bai-12";
import { Bai13Content } from "@/components/sites/lab-online/lessons/bai-13";
import { Bai14Content } from "@/components/sites/lab-online/lessons/bai-14";
import { Bai15Content } from "@/components/sites/lab-online/lessons/bai-15";
import { Bai16Content } from "@/components/sites/lab-online/lessons/bai-16";
import { Bai17Content } from "@/components/sites/lab-online/lessons/bai-17";
import { Bai18Content } from "@/components/sites/lab-online/lessons/bai-18";
import { Bai19Content } from "@/components/sites/lab-online/lessons/bai-19";
import { Bai20Content } from "@/components/sites/lab-online/lessons/bai-20";
import { Bai21Content } from "@/components/sites/lab-online/lessons/bai-21";
import { Bai22Content } from "@/components/sites/lab-online/lessons/bai-22";
import { Bai23Content } from "@/components/sites/lab-online/lessons/bai-23";
import { Bai24Content } from "@/components/sites/lab-online/lessons/bai-24";
import { Bai25Content } from "@/components/sites/lab-online/lessons/bai-25";
import { Bai26Content } from "@/components/sites/lab-online/lessons/bai-26";
import { lessons, getLessonBySlug } from "@/lib/sites/lab-online/lessons";

const CONTENT: Record<string, React.ComponentType> = {
  "bai-1-gioi-thieu-tong-quan-ve-ki-thuat-dien": Bai1Content,
  "bai-2-nganh-nghe-trong-linh-vuc-ki-thuat-dien": Bai2Content,
  "bai-3-mach-dien-xoay-chieu-ba-pha": Bai3Content,
  "bai-4-he-thong-dien-quoc-gia": Bai4Content,
  "bai-5-san-xuat-dien-nang": Bai5Content,
  "bai-6-mang-dien-san-xuat-quy-mo-nho": Bai6Content,
  "bai-7-mang-dien-ha-ap-dung-trong-sinh-hoat": Bai7Content,
  "bai-8-he-thong-dien-trong-gia-dinh": Bai8Content,
  "bai-9-thiet-bi-dien-trong-he-thong-dien-gia-dinh": Bai9Content,
  "bai-10-thiet-ke-va-lap-dat-mach-dien-dieu-khien-trong-gia-dinh": Bai10Content,
  "bai-11-an-toan-dien": Bai11Content,
  "bai-12-tiet-kiem-dien-nang": Bai12Content,
  "bai-13-khai-quat-ve-ki-thuat-dien-tu": Bai13Content,
  "bai-14-nganh-nghe-va-dich-vu-trong-linh-vuc-ki-thuat-dien-tu": Bai14Content,
  "bai-15-dien-tro-tu-dien-va-cuon-cam": Bai15Content,
  "bai-16-diode-transistor-va-mach-tich-hop-ic": Bai16Content,
  "bai-17-thuc-hanh-mach-phat-hien-dong-dien-xoay-chieu-trong-day-dan": Bai17Content,
  "bai-18-gioi-thieu-ve-dien-tu-tuong-tu": Bai18Content,
  "bai-19-khuech-dai-thuat-toan": Bai19Content,
  "bai-20-thuc-hanh-mach-khuech-dai-dao": Bai20Content,
  "bai-21-tin-hieu-so-va-cac-cong-logic-co-ban": Bai21Content,
  "bai-22-mot-so-mach-xu-li-tin-hieu-trong-dien-tu-so": Bai22Content,
  "bai-23-thuc-hanh-lap-rap-kiem-tra-mach-bao-chay-su-dung-cac-cong-logic-co-ban": Bai23Content,
  "bai-24-khai-quat-ve-vi-dieu-khien": Bai24Content,
  "bai-25-bo-mach-lap-trinh-vi-dieu-khien": Bai25Content,
  "bai-26-thuc-hanh-lap-rap-kiem-tra-mach-tu-dong-dieu-chinh-cuong-do-sang-cua-led-theo-moi-truong-xung-quanh": Bai26Content,
};

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);
  if (!lesson) return {};
  return {
    title: `Bài ${lesson.number}: ${lesson.title} | Lab Online`,
    description: lesson.summary,
  };
}

export default async function LessonDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);
  const Content = CONTENT[slug];
  if (!lesson || !Content) notFound();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 bg-dot-grid">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
          <nav className="flex items-center gap-1.5 text-xs font-medium text-[#5b5568]">
            <Link href="/" className="hover:text-[#211d35]">Trang chủ</Link>
            <ChevronRight className="size-3.5" />
            <Link href="/bai-hoc" className="hover:text-[#211d35]">Bài học</Link>
            <ChevronRight className="size-3.5" />
            <span className="text-[#211d35]">Bài {lesson.number}</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full border-2 border-[#211d35] bg-[#f1eefa] px-2.5 py-1 text-xs font-bold text-[#211d35]">
              {lesson.subject} • {lesson.grade}
            </span>
            <span className="rounded-full border-2 border-[#211d35] bg-[#dcfce7] px-2.5 py-1 text-xs font-bold text-[#211d35]">
              {lesson.curriculum}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-[#211d35] sm:text-3xl">
            Bài {lesson.number}: {lesson.title}
          </h1>

          <div className="mt-8 rounded-2xl border-2 border-[#211d35] bg-white p-6 shadow-[6px_6px_0px_#211d35] sm:p-8">
            <Content />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
