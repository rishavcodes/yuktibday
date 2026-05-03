"use client";

import { useEffect, useRef, useState } from "react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const onErr = () => setAvailable(false);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    a.addEventListener("error", onErr);
    a.addEventListener("play", onPlay);
    a.addEventListener("pause", onPause);
    return () => {
      a.removeEventListener("error", onErr);
      a.removeEventListener("play", onPlay);
      a.removeEventListener("pause", onPause);
    };
  }, []);

  const toggle = async () => {
    const a = audioRef.current;
    if (!a) return;
    try {
      if (a.paused) {
        a.volume = 0.55;
        await a.play();
      } else {
        a.pause();
      }
    } catch {
      setAvailable(false);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/song.mp3"
        loop
        preload="none"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        className="fixed top-4 right-4 z-[60] flex items-center gap-2 rounded-full bg-white/80 px-3 py-2 shadow-lg backdrop-blur-sm border border-amber-200/60 active:scale-95 transition"
        style={{ fontFamily: "var(--font-patrick), sans-serif" }}
      >
        <span aria-hidden className="text-lg leading-none">
          {playing ? "🎵" : available ? "🎶" : "🔇"}
        </span>
        <span className="text-xs text-ink-soft hidden sm:inline">
          {playing ? "playing" : available ? "play song" : "no song"}
        </span>
      </button>
    </>
  );
}
