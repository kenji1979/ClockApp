"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Clock } from "@/components/clock/Clock";
import { ActionPanel } from "@/components/battle/ActionPanel";
import { Enemy } from "@/components/battle/Enemy";
import { QuizDisplay } from "@/components/battle/QuizDisplay";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useGameStore } from "@/store/useGameStore";

export default function PlayPage() {
  const startOrContinueBattle = useGameStore((s) => s.startOrContinueBattle);
  const battleWon = useGameStore((s) => s.battleWon);
  const closeVictoryModal = useGameStore((s) => s.closeVictoryModal);
  const level = useGameStore((s) => s.level);
  const setLevel = useGameStore((s) => s.setLevel);
  const lastDefeatedEnemy = useGameStore((s) => s.lastDefeatedEnemy);

  useEffect(() => {
    const { currentQuiz: q, battleWon: w } = useGameStore.getState();
    if (!q && !w) {
      startOrContinueBattle();
    }
  }, [startOrContinueBattle]);

  return (
    <main className="flex min-h-[100dvh] flex-col gap-6 px-4 py-6 lg:px-10">
      <header className="flex w-full flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="rounded-2xl border-4 border-[#dbeaf7] bg-white px-5 py-3 text-xl font-bold text-[#5a6b82] shadow-sm"
        >
          もどる
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-2xl bg-white/80 px-4 py-2 text-lg font-bold text-[#5a6b82]">
            Lv{level}
          </span>
          <div className="flex gap-2">
            {[1, 2, 3].map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => setLevel(lv)}
                className={`min-h-12 min-w-14 rounded-xl border-4 px-3 text-lg font-bold ${
                  level === lv
                    ? "border-[#8fd4bc] bg-[#e8faf3]"
                    : "border-[#e8edf5] bg-white"
                }`}
              >
                {lv}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
        <section className="flex w-full flex-1 flex-col items-center gap-6 lg:max-w-md">
          <Enemy />
          <QuizDisplay />
          <ActionPanel />
        </section>

        <section className="flex w-full flex-1 flex-col items-center justify-center">
          <Clock />
          <p className="mt-4 max-w-md text-center text-lg text-[#7a8aa0]">
            ながいはりをドラッグして、ちいさいはりもいっしょにうごくよ
          </p>
        </section>
      </div>

      <Modal
        open={battleWon}
        onClose={() => closeVictoryModal()}
        title="やったね！　たおした！"
      >
        <div className="text-center text-2xl leading-relaxed text-[#4a5a6e]">
          <p className="mb-6">
            {lastDefeatedEnemy?.emoji}{" "}
            <span className="font-bold">{lastDefeatedEnemy?.name}</span> を　ずかんに　ついかしたよ！
          </p>
          <Button variant="primary" onClick={() => closeVictoryModal()}>
            つぎのてきへ！
          </Button>
        </div>
      </Modal>
    </main>
  );
}
