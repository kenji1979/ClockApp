"use client";

import { Button } from "@/components/ui/Button";
import { useGameStore } from "@/store/useGameStore";

export function ActionPanel() {
  const checkAnswer = useGameStore((s) => s.checkAnswer);
  const currentQuiz = useGameStore((s) => s.currentQuiz);
  const battleWon = useGameStore((s) => s.battleWon);

  const disabled = !currentQuiz || battleWon;

  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <Button
        variant="accent"
        disabled={disabled}
        onClick={() => checkAnswer()}
        className="min-h-[4.5rem] min-w-[14rem] text-3xl"
      >
        けってい！
      </Button>
    </div>
  );
}
