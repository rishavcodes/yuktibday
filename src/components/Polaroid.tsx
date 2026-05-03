"use client";

import Image from "next/image";
import type { Photo } from "@/data/pages";

type Props = {
  photo: Photo;
  priority?: boolean;
};

export default function Polaroid({ photo, priority }: Props) {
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
        <Image
          src={photo.src}
          alt={photo.caption ?? "memory"}
          fill
          sizes="240px"
          quality={72}
          className="object-cover"
          priority={priority}
          loading={priority ? "eager" : "lazy"}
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
