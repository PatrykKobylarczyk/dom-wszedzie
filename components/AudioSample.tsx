"use client";

import { useEffect, useRef, useState } from "react";

const SRC = "/fragment-audiobooka.mp3";

// Kafelek „Audiobook” z odsłuchem fragmentu (plik ładuje się dopiero po kliknięciu).
export default function AudioSample({ className = "" }: { className?: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const onTime = () => setProgress(a.duration ? a.currentTime / a.duration : 0);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnd = () => {
      setPlaying(false);
      setProgress(0);
      a.currentTime = 0;
    };
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("play", onPlay);
    a.addEventListener("pause", onPause);
    a.addEventListener("ended", onEnd);
    return () => {
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("play", onPlay);
      a.removeEventListener("pause", onPause);
      a.removeEventListener("ended", onEnd);
    };
  }, []);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) void a.play().catch(() => setPlaying(false));
    else a.pause();
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? "Zatrzymaj fragment audiobooka" : "Posłuchaj fragmentu audiobooka"}
      className={`group flex flex-col items-center justify-center gap-3 rounded-sm border border-line bg-white px-5 pb-5 pt-6 shadow-[0_30px_60px_-28px_rgba(28,24,21,0.28)] transition-transform hover:-translate-y-0.5 ${className}`}
    >
      <span
        className={`flex h-11 w-11 items-center justify-center rounded-full border border-accent transition-colors ${
          playing ? "bg-accent" : "group-hover:bg-accent-soft"
        }`}
      >
        {playing ? (
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
            <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="#fff" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
            <path d="M8 5v14l11-7-11-7z" fill="#C2669A" />
          </svg>
        )}
      </span>
      <span className="text-center font-serif italic text-ink">Audiobook</span>
      <span className="whitespace-nowrap text-center text-[11px] uppercase tracking-wider text-muted">
        {playing ? "Słuchasz fragmentu" : "Posłuchaj fragmentu"}
      </span>
      <span className="h-[2px] w-full overflow-hidden rounded-full bg-line" aria-hidden>
        <span className="block h-full bg-accent" style={{ width: `${progress * 100}%` }} />
      </span>
      <audio ref={audioRef} src={SRC} preload="none" />
    </button>
  );
}
