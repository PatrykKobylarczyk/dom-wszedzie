"use client";

import { useEffect, useRef, useState } from "react";

const SRC = "/fragment-audiobooka.mp3";
const EVENT = "dom-wszedzie:sample-play";

// Wspólna logika odsłuchu fragmentu. Plik ładuje się dopiero po kliknięciu,
// a gdy ruszy jeden odtwarzacz na stronie, pozostałe się zatrzymują.
function useSample() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const onTime = () => setProgress(a.duration ? a.currentTime / a.duration : 0);
    const onPlay = () => {
      setPlaying(true);
      window.dispatchEvent(new CustomEvent(EVENT, { detail: a }));
    };
    const onPause = () => setPlaying(false);
    const onEnd = () => {
      setPlaying(false);
      setProgress(0);
      a.currentTime = 0;
    };
    const onOther = (e: Event) => {
      if ((e as CustomEvent).detail !== a) a.pause();
    };
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("play", onPlay);
    a.addEventListener("pause", onPause);
    a.addEventListener("ended", onEnd);
    window.addEventListener(EVENT, onOther);
    return () => {
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("play", onPlay);
      a.removeEventListener("pause", onPause);
      a.removeEventListener("ended", onEnd);
      window.removeEventListener(EVENT, onOther);
    };
  }, []);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) void a.play().catch(() => setPlaying(false));
    else a.pause();
  };

  const audio = <audio ref={audioRef} src={SRC} preload="none" />;
  return { playing, progress, toggle, audio };
}

function PlayIcon({ color = "currentColor", size = 16 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path d="M8 5v14l11-7-11-7z" fill={color} />
    </svg>
  );
}

function PauseIcon({ color = "currentColor", size = 16 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill={color} />
    </svg>
  );
}

// Kafelek „Audiobook” przy książce na górze strony.
export default function AudioSample({ className = "" }: { className?: string }) {
  const { playing, progress, toggle, audio } = useSample();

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
        {playing ? <PauseIcon color="#fff" /> : <PlayIcon color="#C2669A" />}
      </span>
      <span className="text-center font-serif italic text-ink">Audiobook</span>
      <span className="whitespace-nowrap text-center text-[11px] uppercase tracking-wider text-muted">
        {playing ? "Słuchasz fragmentu" : "Posłuchaj fragmentu"}
      </span>
      <span className="h-[2px] w-full overflow-hidden rounded-full bg-line" aria-hidden>
        <span className="block h-full bg-accent" style={{ width: `${progress * 100}%` }} />
      </span>
      {audio}
    </button>
  );
}

// Przycisk „Posłuchaj fragmentu” (np. w sekcji „Od autorki”).
export function AudioSampleButton({ className = "" }: { className?: string }) {
  const { playing, progress, toggle, audio } = useSample();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? "Zatrzymaj fragment audiobooka" : "Posłuchaj fragmentu audiobooka"}
      className={`relative overflow-hidden ${className}`}
    >
      {playing ? <PauseIcon size={12} /> : <PlayIcon size={12} />}
      {playing ? "Zatrzymaj fragment" : "Posłuchaj fragmentu"}
      <span
        className="absolute bottom-0 left-0 h-[2px] bg-accent"
        style={{ width: `${progress * 100}%` }}
        aria-hidden
      />
      {audio}
    </button>
  );
}
