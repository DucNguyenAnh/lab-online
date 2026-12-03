import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Navbar } from "@/components/sites/lab-online/navbar";
import { Footer } from "@/components/sites/lab-online/footer";
import { StaircaseCircuitPractice } from "@/components/sites/lab-online/practices/staircase-circuit-page";
import { OhmLawPractice } from "@/components/sites/lab-online/practices/ohm-law-page";
import { LogicGatesPractice } from "@/components/sites/lab-online/practices/logic-gates-page";
import { ArduinoLabPractice } from "@/components/sites/lab-online/practices/arduino-lab-page";
import { ACCurrentDetectorPractice } from "@/components/sites/lab-online/practices/ac-current-detector-page";
import { InvertingAmpPractice } from "@/components/sites/lab-online/practices/inverting-amp-page";
import { practices, getPracticeBySlug } from "@/lib/sites/lab-online/practices";

const CONTENT: Record<string, React.ComponentType> = {
  "mach-dien-cau-thang": StaircaseCircuitPractice,
  "dinh-luat-ohm": OhmLawPractice,
  "dien-tu-so": LogicGatesPractice,
  "lap-trinh-arduino": ArduinoLabPractice,
  "mach-phat-hien-dong-dien-xoay-chieu": ACCurrentDetectorPractice,
  "mach-khuech-dai-dao": InvertingAmpPractice,
};

export function generateStaticParams() {
  return practices.map((practice) => ({ slug: practice.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const practice = getPracticeBySlug(slug);
  if (!practice) return {};
  return {
    title: `${practice.title} | Lab Online`,
    description: practice.summary,
  };
}

export default async function PracticeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const practice = getPracticeBySlug(slug);
  const Content = CONTENT[slug];
  if (!practice || !Content) notFound();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 bg-dot-grid">
        <div className="mx-auto max-w-[1400px] px-3 py-6 sm:px-6">
          <nav className="flex items-center gap-1.5 text-xs font-medium text-[#5b5568]">
            <Link href="/" className="hover:text-[#211d35]">Trang chủ</Link>
            <ChevronRight className="size-3.5" />
            <Link href="/labs" className="hover:text-[#211d35]">Bài thực hành</Link>
            <ChevronRight className="size-3.5" />
            <span className="text-[#211d35]">{practice.title}</span>
          </nav>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-extrabold leading-tight tracking-tight text-[#211d35] sm:text-2xl">
              {practice.title}
            </h1>
            <span className="rounded-full border-2 border-[#211d35] bg-[#f1eefa] px-2.5 py-1 text-xs font-bold text-[#211d35]">
              {practice.subject} • {practice.grade}
            </span>
          </div>

          <div className="mt-4">
            <Content />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
