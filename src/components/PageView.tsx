"use client";

import type { Page } from "@/data/pages";
import Polaroid from "./Polaroid";
import Countdown from "./Countdown";

type Props = {
  page: Page;
  pageIndex: number;
  total: number;
  isActive: boolean;
};

export default function PageView({ page, pageIndex, total, isActive }: Props) {
  return (
    <div className="paper relative w-full h-full overflow-hidden">
      <div className="relative h-full w-full pl-8 pr-5 py-6 flex flex-col">
        <CornerNumber pageIndex={pageIndex} total={total} />
        <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar">
          {page.type === "cover" && <Cover />}
          {page.type === "letter" && <Letter lines={page.lines} />}
          {page.type === "photos" && (
            <Photos page={page} isActive={isActive} pageIndex={pageIndex} />
          )}
          {page.type === "countdown" && <CountdownPage />}
          {page.type === "finale" && <Finale />}
        </div>
      </div>
    </div>
  );
}

function CornerNumber({
  pageIndex,
  total,
}: {
  pageIndex: number;
  total: number;
}) {
  if (pageIndex === 0 || pageIndex === total - 1) return null;
  return (
    <div
      className="absolute bottom-3 right-4 text-[11px] text-ink-soft/70"
      style={{ fontFamily: "var(--font-patrick), sans-serif" }}
    >
      — {pageIndex} —
    </div>
  );
}

function Cover() {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center gap-4 px-2">
      <div
        className="text-rose text-sm uppercase tracking-[0.4em]"
        style={{ fontFamily: "var(--font-patrick), sans-serif" }}
      >
        a little book for
      </div>
      <h1
        className="text-7xl leading-none text-ink"
        style={{ fontFamily: "var(--font-caveat), cursive" }}
      >
        Banti
      </h1>
      <div
        className="text-2xl text-ink-soft"
        style={{ fontFamily: "var(--font-shadows), cursive" }}
      >
        (yes, you. yukti sharma.)
      </div>

      <div className="my-4 flex items-center gap-3 text-2xl">
        <span className="floaty" style={{ ["--r" as string]: "-8deg" } as React.CSSProperties}>
          🎂
        </span>
        <span className="floaty" style={{ ["--r" as string]: "4deg", animationDelay: "0.4s" } as React.CSSProperties}>
          💛
        </span>
        <span className="floaty" style={{ ["--r" as string]: "-3deg", animationDelay: "0.8s" } as React.CSSProperties}>
          🎉
        </span>
      </div>

      <p
        className="text-lg max-w-[260px] text-ink-soft scribble inline-block"
        style={{ fontFamily: "var(--font-caveat), cursive" }}
      >
        happy birthday, my favourite
        <br />
        chaos generator.
      </p>

      <div
        className="mt-8 text-xs text-ink-soft/80 nudge"
        style={{ fontFamily: "var(--font-patrick), sans-serif" }}
      >
        tap right side or swipe ←
      </div>
    </div>
  );
}

function Letter({ lines }: { lines: string[] }) {
  return (
    <div className="h-full flex flex-col justify-center px-2 py-6">
      <div
        className="text-2xl leading-[1.6] text-ink"
        style={{ fontFamily: "var(--font-caveat), cursive" }}
      >
        {lines.map((line, i) =>
          line === "" ? (
            <div key={i} className="h-3" />
          ) : (
            <p key={i} className="">
              {line}
            </p>
          ),
        )}
      </div>
    </div>
  );
}

function Photos({
  page,
  isActive,
  pageIndex,
}: {
  page: Extract<Page, { type: "photos" }>;
  isActive: boolean;
  pageIndex: number;
}) {
  return (
    <div className="h-full flex flex-col gap-2 py-2">
      {page.heading && (
        <h3
          className="text-center text-xl text-rose"
          style={{ fontFamily: "var(--font-caveat), cursive" }}
        >
          {page.heading}
        </h3>
      )}
      <div
        className={
          page.photos.length >= 3
            ? "grid grid-cols-2 gap-3 mt-2"
            : "flex flex-col gap-5 mt-2 items-center justify-center flex-1"
        }
      >
        {page.photos.map((photo, i) => (
          <Polaroid
            key={photo.src}
            photo={photo}
            priority={pageIndex <= 2 && i === 0}
          />
        ))}
      </div>
      {page.note && (
        <p
          className="mt-1 text-center text-lg text-ink-soft"
          style={{ fontFamily: "var(--font-shadows), cursive" }}
        >
          {page.note}
        </p>
      )}
      {!isActive && null}
    </div>
  );
}

function CountdownPage() {
  return (
    <div className="h-full flex flex-col items-center justify-center px-2 gap-4">
      <h2
        className="text-3xl text-ink"
        style={{ fontFamily: "var(--font-caveat), cursive" }}
      >
        next chaos day in...
      </h2>
      <Countdown />
    </div>
  );
}

function Finale() {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center gap-5 px-2">
      <div className="text-5xl">🎂</div>
      <h1
        className="text-5xl leading-tight text-rose"
        style={{ fontFamily: "var(--font-caveat), cursive" }}
      >
        Happy Birthday,
        <br />
        idiot.
      </h1>
      <p
        className="text-xl max-w-[260px] text-ink-soft"
        style={{ fontFamily: "var(--font-shadows), cursive" }}
      >
        stay exactly the same chaotic,
        cute, emotional mess that I love
        calling my best friend 💛
      </p>
      <div
        className="mt-4 text-sm text-ink-soft/70"
        style={{ fontFamily: "var(--font-patrick), sans-serif" }}
      >
        — with love, always
      </div>
    </div>
  );
}
