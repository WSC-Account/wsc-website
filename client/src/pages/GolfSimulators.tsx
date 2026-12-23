import { Link } from "wouter";
import ResponsiveImage from "@/components/ResponsiveImage";
import SEOHead from "@/components/SEOHead";
import StructuredData, {
  getBreadcrumbSchema,
  getServiceSchema,
} from "@/components/StructuredData";
import { SEO } from "@/lib/seo-data";

const SITE = "https://www.woodinvillesportsclub.com";
const BAYS_IMG = "/images/wsc/swing-lab-simulators.webp";
const PRACTICE_IMG = "/images/wsc/swing-lab-junior-practice.webp";
const GUEST_BOOKING_URL =
  "https://app.courtreserve.com/Online/PublicBookings/6689?tab=reserve&step=initial";
const MEMBER_PORTAL_URL =
  "https://app.courtreserve.com/Online/Portal/Index/6689";

const button =
  "inline-flex min-h-11 items-center justify-center px-6 py-3 text-[15px] font-medium no-underline transition-colors duration-150";
const section =
  "px-6 py-16 lg:px-14 lg:py-24 scroll-mt-[var(--site-header-height,130px)]";
const heading =
  "text-[clamp(28px,3vw,42px)] font-light leading-[1.15] tracking-[-0.02em]";
const textLink = "text-ink underline underline-offset-4 hover:text-ink-mid";

const bookingSteps = [
  {
    title: "Open CourtReserve",
    text: "Book as a guest, or sign in if you’re a member.",
  },
  {
    title: "Choose players and time",
    text: "Up to four people can share a bay, for one or two hours.",
  },
  {
    title: "Check the price and reserve",
    text: "You’ll see the price before you confirm.",
  },
];

const waysToPlay = [
  {
    title: "Play a course",
    text: "Choose from more than 2,000 courses, on your own or in a match with friends.",
  },
  {
    title: "Practice your swing",
    text: "See carry, ball speed, spin and club path after every shot.",
  },
];

export default function GolfSimulators() {
  return (
    <div>
      <SEOHead {...SEO.golfSimulators} image={BAYS_IMG} />
      <StructuredData
        schemas={[
          getBreadcrumbSchema([
            { name: "Home", url: `${SITE}/` },
            { name: "Golf", url: `${SITE}/golf` },
            { name: "Golf Simulators", url: `${SITE}${SEO.golfSimulators.path}` },
          ]),
          getServiceSchema({
            name: "Swing Lab Golf Simulators",
            description: SEO.golfSimulators.description,
            url: `${SITE}${SEO.golfSimulators.path}`,
            serviceType: "Indoor golf simulator rental",
            image: BAYS_IMG,
            audience: "Junior and adult golfers",
          }),
        ]}
      />

      <section className="bg-dark-bg pt-[var(--site-header-height,130px)] text-parchment">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col justify-center px-6 py-12 lg:px-14 lg:py-20">
            <h1 className="mb-6 text-[clamp(36px,4.6vw,62px)] font-light leading-[1.08] tracking-[-0.025em]">
              Swing Lab indoor golf simulators
            </h1>
            <p className="max-w-[46ch] text-[17px] leading-relaxed text-parchment/85">
              Play a course or work on your swing, whatever the weather. Four
              bays, starting at $48 an hour. No membership needed.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={GUEST_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${button} bg-volt-bright text-dark-bg hover:bg-parchment`}
              >
                Book a simulator
              </a>
              <a
                href="#how-to-book"
                className="inline-flex min-h-11 items-center text-[15px] text-parchment underline underline-offset-4 hover:text-white"
              >
                How booking works
              </a>
            </div>
          </div>
          <ResponsiveImage
            src={BAYS_IMG}
            alt="Two Swing Lab simulator bays with a table and stools between them"
            loading="eager"
            fetchPriority="high"
            className="h-[280px] w-full object-cover sm:h-[420px] lg:h-full lg:min-h-[560px]"
            style={{ objectPosition: "center 60%" }}
          />
        </div>
      </section>

      <section
        id="how-to-book"
        aria-labelledby="how-to-book-heading"
        className={`${section} bg-parchment`}
      >
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 id="how-to-book-heading" className={heading}>
              How to book
            </h2>
            <p className="mt-5 max-w-[42ch] text-[16px] leading-[1.75] text-ink-mid">
              You pay for the bay, not per person. The price depends on the day
              and time. All-Access members save 5%.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={GUEST_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${button} bg-dark-bg text-parchment hover:bg-dark-mid`}
              >
                Book as a guest
              </a>
              <a
                href={MEMBER_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${button} border border-ink/40 text-ink hover:bg-parchment-mid`}
              >
                Sign in as a member
              </a>
            </div>
          </div>
          <ol className="m-0 list-none border-t border-wsc-border p-0">
            {bookingSteps.map((step, index) => (
              <li
                key={step.title}
                className="grid grid-cols-[2.5rem_1fr] border-b border-wsc-border py-6"
              >
                <span aria-hidden="true" className="text-[22px] font-light text-accent-on-light">
                  {index + 1}
                </span>
                <div>
                  <h3 className="mb-1.5 text-[19px] font-normal">{step.title}</h3>
                  <p className="max-w-[60ch] text-[16px] leading-[1.7] text-ink-mid">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="play-heading" className={`${section} bg-parchment-mid`}>
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <ResponsiveImage
            src={PRACTICE_IMG}
            alt="A golfer lining up a shot in a Swing Lab bay with shot numbers on the screen"
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
            style={{ objectPosition: "center 30%" }}
          />
          <div>
            <h2 id="play-heading" className={heading}>
              What you can do in a bay
            </h2>
            <dl className="mt-8">
              {waysToPlay.map(item => (
                <div key={item.title} className="border-t border-ink/15 py-5">
                  <dt className="mb-1 text-[19px]">{item.title}</dt>
                  <dd className="m-0 max-w-[60ch] text-[16px] leading-[1.7] text-ink-mid">{item.text}</dd>
                </div>
              ))}
            </dl>
            <p className="border-t border-ink/15 pt-6 text-[16px] leading-[1.75] text-ink-mid">
              Want a coach with you?{" "}
              <Link href="/golf-lessons" className={textLink}>
                Request a golf lesson
              </Link>
              . Questions? Call the golf desk at{" "}
              <a href="tel:4254857319" className={`${textLink} whitespace-nowrap`}>
                (425) 485-7319
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
