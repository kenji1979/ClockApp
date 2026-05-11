"use client";

import { useCallback, useRef } from "react";
import { useDrag } from "@use-gesture/react";
import {
  adjustHourOnMinuteCross12,
  hourAngleDegrees,
  angleToMinute,
  minuteAngleDegrees,
  normalizeHour,
} from "@/utils/clockMath";
import { useGameStore } from "@/store/useGameStore";

const SIZE = 320;
const CX = SIZE / 2;
const CY = SIZE / 2;

export function Clock() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const clockTime = useGameStore((s) => s.clockTime);
  const setClockTime = useGameStore((s) => s.setClockTime);

  const onDrag = useCallback(
    (clientX: number, clientY: number) => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const newMinute = angleToMinute(cx, cy, clientX, clientY);
      const prev = useGameStore.getState().clockTime;
      const nextHour = adjustHourOnMinuteCross12(
        prev.hour,
        prev.minute,
        newMinute
      );
      setClockTime(normalizeHour(nextHour), newMinute);
    },
    [setClockTime]
  );

  const bind = useDrag(
    ({ xy: [x, y], event }) => {
      event?.preventDefault?.();
      onDrag(x, y);
    },
    {
      pointer: { touch: true },
      preventScroll: true,
    }
  );

  const ha = hourAngleDegrees(clockTime.hour, clockTime.minute);
  const ma = minuteAngleDegrees(clockTime.minute);

  const markers = Array.from({ length: 12 }, (_, i) => {
    const rot = i * 30;
    const outer = SIZE * 0.42;
    const inner = SIZE * 0.38;
    const rad = ((rot - 90) * Math.PI) / 180;
    const x1 = CX + inner * Math.cos(rad);
    const y1 = CY + inner * Math.sin(rad);
    const x2 = CX + outer * Math.cos(rad);
    const y2 = CY + outer * Math.sin(rad);
    return (
      <line
        key={rot}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="#a8b8cc"
        strokeWidth={3}
        strokeLinecap="round"
      />
    );
  });

  const labels = Array.from({ length: 12 }, (_, i) => {
    const num = i + 1;
    const rotDeg = num === 12 ? 0 : num * 30;
    const rad = ((rotDeg - 90) * Math.PI) / 180;
    const r = SIZE * 0.34;
    const lx = CX + r * Math.cos(rad);
    const ly = CY + r * Math.sin(rad);
    return (
      <text
        key={num}
        x={lx}
        y={ly}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#5a6b82"
        fontSize={22}
        fontWeight={700}
        style={{ userSelect: "none", pointerEvents: "none" }}
      >
        {num}
      </text>
    );
  });

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto touch-none select-none"
      style={{ width: SIZE, height: SIZE }}
    >
      <svg
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="drop-shadow-xl"
      >
        <defs>
          <linearGradient id="faceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fffdfa" />
            <stop offset="100%" stopColor="#f3f8ff" />
          </linearGradient>
        </defs>
        <circle
          cx={CX}
          cy={CY}
          r={SIZE * 0.46}
          fill="url(#faceGrad)"
          stroke="#cfe0f5"
          strokeWidth={6}
        />
        {markers}
        {labels}

        {/* たんしん */}
        <g transform={`rotate(${ha} ${CX} ${CY})`}>
          <line
            x1={CX}
            y1={CY}
            x2={CX}
            y2={CY - SIZE * 0.22}
            stroke="#8fb8e8"
            strokeWidth={10}
            strokeLinecap="round"
            style={{ pointerEvents: "none" }}
          />
        </g>

        {/* ちょうしん（ドラッグ） */}
        <g
          {...bind()}
          transform={`rotate(${ma} ${CX} ${CY})`}
          className="cursor-grab active:cursor-grabbing"
          style={{ touchAction: "none" }}
        >
          <line
            x1={CX}
            y1={CY}
            x2={CX}
            y2={CY - SIZE * 0.38}
            stroke="#f5a58c"
            strokeWidth={8}
            strokeLinecap="round"
          />
          <circle
            cx={CX}
            cy={CY - SIZE * 0.38}
            r={18}
            fill="#ffd4c6"
            stroke="#f5a58c"
            strokeWidth={4}
          />
        </g>

        <circle cx={CX} cy={CY} r={14} fill="#e8d8f7" stroke="#c9b6e8" strokeWidth={4} />
      </svg>
      <p className="mt-3 text-center text-lg font-semibold text-[#5a6b82]">
        {clockTime.hour}じ　{clockTime.minute}ぷん
      </p>
    </div>
  );
}
