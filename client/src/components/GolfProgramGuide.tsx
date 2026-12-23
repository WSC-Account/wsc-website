import { ArrowUpRight } from "lucide-react";
import { useSessionCalendar } from "@/hooks/useSessionCalendar";

export type GolfClass = {
  name: string;
  ages?: string;
  detail?: string;
  times: string[];
  series: number;
  single: number;
  priceNote?: string;
};

// Published WSC Winter 1 rates for five classes on the same weekday.
export const juniorClasses: GolfClass[] = [
  {
    name: "Intro to Golf", ages: "Ages 4 to 6",
    detail: "First swings and putting games. Equipment provided.",
    times: ["Wed & Fri, 5 to 6 pm", "Sat, 9:30 to 10:30 am"],
    series: 150, single: 40,
  },
  {
    name: "Golf Club", ages: "Ages 7 to 9",
    detail: "Build grip, stance and swing fundamentals through Operation 36.",
    times: ["Mon through Fri, 4:30 to 6 pm", "Sat, noon to 1:30 pm"],
    series: 225, single: 53, priceNote: "$255 for Mondays",
  },
  {
    name: "Golf Club", ages: "Ages 10 to 14",
    detail: "Operation 36 skill checks, team play and friendly competition.",
    times: ["Mon through Fri, 6 to 7:30 pm", "Sat, 10:30 am to noon"],
    series: 225, single: 53,
  },
  {
    name: "High Performance", ages: "Ages 10+ · Coach approval",
    detail: "Tournament preparation with simulator feedback and course strategy.",
    times: ["Mon through Fri, 6 to 7:30 pm", "Sat, 9 to 10:30 am"],
    series: 300, single: 68,
  },
];

export const adultClasses: GolfClass[] = [
  { name: "Coed Intro", times: ["Tue & Thu, 7:30 to 9 pm"], series: 300, single: 68 },
  { name: "Advanced Clinic", times: ["Tue & Thu, 4:30 to 6 pm"], series: 300, single: 68 },
  { name: "Women’s Clinic", times: ["Mon, 4:30 to 6 pm", "Sat, 10:30 am to noon"], series: 300, single: 68 },
  { name: "Men’s Clinic", times: ["Sat, noon to 1:30 pm"], series: 300, single: 68 },
  { name: "Senior Simulator Clinic", ages: "Ages 55+", times: ["Mon & Wed, noon to 1:30 pm"], series: 225, single: 53 },
  { name: "Senior Golf Clinic", ages: "Ages 55+", times: ["Tue & Thu, 9:30 to 11 am"], series: 225, single: 53 },
];

export const golfSessionEnd = "2027-02-06";
export const winterRegistration = "https://app.courtreserve.com/Online/Events/List/6689/H3OJ6JFGLA6689";
export const golfDirectory = "https://app.courtreserve.com/Online/PublicBookings/6689?tab=explore&category=17904%2C86806%2C99661%2C99662";

function ClassList({ classes, label }: { classes: GolfClass[]; label: string }) {
  return (
    <ul aria-label={label} className="divide-y divide-ink/15 border-y border-ink/30">
      {classes.map((golfClass) => (
        <li key={golfClass.name + (golfClass.ages ?? "")} className="grid gap-3 py-4 sm:py-5 md:grid-cols-[1.15fr_1fr_.8fr] md:gap-8">
          <div>
            <h3 className="text-[20px] font-medium tracking-tight text-ink">{golfClass.name}</h3>
            {golfClass.ages && <p className="mt-1 text-sm font-semibold text-[#674718]">{golfClass.ages}</p>}
            {golfClass.detail && <p className="mt-1 max-w-[42ch] text-sm leading-relaxed text-ink-mid">{golfClass.detail}</p>}
          </div>
          <div className="text-[15px] leading-relaxed text-ink-mid">
            {golfClass.times.map((time) => <p key={time}>{time}</p>)}
          </div>
          <div className="text-sm leading-relaxed text-ink-mid">
            <p><strong className="text-ink">${golfClass.series}</strong> for five classes</p>
            {golfClass.priceNote && <p className="text-[#674718]">{golfClass.priceNote}</p>}
            <p><strong className="text-ink">${golfClass.single}</strong> per class</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function GolfProgramGuide() {
  const { today } = useSessionCalendar();
  const winterFinished = today > golfSessionEnd;

  return (
    <section id="junior-golf" aria-labelledby="golf-program-heading" className="scroll-mt-[var(--site-header-height,130px)] border-y border-[#a1844c] bg-parchment px-6 py-12 text-ink lg:px-14 lg:py-16">
      <div className="mx-auto max-w-[1328px]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.19em] text-[#674718]">Tier 1 Golf Academy at WSC</p>
            <h2 id="golf-program-heading" className="text-[clamp(30px,4vw,52px)] font-light leading-tight tracking-[-0.03em]">Golf classes and prices</h2>
          </div>
          <a href={winterFinished ? golfDirectory : winterRegistration} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 bg-[#543b18] px-6 py-3 text-sm font-medium text-white hover:bg-dark-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
            {winterFinished ? "View current golf classes" : "Winter 1 registration"} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <p className="mt-5 max-w-[75ch] text-[15px] leading-relaxed text-ink-mid">
          Winter 1 runs January 4 to February 7, 2027. Choose the same day each week for five classes, or join a single class when space allows. Prices are before tax and times are Pacific. Holiday schedules vary.
          {winterFinished && " Check CourtReserve for current times, prices and openings."}
        </p>
        <h3 className="mt-7 text-xl font-medium text-ink">Junior golf</h3>
        <p className="mb-4 mt-1 text-sm text-ink-mid">Junior academy classes require a WSC membership with class registration privileges.</p>
        <ClassList classes={juniorClasses} label="Junior golf programs" />
        <details className="border-b border-ink/30">
          <summary className="w-fit cursor-pointer py-4 text-base font-medium text-ink underline decoration-[#a1844c] underline-offset-4 focus-visible:outline focus-visible:outline-offset-4">Adult and senior clinics</summary>
          <ClassList classes={adultClasses} label="Adult and senior golf clinics" />
        </details>
        <p className="mt-5 text-sm text-ink-mid">
          Need help choosing a class? <a href="mailto:Tier1golf@woodinvillesportsclub.com" className="font-medium text-[#674718] underline underline-offset-4">Email the golf team</a>.
        </p>
      </div>
    </section>
  );
}
