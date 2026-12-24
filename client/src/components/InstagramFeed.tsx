/*
 * Curated past Instagram highlights, with dates and links to the original posts.
 */
import { Instagram } from "lucide-react";
import ResponsiveImage from "@/components/ResponsiveImage";

interface InstaPost {
  id: string;
  url: string;
  caption: string;
  type: "image" | "reel";
  thumbnail: string;
  date: string;
}

const POSTS: InstaPost[] = [
  {
    id: "1",
    url: "https://www.instagram.com/reel/DMdnKqVhvlp/",
    caption: "This club has it all. Welcome to Woodinville Sports Club — 67 acres of tennis, golf, fitness, and pickleball.",
    type: "reel",
    thumbnail: "/images/wsc/contact-campus.webp",
    date: "Mar 2026",
  },
  {
    id: "2",
    url: "https://www.instagram.com/p/DVUAJfyErsA/",
    caption: "The range is open to the public daily, with covered bays, free Toptracer, seasonal grass tees, and a 2.5-acre short-game practice area.",
    type: "image",
    thumbnail: "/images/wsc/golf-practice-area.webp",
    date: "Feb 2026",
  },
  {
    id: "3",
    url: "https://www.instagram.com/p/DUwoAj-jmb3/",
    caption: "Our first Tier 1 Women's Golf Clinic is in the books! Great turnout and even better swings.",
    type: "image",
    thumbnail: "/images/wsc/golf-range-sunset.webp",
    date: "Feb 2026",
  },
  {
    id: "4",
    url: "https://www.instagram.com/p/DU4OMwDkl_E/",
    caption: "Welcome Stella Kim to the WSC golf family! Stella is a certified LPGA Teaching Professional with nearly a decade of experience.",
    type: "image",
    thumbnail: "/images/wsc/golf-coach-stella-kim.webp",
    date: "Feb 2026",
  },
  {
    id: "5",
    url: "https://www.instagram.com/p/DS3g2B2Fu1p/",
    caption: "From the archives: WSC's January 2026 announcement of four indoor golf simulators.",
    type: "image",
    thumbnail: "/images/wsc/swing-lab-simulators.webp",
    date: "Jan 2026",
  },
  {
    id: "6",
    url: "https://www.instagram.com/p/DPm-xfbElqx/",
    caption: "WSC's Tier 1 Coach Filipp traveled with Daniel Malacek to the ITF J200 Corpus Christi Tournament.",
    type: "image",
    thumbnail: "/images/wsc/tennis-player.webp",
    date: "Jan 2026",
  },
  {
    id: "7",
    url: "https://www.instagram.com/p/DVPyb55Dclm/",
    caption: "All-Access memberships include gym and fitness access, court and range privileges, class registration access, sauna, and locker rooms.",
    type: "image",
    thumbnail: "/images/wsc/apl-training.webp",
    date: "Feb 2026",
  },
  {
    id: "8",
    url: "https://www.instagram.com/p/DVOo-q-EgdB/",
    caption: "From the archives: Summer 2026 Tennis, Golf, and Adventure Club programs at WSC.",
    type: "image",
    thumbnail: "/images/wsc/summer-camp.webp",
    date: "Feb 2026",
  },
];

export default function InstagramFeed() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-[3px]">
      {POSTS.map((post) => (
        <a
          key={post.id}
          href={post.url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative group aspect-square overflow-hidden bg-parchment-mid block no-underline"
          aria-label={`Past Instagram highlight, ${post.date}: ${post.caption.substring(0, 80)}${post.caption.length > 80 ? '...' : ''}`}
        >
          {/* Thumbnail */}
          <ResponsiveImage
            src={post.thumbnail}
            alt={post.caption}
            pictureClassName="absolute inset-0 block h-full w-full"
            sizes="(min-width: 768px) 25vw, 50vw"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            style={{ filter: "saturate(0.85) brightness(0.95)" }}
            loading="lazy"
          />

          {/* Hover overlay */}
          <div
            className="absolute inset-0 bg-dark-bg/70 flex flex-col items-center justify-center p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <p className="mb-3 text-parchment text-[10px] tracking-[0.1em] uppercase">
              Past highlight · {post.date}
            </p>

            {/* Caption preview */}
            <p className="text-parchment/75 text-[11px] leading-[1.6] text-center line-clamp-3 max-w-[200px]">
              {post.caption}
            </p>

            {/* Type badge */}
            {post.type === "reel" && (
              <div className="absolute top-3 right-3 bg-volt-bright text-dark-bg text-[9px] tracking-[0.12em] uppercase px-2 py-0.5">
                Reel
              </div>
            )}

            {/* Instagram icon */}
            <div className="absolute bottom-3 right-3">
              <Instagram size={14} className="text-parchment/75" />
            </div>
          </div>

          {/* Date badge (always visible) */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark-bg/50 to-transparent px-3 py-2 group-hover:opacity-0 group-focus-visible:opacity-0 transition-opacity duration-300">
            <p className="text-parchment/70 text-[10px] tracking-[0.1em] uppercase">{post.date}</p>
          </div>
        </a>
      ))}
    </div>
  );
}
