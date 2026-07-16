"use client";

import type { ChangeEvent } from "react";

import { cn } from "@/lib/utils";

interface StakeInputProps {
  value: number;
  onChange: (value: number) => void;
  className?: string;
}

export function StakeInput({ value, onChange, className }: StakeInputProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const digitsOnly = event.target.value.replace(/[^0-9]/g, "");
    onChange(digitsOnly === "" ? 0 : Number(digitsOnly));
  };

  return (
    <label className={cn("flex flex-col gap-1", className)}>
      <span className="text-xs font-medium text-muted-foreground">스테이크</span>
      <div className="flex items-center gap-1.5 rounded-lg border border-input bg-background px-3 py-1.5 focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50">
        <input
          type="text"
          inputMode="numeric"
          value={value === 0 ? "" : value.toLocaleString()}
          onChange={handleChange}
          placeholder="0"
          aria-label="스테이크 금액"
          className="w-full bg-transparent text-sm outline-none"
        />
        <span className="text-sm text-muted-foreground">원</span>
      </div>
    </label>
  );
}
