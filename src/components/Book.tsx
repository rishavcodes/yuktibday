"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { pages } from "@/data/pages";
import PageView from "./PageView";
import MusicPlayer from "./MusicPlayer";

const FLIP_MS = 900;

const allPhotoSrcs: string[] = pages.flatMap((p) =>
  p.type === "photos" ? p.photos.map((ph) => ph.src) : [],
);

export default function Book() {
  const [idx, setIdx] = useState(0);
  const [animating, setAnimating] = useState(false);
  const total = pages.length;
  const lockRef = useRef(false);

  const flip = useCallback(
    (dir: 1 | -1) => {
      if (lockRef.current) return;
      const next = idx + dir;
      if (next < 0 || next >= total) return;
      lockRef.current = true;
      setAnimating(true);
      setIdx(next);
      window.setTimeout(() => {
        lockRef.current = false;
        setAnimating(false);
      }, FLIP_MS);
    },
    [idx, total],
  );

  // preload every photo on mount so flips never stall
  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    for (const src of allPhotoSrcs) {
      const img = new window.Image();
      img.decoding = "async";
      img.src = src;
      imgs.push(img);
    }
    return () => {
      // free references; cached entries stay in browser http cache
      imgs.length = 0;
    };
  }, []);

  // keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        flip(1);
      } else if (e.key === "ArrowLeft" || e.key === "Backspace") {
        e.preventDefault();
        flip(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [flip]);

  // touch swipe
  const touchStart = useRef<{ x: number; y: number; t: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY, t: Date.now() };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;
    const dt = Date.now() - touchStart.current.t;
    touchStart.current = null;
    if (
      Math.abs(dx) > 40 &&
      Math.abs(dx) > Math.abs(dy) * 1.2 &&
      dt < 800
    ) {
      flip(dx < 0 ? 1 : -1);
    }
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center overflow-hidden touch-pan-y"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <ConfettiLayer />

      <div
        className="relative"
        style={{
          width: "min(420px, calc(100vw - 16px))",
          height: "min(720px, calc(100dvh - 24px))",
          perspective: "2200px",
        }}
      >
        <div
          className="absolute inset-0"
          style={{ transformStyle: "preserve-3d" }}
        >
          {pages.map((page, i) => {
            const flipped = i < idx;
            const distance = Math.abs(i - idx);
            // Only render pages near the current spread. Photos for far
            // pages are still preloaded by the effect above, so flipping
            // into them is instant — they just don't pay React/DOM cost
            // until they're nearby.
            if (distance > 2) return null;
            return (
              <div
                key={i}
                className="absolute inset-0"
                style={{
                  transform: flipped
                    ? "rotateY(-180deg) translateZ(0)"
                    : "rotateY(0deg) translateZ(0)",
                  transformOrigin: "left center",
                  transition: `transform ${FLIP_MS}ms cubic-bezier(0.45, 0.05, 0.25, 1)`,
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  zIndex: total - i,
                  willChange: "transform",
                  pointerEvents: i === idx ? "auto" : "none",
                  borderRadius: 8,
                }}
              >
                <PageView
                  page={page}
                  pageIndex={i}
                  total={total}
                  isActive={i === idx}
                />
              </div>
            );
          })}
        </div>

        {/* Tap zones — only active over the book itself */}
        <button
          type="button"
          aria-label="Previous page"
          onClick={() => flip(-1)}
          disabled={idx === 0 || animating}
          className="absolute left-0 top-0 h-full w-1/3 z-55 cursor-pointer disabled:cursor-default"
          style={{ background: "transparent" }}
        />
        <button
          type="button"
          aria-label="Next page"
          onClick={() => flip(1)}
          disabled={idx === total - 1 || animating}
          className="absolute right-0 top-0 h-full w-1/3 z-55 cursor-pointer disabled:cursor-default"
          style={{ background: "transparent" }}
        />
      </div>

      {/* dotted indicator */}
      <div
        className="fixed bottom-3 left-1/2 -translate-x-1/2 z-60 flex gap-1"
        aria-hidden
      >
        {Array.from({ length: Math.min(total, 30) }).map((_, i) => {
          const segment = total / Math.min(total, 30);
          const here = Math.floor(idx / segment) === i;
          return (
            <span
              key={i}
              className={`h-1 rounded-full transition-all ${
                here ? "w-4 bg-rose" : "w-1.5 bg-ink/25"
              }`}
            />
          );
        })}
      </div>

      <MusicPlayer />
    </div>
  );
}

function ConfettiLayer() {
  // a few subtle floating hearts in the background
  const items = Array.from({ length: 4 });
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {items.map((_, i) => {
        const left = (i * 25 + 8) % 100;
        const delay = (i * 2.4) % 10;
        const duration = 16 + (i % 3) * 4;
        const emoji = ["💛", "🌸", "✨", "💌"][i % 4];
        return (
          <span
            key={i}
            className="absolute bottom-0 text-2xl opacity-70"
            style={{
              left: `${left}%`,
              animation: `drift ${duration}s linear ${delay}s infinite`,
            }}
          >
            {emoji}
          </span>
        );
      })}
    </div>
  );
}
