"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "accent";
  children: ReactNode;
};

const variants = {
  primary:
    "bg-[#b8e8d5] hover:bg-[#a5dfc9] border-[#8fd4bc] text-[#355048] shadow-[0_6px_0_#7fc4aa]",
  secondary:
    "bg-[#d4c4f5] hover:bg-[#c9b8ef] border-[#b5a3e8] text-[#453d5c] shadow-[0_6px_0_#a995dd]",
  accent:
    "bg-[#ffd8c8] hover:bg-[#ffcbb8] border-[#f5b09c] text-[#5c4038] shadow-[0_6px_0_#e89580]",
};

export function Button({
  variant = "primary",
  className = "",
  children,
  ...rest
}: Props) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-16 min-w-[12rem] items-center justify-center rounded-2xl border-4 px-8 text-2xl font-bold transition active:translate-y-1 active:shadow-none disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
