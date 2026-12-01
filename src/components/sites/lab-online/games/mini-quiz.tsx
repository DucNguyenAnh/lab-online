"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, PartyPopper } from "lucide-react";
import { cn } from "@/lib/utils";

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
  correctId: string;
  explanation?: string;
}

export function MiniQuiz({
  title,
  questions,
}: {
  title: string;
  questions: QuizQuestion[];
}) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = questions[index];
  const isLast = index === questions.length - 1;

  function pick(optionId: string) {
    if (picked) return;
    setPicked(optionId);
    if (optionId === q.correctId) setScore((s) => s + 1);
  }

  function next() {
    if (isLast) {
      setDone(true);
      return;
    }
    setIndex((i) => i + 1);
    setPicked(null);
  }

  function reset() {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  }

  if (done) {
    const allCorrect = score === questions.length;
    return (
      <div className="rounded-2xl border-2 border-[#211d35] bg-white p-5 shadow-[4px_4px_0px_#211d35] sm:p-6">
        <p className="text-xs font-bold tracking-wide text-[#4f46e5] uppercase">Minigame thực hành</p>
        <h3 className="mt-0.5 text-lg font-extrabold text-[#211d35]">{title}</h3>
        <div
          className={cn(
            "mt-5 flex flex-col items-center gap-2 rounded-xl border-2 border-[#211d35] px-5 py-6 text-center shadow-[3px_3px_0px_#211d35]",
            allCorrect ? "bg-[#dcfce7]" : "bg-[#fef3c7]"
          )}
        >
          {allCorrect && <PartyPopper className="size-6 text-[#16a34a]" />}
          <p className="text-lg font-extrabold text-[#211d35]">
            Kết quả: {score}/{questions.length} câu đúng
          </p>
          <p className="text-sm text-[#5b5568]">
            {allCorrect ? "Xuất sắc! Em nắm rất chắc nội dung bài học." : "Xem lại phần giải thích rồi thử lại nhé."}
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-2 inline-flex items-center gap-1.5 rounded-xl border-2 border-[#211d35] bg-white px-4 py-2 text-xs font-bold text-[#211d35] shadow-[2px_2px_0px_#211d35] transition hover:bg-[#f9f8fc]"
          >
            <RotateCcw className="size-3.5" />
            Làm lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border-2 border-[#211d35] bg-white p-5 shadow-[4px_4px_0px_#211d35] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#4f46e5] uppercase">Minigame thực hành</p>
          <h3 className="mt-0.5 text-lg font-extrabold text-[#211d35]">{title}</h3>
        </div>
        <span className="rounded-full border-2 border-[#211d35] bg-[#f1eefa] px-2.5 py-1 text-xs font-bold text-[#211d35]">
          Câu {index + 1}/{questions.length}
        </span>
      </div>

      <p className="mt-4 text-[15px] font-bold text-[#211d35]">{q.question}</p>

      <div className="mt-3 flex flex-col gap-2">
        {q.options.map((opt) => {
          const isPicked = picked === opt.id;
          const isCorrectOpt = opt.id === q.correctId;
          const showState = picked !== null;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => pick(opt.id)}
              disabled={picked !== null}
              className={cn(
                "flex items-center gap-2.5 rounded-xl border-2 px-4 py-2.5 text-left text-sm font-semibold shadow-[2px_2px_0px_#211d35] transition disabled:cursor-default",
                showState && isCorrectOpt
                  ? "border-[#16a34a] bg-[#dcfce7] text-[#211d35]"
                  : showState && isPicked && !isCorrectOpt
                    ? "border-[#dc2626] bg-[#fee2e2] text-[#211d35]"
                    : "border-[#211d35] bg-white text-[#211d35] hover:bg-[#f9f8fc]"
              )}
            >
              {showState && isCorrectOpt && <CheckCircle2 className="size-4 shrink-0 text-[#16a34a]" />}
              {showState && isPicked && !isCorrectOpt && <XCircle className="size-4 shrink-0 text-[#dc2626]" />}
              <span className="flex-1">{opt.text}</span>
            </button>
          );
        })}
      </div>

      {picked && (
        <div className="mt-4 flex flex-col gap-3">
          {q.explanation && (
            <p className="rounded-xl border-2 border-dashed border-[#211d35]/25 bg-[#f9f8fc] px-3 py-2 text-sm leading-relaxed text-[#5b5568]">
              {q.explanation}
            </p>
          )}
          <button
            type="button"
            onClick={next}
            className="inline-flex items-center gap-1.5 self-center rounded-xl border-2 border-[#211d35] bg-[#4f46e5] px-5 py-2.5 text-sm font-bold text-[#211d35] shadow-[3px_3px_0px_#211d35] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#211d35]"
          >
            {isLast ? "Xem kết quả" : "Câu tiếp theo"}
            <ArrowRight className="size-4" />
          </button>
        </div>
      )}
    </div>
  );
}
