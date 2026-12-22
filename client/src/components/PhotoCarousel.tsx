/**
 * PhotoCarousel: one swipeable row of photos.
 * Native scroll snapping handles touch; the buttons serve mouse and keyboard.
 */
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ResponsiveImage from "@/components/ResponsiveImage";

interface PhotoCarouselProps {
  label: string;
  photos: ReadonlyArray<{ src: string; alt: string; caption: string }>;
}

export default function PhotoCarousel({ label, photos }: PhotoCarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);

  const move = (direction: 1 | -1) => {
    const track = trackRef.current;
    const slide = track?.firstElementChild;
    if (!track || !slide) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({
      left: direction * slide.getBoundingClientRect().width,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const button =
    "flex h-11 w-11 items-center justify-center border border-ink/25 text-ink transition-colors duration-200 hover:border-volt hover:text-volt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt";

  return (
    <div role="region" aria-label={label}>
      <ul
        ref={trackRef}
        tabIndex={0}
        aria-label={label}
        className="flex snap-x snap-mandatory gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
      >
        {photos.map((photo) => (
          <li key={photo.src} className="w-[86%] shrink-0 snap-start sm:w-[60%] lg:w-[46%]">
            <figure>
              <ResponsiveImage
                src={photo.src}
                alt={photo.alt}
                sizes="(min-width: 1024px) 46vw, 86vw"
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
              <figcaption className="pt-3 text-[14px] leading-[1.5] text-ink-mid">{photo.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex gap-2">
        <button type="button" onClick={() => move(-1)} className={button} aria-label="Previous photos">
          <ChevronLeft className="h-5 w-5" aria-hidden="true" strokeWidth={1.8} />
        </button>
        <button type="button" onClick={() => move(1)} className={button} aria-label="Next photos">
          <ChevronRight className="h-5 w-5" aria-hidden="true" strokeWidth={1.8} />
        </button>
      </div>
    </div>
  );
}
