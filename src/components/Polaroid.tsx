"use client";

import type { Photo } from "@/data/pages";

type Props = {
  photo: Photo;
  priority?: boolean;
};

export default function Polaroid({ photo }: Props) {
  const rotate = photo.rotate ?? 0;
  const tape = photo.tape ?? "yellow";
  const tapeClass =
    tape === "pink" ? "tape pink" : tape === "blue" ? "tape blue" : "tape";

  return (
    <div
      className="polaroid relative mx-auto"
      style={{
        transform: `rotate(${rotate}deg)`,
        width: "min(82%, 220px)",
      }}
    >
      <span
        className={tapeClass}
        style={{
          top: "-10px",
          left: "50%",
          transform: "translateX(-50%) rotate(-3deg)",
          width: 60,
          height: 18,
        }}
      />
      <div className="relative w-full aspect-4/5 overflow-hidden bg-amber-50">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.src}
          alt={photo.caption ?? "memory"}
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
          decoding="async"
          draggable={false}
        />
      </div>
      {photo.caption && (
        <p
          className="text-center mt-2 text-[15px] leading-tight text-ink-soft"
          style={{ fontFamily: "var(--font-caveat), cursive" }}
        >
          {photo.caption}
        </p>
      )}
    </div>
  );
}
