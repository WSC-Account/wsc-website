/**
 * HeroSlideshow: photos that fade from one to the next.
 * Sits above the heading on phones and behind it on wide screens.
 * Stays on one photo for visitors who prefer reduced motion, and can be paused.
 */
import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import ResponsiveImage from "@/components/ResponsiveImage";

const SLIDE_MS = 5000;

export interface HeroSlide {
  src: string;
  /** CSS object-position, to keep people in frame on wide and narrow screens. */
  position?: string;
}

export default function HeroSlideshow({ slides }: { slides: ReadonlyArray<HeroSlide> }) {
  const [index, setIndex] = useState(0);
  // Slides load just before they are shown, so the first photo is not delayed.
  const [loaded, setLoaded] = useState(1);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing || slides.length < 2) return;
    setLoaded(count => Math.max(count, Math.min(index + 2, slides.length)));
    const timer = window.setTimeout(() => setIndex((index + 1) % slides.length), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [index, playing, slides.length]);

  return (
    <div className="relative h-[62vw] sm:h-[46vw] lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-[var(--site-header-height,130px)] lg:h-auto">
      <div className="absolute inset-0" aria-hidden="true">
        {slides.slice(0, loaded).map((slide, i) => (
          <ResponsiveImage
            key={slide.src}
            src={slide.src}
            alt=""
            sizes="100vw"
            loading="eager"
            fetchPriority={i === 0 ? "high" : "low"}
            decoding="async"
            pictureClassName={`absolute inset-0 block transition-opacity duration-1000 ease-out motion-reduce:transition-none ${i === index ? "opacity-100" : "opacity-0"}`}
            className="h-full w-full object-cover saturate-[0.95]"
            style={{ objectPosition: slide.position ?? "center" }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent lg:bg-gradient-to-r lg:from-dark-bg/90 lg:via-dark-bg/60 lg:to-dark-bg/5" />
      </div>
      {slides.length > 1 && (
        <button
          type="button"
          onClick={() => setPlaying(current => !current)}
          aria-label={playing ? "Pause photos" : "Play photos"}
          className="absolute bottom-4 right-6 z-20 flex h-11 w-11 items-center justify-center border border-parchment/40 bg-dark-bg/50 text-parchment transition-colors duration-200 hover:border-parchment focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt-bright lg:bottom-6 lg:right-14"
        >
          {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
