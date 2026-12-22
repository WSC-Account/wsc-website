import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import ResponsiveImage from "@/components/ResponsiveImage";
import SEOHead from "@/components/SEOHead";
import StructuredData, {
  getBreadcrumbSchema,
  getServiceSchema,
} from "@/components/StructuredData";
import { useSessionCalendar } from "@/hooks/useSessionCalendar";
import { COURT_RESERVE_PORTAL_URL, TIER_1_TENNIS_URL } from "@/lib/booking-links";
import { juniorCoreSchedule } from "@/lib/junior-core";
import { SEO } from "@/lib/seo-data";
import { calendarDay } from "@/lib/session-calendar";

const HERO_IMG = "/images/wsc/tennis-junior-forehand.webp";
const EVENT_DETAILS =
  "https://app.courtreserve.com/Online/Events/Details/6689/";
const COACH_EMAIL =
  "mailto:Tier1@woodinvillesportsclub.com?subject=Junior%20Core%20placement";
const button =
  "inline-flex min-h-11 items-center justify-center gap-2 px-6 py-3 text-sm no-underline transition-colors";
const section = "px-6 py-14 lg:px-14 lg:py-24";
const heading = "text-3xl lg:text-4xl font-light tracking-[-0.02em]";
const subheading = "text-2xl font-light tracking-[-0.02em]";
const textLink = "text-ink underline underline-offset-4";

function classDays(times: { day: string }[]) {
  const days = Array.from(new Set(times.map(({ day }) => day)));
  return days.length === 7 ? "Every day" : days.join(", ");
}

export default function KidsTennis() {
  const { today, open, next } = useSessionCalendar();
  const scheduleIsCurrent = today <= juniorCoreSchedule.end;
  const upcoming = open ?? next;

  return (
    <div>
      <SEOHead {...SEO.kidsTennis} image={HERO_IMG} />
      <StructuredData
        schemas={[
          getBreadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Tennis", url: "/tennis" },
            { name: "Kids' Tennis Lessons", url: SEO.kidsTennis.path },
          ]),
          getServiceSchema({
            name: "Tier 1 Core Kids' Tennis Lessons",
            description: SEO.kidsTennis.description,
            url: `https://www.woodinvillesportsclub.com${SEO.kidsTennis.path}`,
            serviceType: "Group tennis lessons for children",
            image: HERO_IMG,
            audience: "Children ages 3 and up",
          }),
        ]}
      />

      <section className="bg-dark-bg pt-[var(--site-header-height,130px)] text-parchment">
        <div className="max-w-[1440px] mx-auto grid lg:grid-cols-2">
          <div className="px-6 py-10 lg:px-14 lg:py-20 flex flex-col justify-center">
            <h1 className="text-[clamp(38px,5vw,66px)] font-light leading-[1.08] tracking-[-0.025em] mb-6">
              Kids’ tennis lessons at Tier 1 in Woodinville
            </h1>
            <p className="text-parchment/80 text-lg leading-relaxed max-w-lg">
              Tier 1 coaches teach the Core classes here at Woodinville Sports
              Club. Classes start at age 3, with no experience or evaluation
              needed.
            </p>
            <a
              href="#classes"
              className={`${button} mt-8 self-start bg-volt-bright text-dark-bg hover:bg-parchment`}
            >
              See levels and class days
            </a>
          </div>
          <ResponsiveImage
            src={HERO_IMG}
            alt="A young player in a blue shirt hitting a forehand on an indoor court"
            loading="eager"
            fetchPriority="high"
            className="w-full h-[280px] sm:h-[420px] lg:h-full object-cover"
            style={{ objectPosition: "45% center" }}
          />
        </div>
      </section>

      <section
        id="classes"
        className={`${section} bg-parchment scroll-mt-[var(--site-header-height,130px)]`}
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-16 mb-10">
            <div>
              <h2 className={`${heading} mb-4`}>Find your child’s level</h2>
              <p className="text-ink-mid leading-relaxed max-w-xl">
                New players start in Jump Start. If your child has played
                before,{" "}
                <a href={COACH_EMAIL} className={textLink}>
                  ask a coach which level fits
                </a>
                .
              </p>
            </div>
            <div className="border-l-2 border-volt pl-5 self-start">
              {scheduleIsCurrent ? (
                <>
                  <p className="font-medium text-ink mb-1">
                    {juniorCoreSchedule.label}
                  </p>
                  <p className="text-ink-mid leading-relaxed">
                    Choose a time to see open places and register. Times were
                    checked on {juniorCoreSchedule.verifiedOn}.
                  </p>
                </>
              ) : (
                <>
                  {upcoming && (
                    <p className="font-medium text-ink mb-1">
                      {upcoming.name} starts {upcoming.start}.{" "}
                      {open
                        ? "Registration is open."
                        : calendarDay(upcoming.sessionDrop) &&
                          `Registration opens ${upcoming.sessionDrop}.`}
                    </p>
                  )}
                  <p className="text-ink-mid leading-relaxed">
                    The days below are from last session. Use them as a guide,
                    and{" "}
                    <a
                      href={COURT_RESERVE_PORTAL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={textLink}
                    >
                      sign in to CourtReserve for current times
                    </a>
                    .
                  </p>
                </>
              )}
            </div>
          </div>

          <ul className="border-t border-wsc-border">
            {juniorCoreSchedule.classes.map(({ name, fit, times }) => (
              <li
                key={name}
                className="grid gap-4 border-b border-wsc-border py-6 lg:grid-cols-2 lg:gap-16 lg:py-7"
              >
                <div>
                  <h3 className="text-xl font-normal mb-2">{name}</h3>
                  <p className="text-ink-mid leading-relaxed">{fit}</p>
                </div>
                {scheduleIsCurrent ? (
                  <ul
                    aria-label={`${name} class times`}
                    className="grid content-start gap-x-10 gap-y-1 text-sm sm:grid-cols-2"
                  >
                    {times.map(({ day, time, event }) => (
                      <li
                        key={event}
                        className="flex min-h-7 items-baseline justify-between gap-3"
                      >
                        <span className="text-ink">{day}</span>
                        <a
                          href={`${EVENT_DETAILS}${event}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${textLink} tabular-nums`}
                          aria-label={`${name}, ${day}, ${time} in CourtReserve`}
                        >
                          {time}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-ink">
                    {classDays(times)}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${section} bg-parchment-mid`}>
        <div className="max-w-[1440px] mx-auto grid gap-12 lg:grid-cols-3 lg:gap-16">
          <div>
            <h2 className={`${subheading} mb-4`}>What to bring</h2>
            <ul className="space-y-2 text-ink-mid leading-relaxed">
              <li>A racquet. A coach can help with the size.</li>
              <li>Court shoes with non-marking soles, not running shoes.</li>
              <li>Clothes your child can run in.</li>
            </ul>
          </div>
          <div>
            <h2 className={`${subheading} mb-4`}>How to sign up</h2>
            <p className="text-ink-mid leading-relaxed mb-5">
              You need a{" "}
              <Link href="/membership" className={textLink}>
                pass that includes class registration
              </Link>
              . Then sign in to CourtReserve and choose a Core class.
            </p>
            <a
              href={COURT_RESERVE_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${button} bg-dark-bg text-parchment hover:bg-ink-mid`}
            >
              Find a class in CourtReserve
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div>
            <h2 className={`${subheading} mb-4`}>When they’re ready for more</h2>
            <p className="text-ink-mid leading-relaxed mb-2">
              The Tier 1 Academy trains here too, for players who want
              tournaments or more hours on court. It starts with a player
              evaluation.
            </p>
            <a
              href={TIER_1_TENNIS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${textLink} inline-flex min-h-11 items-center gap-2`}
            >
              See the Tier 1 Academy
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
