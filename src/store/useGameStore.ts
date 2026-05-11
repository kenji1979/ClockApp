import { create } from "zustand";
import { persist } from "zustand/middleware";
import { normalizeClockTime } from "@/utils/clockMath";
import { generateQuizForLevel, type QuizData } from "@/utils/quizGenerator";

export type EnemyDefinition = {
  id: string;
  name: string;
  emoji: string;
  maxHp: number;
};

export const ENEMY_ROSTER: EnemyDefinition[] = [
  { id: "pastel-rex", name: "パステルティラノ", emoji: "🦖", maxHp: 3 },
  { id: "mint-stego", name: "ミントステゴ", emoji: "🦕", maxHp: 3 },
  { id: "lavender-raptor", name: "ラベンダーラプトル", emoji: "🦖", maxHp: 4 },
  { id: "peach-bronto", name: "ピーチブラント", emoji: "🦕", maxHp: 4 },
];

export type ClockTime = { hour: number; minute: number };

type AnswerResult = "correct" | "wrong" | null;

export type GameStore = {
  level: number;
  currentQuiz: QuizData | null;
  clockTime: ClockTime;
  mistakeCount: number;
  collection: string[];
  enemyIndex: number;
  enemyHp: number;
  answerFeedback: AnswerResult;
  battleWon: boolean;
  lastDefeatedEnemy: EnemyDefinition | null;

  setClockTime: (hour: number, minute: number) => void;
  generateNextQuiz: () => void;
  checkAnswer: () => void;
  addCollection: (enemyId: string) => void;
  startOrContinueBattle: () => void;
  setLevel: (level: number) => void;
  clearFeedback: () => void;
  resetPlaySession: () => void;
  closeVictoryModal: () => void;
};

function initialClockFromQuiz(quiz: QuizData): ClockTime {
  return normalizeClockTime(quiz.startHour, quiz.startMinute);
}

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      level: 1,
      currentQuiz: null,
      clockTime: { hour: 10, minute: 10 },
      mistakeCount: 0,
      collection: [],
      enemyIndex: 0,
      enemyHp: ENEMY_ROSTER[0]?.maxHp ?? 3,
      answerFeedback: null,
      battleWon: false,
      lastDefeatedEnemy: null,

      setClockTime: (hour, minute) =>
        set({ clockTime: normalizeClockTime(hour, minute) }),

      generateNextQuiz: () => {
        const { level } = get();
        const quiz = generateQuizForLevel(level);
        set({
          currentQuiz: quiz,
          mistakeCount: 0,
          answerFeedback: null,
          battleWon: false,
          clockTime: initialClockFromQuiz(quiz),
        });
      },

      checkAnswer: () => {
        const {
          currentQuiz,
          clockTime,
          mistakeCount,
          enemyHp,
          enemyIndex,
          collection,
        } = get();
        if (!currentQuiz) return;

        const ok =
          clockTime.hour === currentQuiz.answerHour &&
          clockTime.minute === currentQuiz.answerMinute;

        if (ok) {
          const enemy = ENEMY_ROSTER[enemyIndex];
          const nextHp = enemy ? enemyHp - 1 : 0;
          const defeated = enemy && nextHp <= 0;

          if (defeated && enemy) {
            const nextCollection = collection.includes(enemy.id)
              ? collection
              : [...collection, enemy.id];
            const nextEnemyIndex =
              enemyIndex + 1 < ENEMY_ROSTER.length ? enemyIndex + 1 : 0;
            const nextEnemy = ENEMY_ROSTER[nextEnemyIndex];

            set({
              mistakeCount: 0,
              answerFeedback: "correct",
              battleWon: true,
              collection: nextCollection,
              enemyIndex: nextEnemyIndex,
              enemyHp: nextEnemy?.maxHp ?? ENEMY_ROSTER[0].maxHp,
              currentQuiz: null,
              lastDefeatedEnemy: enemy,
            });
          } else {
            set({
              mistakeCount: 0,
              answerFeedback: "correct",
              enemyHp: Math.max(0, nextHp),
              battleWon: false,
            });
            window.setTimeout(() => {
              get().generateNextQuiz();
            }, 850);
          }
        } else {
          set({
            mistakeCount: Math.min(mistakeCount + 1, 3),
            answerFeedback: "wrong",
          });
        }
      },

      addCollection: (enemyId) =>
        set((s) =>
          s.collection.includes(enemyId)
            ? s
            : { collection: [...s.collection, enemyId] }
        ),

      startOrContinueBattle: () => {
        const { enemyIndex } = get();
        const enemy = ENEMY_ROSTER[enemyIndex] ?? ENEMY_ROSTER[0];
        set({
          enemyHp: enemy.maxHp,
          battleWon: false,
          answerFeedback: null,
        });
        get().generateNextQuiz();
      },

      setLevel: (level) => set({ level }),

      clearFeedback: () => set({ answerFeedback: null }),

      resetPlaySession: () =>
        set({
          enemyIndex: 0,
          enemyHp: ENEMY_ROSTER[0]?.maxHp ?? 3,
          mistakeCount: 0,
          answerFeedback: null,
          battleWon: false,
          currentQuiz: null,
          lastDefeatedEnemy: null,
        }),

      closeVictoryModal: () => {
        set({ battleWon: false, answerFeedback: null, lastDefeatedEnemy: null });
        get().generateNextQuiz();
      },
    }),
    {
      name: "clock-battle-storage",
      partialize: (s) => ({
        level: s.level,
        collection: s.collection,
      }),
    }
  )
);
