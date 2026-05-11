"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useGameStore } from "@/store/useGameStore";

export function QuizDisplay() {
  const currentQuiz = useGameStore((s) => s.currentQuiz);
  const mistakeCount = useGameStore((s) => s.mistakeCount);
  const answerFeedback = useGameStore((s) => s.answerFeedback);

  if (!currentQuiz) {
    return (
      <div className="min-h-[120px] rounded-2xl border-4 border-dashed border-[#d8e6f2] bg-white/60 px-4 py-6 text-center text-xl text-[#8a9aac]">
        ばとるかいしは「けってい」ボタンのそばから！
      </div>
    );
  }

  const hintsVisible = mistakeCount > 0;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border-4 border-[#cfe8ee] bg-white/90 px-5 py-5 shadow-inner">
        <p className="text-center text-2xl font-bold leading-snug text-[#455566]">
          {currentQuiz.prompt}
        </p>
      </div>

      <AnimatePresence mode="wait">
        {hintsVisible ? (
          <motion.div
            key={mistakeCount}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-2xl border-4 border-[#fde9c8] bg-[#fff8ec] px-4 py-4"
          >
            <p className="mb-2 text-lg font-bold text-[#c4873a]">ヒント</p>
            <ul className="space-y-3 text-xl leading-relaxed text-[#5a5248]">
              {currentQuiz.hints.slice(0, mistakeCount).map((h, i) => (
                <li key={i} className="flex gap-2">
                  <span className="font-bold text-[#e8a04f]">{i + 1}.</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {answerFeedback === "correct" ? (
        <motion.p
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center text-3xl font-bold text-[#5cb89a]"
        >
          せいかい！　ダメージ！
        </motion.p>
      ) : null}
    </div>
  );
}
