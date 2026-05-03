"use client";

import { useSyncExternalStore } from "react";

const BIRTH_YEAR = 2001;
const BIRTH_MONTH = 2; // March (0-indexed)
const BIRTH_DAY = 17;

function nextBirthday(now: Date) {
  const thisYear = new Date(now.getFullYear(), BIRTH_MONTH, BIRTH_DAY, 0, 0, 0);
  if (thisYear.getTime() > now.getTime()) return thisYear;
  return new Date(now.getFullYear() + 1, BIRTH_MONTH, BIRTH_DAY, 0, 0, 0);
}

const subscribe = (cb: () => void) => {
  const id = window.setInterval(cb, 1000);
  return () => window.clearInterval(id);
};

export default function Countdown() {
  const nowMs = useSyncExternalStore(
    subscribe,
    () => Date.now(),
    () => 0,
  );

  if (nowMs === 0) {
    return <div className="h-[180px]" aria-hidden />;
  }

  const now = new Date(nowMs);
  const target = nextBirthday(now);
  const diff = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1_000);
  const turning = target.getFullYear() - BIRTH_YEAR;

  return (
    <div className="text-center w-full">
      <p
        className="text-xl"
        style={{ fontFamily: "var(--font-caveat), cursive" }}
      >
        until you turn{" "}
        <span className="text-rose font-bold text-2xl">{turning}</span>
      </p>
      <div className="mt-4 grid grid-cols-4 gap-2">
        <Box label="days" value={days} />
        <Box label="hrs" value={hours} />
        <Box label="min" value={minutes} />
        <Box label="sec" value={seconds} />
      </div>
      <p
        className="mt-4 text-sm text-ink-soft"
        style={{ fontFamily: "var(--font-patrick), sans-serif" }}
      >
        17 / 03 — see you then, banti
      </p>
    </div>
  );
}

function Box({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg bg-amber-50/80 border border-amber-200/70 px-2 py-3 shadow-sm">
      <div
        className="text-3xl font-bold tabular-nums text-rose"
        style={{ fontFamily: "var(--font-kalam), cursive" }}
      >
        {String(value).padStart(2, "0")}
      </div>
      <div
        className="text-[10px] uppercase tracking-widest text-ink-soft"
        style={{ fontFamily: "var(--font-patrick), sans-serif" }}
      >
        {label}
      </div>
    </div>
  );
}
