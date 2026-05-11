"use client";

import { motion } from "framer-motion";
import { ENEMY_ROSTER, useGameStore } from "@/store/useGameStore";

export function Enemy() {
  const enemyIndex = useGameStore((s) => s.enemyIndex);
  const enemyHp = useGameStore((s) => s.enemyHp);
  const answerFeedback = useGameStore((s) => s.answerFeedback);

  const enemy = ENEMY_ROSTER[enemyIndex] ?? ENEMY_ROSTER[0];
  const ratio = enemy.maxHp > 0 ? enemyHp / enemy.maxHp : 0;

  return (
    <div className="flex flex-col items-center gap-3">
      <motion.div
        key={enemy.id}
        animate={
          answerFeedback === "correct"
            ? { x: [0, -14, 12, -8, 0], rotate: [0, -4, 3, 0] }
            : answerFeedback === "wrong"
              ? { x: [0, 10, -8, 6, 0] }
              : {}
        }
        transition={{ duration: 0.55 }}
        className="relative flex h-36 w-44 flex-col items-center justify-center rounded-3xl border-4 border-[#f0d4ef] bg-gradient-to-br from-[#fce9fb] to-[#e8f5ff] shadow-lg"
      >
        <span className="text-7xl drop-shadow-sm select-none">{enemy.emoji}</span>
        <p className="mt-1 text-xl font-bold text-[#5b4a62]">{enemy.name}</p>
      </motion.div>

      <div className="w-full max-w-[220px]">
        <div className="mb-1 flex justify-between text-sm font-semibold text-[#6a7a8d]">
          <span>HP</span>
          <span>
            {enemyHp} / {enemy.maxHp}
          </span>
        </div>
        <div className="h-5 overflow-hidden rounded-full bg-[#e8edf5]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#ffb8c8] to-[#ffd38a]"
            animate={{ width: `${Math.max(0, ratio * 100)}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 18 }}
          />
        </div>
      </div>
    </div>
  );
}
