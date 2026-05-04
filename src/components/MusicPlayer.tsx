"use client";

import { useEffect, useRef, useState } from "react";

const VIDEO_ID = "kO2EX1AOF2A";
const PLAYER_ELEMENT_ID = "yt-music-player";
const SCRIPT_ID = "yt-iframe-api";

type YTPlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (v: number) => void;
  destroy: () => void;
};

type YTPlayerCtor = new (
  elementId: string,
  config: Record<string, unknown>,
) => YTPlayer;

type YTNamespace = {
  Player: YTPlayerCtor;
  PlayerState: { PLAYING: number; PAUSED: number; ENDED: number };
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const playerRef = useRef<YTPlayer | null>(null);

  useEffect(() => {
    let cancelled = false;

    function init() {
      if (cancelled || !window.YT || playerRef.current) return;
      playerRef.current = new window.YT.Player(PLAYER_ELEMENT_ID, {
        height: "1",
        width: "1",
        videoId: VIDEO_ID,
        host: "https://www.youtube-nocookie.com",
        playerVars: {
          autoplay: 0,
          controls: 0,
          loop: 1,
          playlist: VIDEO_ID,
          modestbranding: 1,
          rel: 0,
          fs: 0,
          iv_load_policy: 3,
          playsinline: 1,
          disablekb: 1,
        },
        events: {
          onReady: () => {
            if (cancelled) return;
            setReady(true);
          },
          onError: () => {
            if (cancelled) return;
            setUnavailable(true);
          },
          onStateChange: (e: { data: number }) => {
            if (cancelled || !window.YT) return;
            const s = window.YT.PlayerState;
            setPlaying(e.data === s.PLAYING);
            if (e.data === s.ENDED && playerRef.current) {
              playerRef.current.playVideo();
            }
          },
        },
      });
    }

    const queueInit = () => {
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previous?.();
        init();
      };
    };

    if (window.YT && window.YT.Player) {
      init();
    } else if (!document.getElementById(SCRIPT_ID)) {
      queueInit();
      const tag = document.createElement("script");
      tag.id = SCRIPT_ID;
      tag.src = "https://www.youtube.com/iframe_api";
      tag.async = true;
      tag.onerror = () => setUnavailable(true);
      document.body.appendChild(tag);
    } else {
      queueInit();
    }

    const giveUp = window.setTimeout(() => {
      if (!playerRef.current) setUnavailable(true);
    }, 8000);

    return () => {
      cancelled = true;
      window.clearTimeout(giveUp);
      try {
        playerRef.current?.destroy();
      } catch {
        // ignore
      }
      playerRef.current = null;
    };
  }, []);

  const toggle = () => {
    if (!ready || !playerRef.current) return;
    if (playing) {
      playerRef.current.pauseVideo();
    } else {
      try {
        playerRef.current.setVolume(60);
      } catch {
        // ignore
      }
      playerRef.current.playVideo();
    }
  };

  const label = unavailable
    ? "no song"
    : !ready
      ? "loading"
      : playing
        ? "playing"
        : "play";

  const icon = unavailable ? "🔇" : !ready ? "🎼" : playing ? "🎵" : "🎶";

  return (
    <>
      <div
        aria-hidden
        style={{
          position: "fixed",
          right: 0,
          bottom: 0,
          width: 1,
          height: 1,
          opacity: 0,
          pointerEvents: "none",
          overflow: "hidden",
          zIndex: -1,
        }}
      >
        <div id={PLAYER_ELEMENT_ID} />
      </div>
      <button
        type="button"
        onClick={toggle}
        disabled={!ready || unavailable}
        aria-label={playing ? "Pause music" : "Play music"}
        className="fixed top-4 right-4 z-60 flex items-center gap-2 rounded-full bg-white px-3 py-2 shadow-lg border border-amber-200/60 active:scale-95 transition disabled:opacity-60"
        style={{ fontFamily: "var(--font-patrick), sans-serif" }}
      >
        <span aria-hidden className="text-lg leading-none">
          {icon}
        </span>
        <span className="text-xs text-ink-soft hidden sm:inline">{label}</span>
      </button>
    </>
  );
}
