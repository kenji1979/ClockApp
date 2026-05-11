"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { ENEMY_ROSTER, useGameStore } from "@/store/useGameStore";

export default function HomePage() {
  const [bookOpen, setBookOpen] = useState(false);
  const collection = useGameStore((s) => s.collection);
  const level = useGameStore((s) => s.level);
  const setLevel = useGameStore((s) => s.setLevel);

  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center gap-10 px-6 py-10">
      <div className="max-w-2xl text-center">
        <p className="mb-3 text-lg font-semibold text-[#7a8aa0]">
          しょうがく2ねんせいむけ
        </p>
        <h1 className="mb-4 text-5xl font-black tracking-tight text-[#445566] md:text-6xl">
          とけいバトル
          <br />
          アドベンチャー
        </h1>
        <p className="text-xl leading-relaxed text-[#5d6b7e]">
          とけいをうごかして、きょうりょくをたおそう！
          <br />
          まちがえてもだいじょうぶ、ヒントがでてくるよ。
        </p>
      </div>

      <div className="flex w-full max-w-xl flex-col items-center gap-5">
        <Link href="/play" className="w-full max-w-md">
          <Button variant="primary" className="w-full">
            はじめる！
          </Button>
        </Link>

        <Button
          variant="secondary"
          className="w-full max-w-md"
          onClick={() => setBookOpen(true)}
        >
          きょうりゅうずかん
        </Button>
      </div>

      <section className="w-full max-w-xl rounded-3xl border-4 border-[#dbeaf7] bg-white/70 p-6 shadow-inner">
        <h2 className="mb-4 text-center text-2xl font-bold text-[#4a5a6e]">
          じゅぎょうレベル
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          {[
            { id: 1 as const, label: "Lv1", desc: "ちょうど・はん" },
            { id: 2 as const, label: "Lv2", desc: "〇ぷんあと" },
            { id: 3 as const, label: "Lv3", desc: "じかんとぷん" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLevel(item.id)}
              className={`min-h-[4rem] min-w-[8rem] rounded-2xl border-4 px-4 py-3 text-lg font-bold transition ${
                level === item.id
                  ? "border-[#8fd4bc] bg-[#d8f5ea] text-[#355048]"
                  : "border-[#e2e8f0] bg-white text-[#6a7a8d] hover:border-[#cfe0ef]"
              }`}
            >
              {item.label}
              <span className="mt-1 block text-sm font-semibold">{item.desc}</span>
            </button>
          ))}
        </div>
      </section>

      <Modal
        open={bookOpen}
        onClose={() => setBookOpen(false)}
        title="きょうりゅうずかん"
      >
        <ul className="space-y-4">
          {ENEMY_ROSTER.map((e) => {
            const got = collection.includes(e.id);
            return (
              <li
                key={e.id}
                className={`flex items-center gap-4 rounded-2xl border-4 px-4 py-4 ${
                  got
                    ? "border-[#b8e8d5] bg-[#f2fcf7]"
                    : "border-[#e8edf5] bg-[#f7f9fc] opacity-80"
                }`}
              >
                <span className="text-5xl">{got ? e.emoji : "❔"}</span>
                <div className="text-left">
                  <p className="text-2xl font-bold text-[#4a5a6e]">{e.name}</p>
                  <p className="text-lg text-[#7a8aa0]">
                    {got ? "あつめた！" : "まだみたことない"}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-8 flex justify-center">
          <Button variant="primary" onClick={() => setBookOpen(false)}>
            とじる
          </Button>
        </div>
      </Modal>
    </main>
  );
}
