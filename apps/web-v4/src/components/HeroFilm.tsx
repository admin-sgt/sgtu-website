"use client";

/**
 * The hero's campus reel. It plays only when the visitor has not asked for
 * reduced motion, and pauses while the tab is hidden.
 */
import { useEffect, useRef } from "react";

export default function HeroFilm({ className, poster }: { className: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const film = ref.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const play = () => { if (!reduce.matches && !document.hidden) film.play().catch(() => {}); };
    const onMotion = () => (reduce.matches ? film.pause() : play());
    const onVisibility = () => (document.hidden ? film.pause() : play());
    play();
    reduce.addEventListener("change", onMotion);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      reduce.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <video ref={ref} className={className} poster={poster} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1}>
      <source src="/media/film/hero-reel-1280.mp4" type="video/mp4" media="(min-width: 48rem)" />
      <source src="/media/film/hero-reel-854.mp4" type="video/mp4" />
    </video>
  );
}
