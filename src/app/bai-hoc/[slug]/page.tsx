import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Navbar } from "@/components/sites/lab-online/navbar";
import { Footer } from "@/components/sites/lab-online/footer";
import { Bai8Content } from "@/components/sites/lab-online/lessons/bai-8";
import { lessons, getLessonBySlug } from "@/lib/sites/lab-online/lessons";

const CONTENT: Record<string, React.ComponentType> = {
  "bai-8-he-thong-dien-trong-gia-dinh": Bai8Content,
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
          <nav className="flex items-center gap-1.5 text-xs font-medium text-[#505a68]">
            <Link href="/" className="hover:text-[#151515]">Trang chủ</Link>
            <ChevronRight className="size-3.5" />
            <Link href="/bai-hoc" className="hover:text-[#151515]">Bài học</Link>
            <ChevronRight className="size-3.5" />
            <span className="text-[#151515]">Bài {lesson.number}</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full border-2 border-[#151515] bg-[#eef2f6] px-2.5 py-1 text-xs font-bold text-[#151515]">
              {lesson.subject} • {lesson.grade}
            </span>
            <span className="rounded-full border-2 border-[#151515] bg-[#dcfce7] px-2.5 py-1 text-xs font-bold text-[#151515]">
              {lesson.curriculum}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-[#151515] sm:text-3xl">
            Bài {lesson.number}: {lesson.title}
          </h1>

          <div className="mt-8 rounded-2xl border-2 border-[#151515] bg-white p-6 shadow-[6px_6px_0px_#151515] sm:p-8">
            <Content />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
