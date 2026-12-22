import { Link } from "wouter";
import ResponsiveImage from "@/components/ResponsiveImage";
import SEOHead from "@/components/SEOHead";
import StructuredData, {
  getBreadcrumbSchema,
  getServiceSchema,
} from "@/components/StructuredData";
import { membershipPasses } from "@/lib/membership-passes";
import { SEO } from "@/lib/seo-data";

const SITE = "https://www.woodinvillesportsclub.com";
const BAYS_IMG = "/images/wsc/swing-lab-simulators.webp";
const PRACTICE_IMG = "/images/wsc/swing-lab-junior-practice.webp";
const LESSON_IMG = "/images/wsc/swing-lab-private-lesson.webp";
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
    title: "Open the booking page",
    text: "Guests book on CourtReserve without a membership. Members sign in first, so their member rate applies.",
  },
  {
    title: "Choose players and time",
    text: "Up to four people can share a bay, for one or two hours. CourtReserve then shows the times that are open.",
  },
  {
    title: "Confirm your bay",
    text: "Pick a time and you’ll see the price before you reserve. Simulators are booked in advance, so reserve before you drive over.",
  },
];

// Guest rates and times as shown in CourtReserve on December 21, 2026.
const rates = [
  {
    price: "$48",
    name: "Off-peak",
    times: ["Weekdays before 4 pm and at 10 pm", "Weekends before 10 am"],
  },
  {
    price: "$60",
    name: "Peak",
    times: ["Weekdays from 4 pm to 10 pm", "Weekends from 10 am"],
  },
];

const waysToPlay = [
  {
    title: "Play a course",
    text: "GSPro has more than 2,000 courses to choose from, so you can play a different one each visit.",
  },
  {
    title: "Practice one thing",
    text: "Use the on-screen range to work through a club or a shot, with numbers after every swing.",
  },
  {
    title: "Play a match",
    text: "Set up stroke play, match play, scramble, best ball, alternate shot or Stableford with your group.",
  },
];

const readings = [
  { name: "Ball speed", text: "How fast the ball leaves the clubface." },
  { name: "Carry", text: "How far the ball flies before it lands." },
  { name: "Total spin", text: "How much the ball spins, which affects height and stopping." },
  { name: "Spin axis", text: "The tilt of that spin, which curves the ball left or right." },
  { name: "Club path", text: "The direction the club is moving through impact." },
  { name: "Angle of attack", text: "Whether the club is moving up or down at impact." },
];

const passFor = (id: string) => {
  const pass = membershipPasses.find(item => item.id === id);
  if (!pass) throw new Error(`Unknown membership pass: ${id}`);
  return pass;
};
const courtAndRange = passFor("court-and-range");
const allAccess = passFor("all-access");

const access = [
  {
    name: "Guest",
    cost: "No pass needed",
    text: "Book online as a guest.",
  },
  {
    name: courtAndRange.name,
    cost: `${courtAndRange.rates[0].price} a ${courtAndRange.rates[0].period} + tax`,
    text: "Reserve simulators up to 7 days ahead.",
  },
  {
    name: allAccess.name,
    cost: `From ${allAccess.rates[0].price} a ${allAccess.rates[0].period} + tax`,
    text: "Reserve up to 10 days ahead and save 5% on simulators.",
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
              Four indoor bays in Woodinville where you can play a full course,
              work on your swing or set up a match with friends. Bays start at
              $48 an hour, and you don’t need a membership.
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
              Every simulator reservation goes through CourtReserve, the club’s
              online booking system.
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

      <section
        id="prices"
        aria-labelledby="prices-heading"
        className={`${section} bg-dark-bg text-parchment`}
      >
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 id="prices-heading" className={heading}>
              Simulator prices
            </h2>
            <p className="mt-5 max-w-[42ch] text-[16px] leading-[1.75] text-parchment/80">
              You pay for the bay, not per person. One golfer or four, the
              hourly price is the same.
            </p>
            <p className="mt-4 max-w-[42ch] text-[16px] leading-[1.75] text-parchment/80">
              Start times run from 6 am to 10 pm on weekdays and 7 am to 9 pm
              on weekends. Holiday times can differ.
            </p>
          </div>
          <dl className="border-t border-parchment/20">
            {rates.map(rate => (
              <div
                key={rate.name}
                className="grid gap-x-8 gap-y-3 border-b border-parchment/20 py-7 sm:grid-cols-[1fr_1.3fr] sm:items-center"
              >
                <dt>
                  <span className="block text-[19px]">{rate.name}</span>
                  <span className="text-[44px] font-light leading-tight tracking-[-0.02em]">
                    {rate.price}
                  </span>{" "}
                  <span className="text-[16px] text-parchment/80">an hour</span>
                </dt>
                <dd className="m-0 text-[16px] leading-[1.7] text-parchment/80">
                  {rate.times.map(time => (
                    <span key={time} className="block">{time}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="play-heading" className={`${section} bg-parchment-mid`}>
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <ResponsiveImage
            src={PRACTICE_IMG}
            alt="A golfer lining up a shot in a Swing Lab bay with shot numbers on the screen"
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
            style={{ objectPosition: "center 30%" }}
          />
          <div>
            <h2 id="play-heading" className={heading}>
              What you can do in a bay
            </h2>
            <p className="mt-5 max-w-[60ch] text-[16px] leading-[1.75] text-ink-mid">
              You hit a real ball with a real club into a screen. A Uneekor
              launch monitor above you reads the shot, and GSPro software shows
              where it goes. The room has tables, seating and TVs for the
              people waiting their turn.
            </p>
            <dl className="mt-8">
              {waysToPlay.map(item => (
                <div key={item.title} className="border-t border-ink/15 py-5">
                  <dt className="mb-1 text-[19px]">{item.title}</dt>
                  <dd className="m-0 max-w-[60ch] text-[16px] leading-[1.7] text-ink-mid">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="readings-heading" className={`${section} bg-dark-bg text-parchment`}>
        <div className="mx-auto max-w-[1440px]">
          <h2 id="readings-heading" className={heading}>
            What the screen tells you
          </h2>
          <p className="mt-5 max-w-[60ch] text-[16px] leading-[1.75] text-parchment/80">
            Each swing gives you up to 24 data points. You don’t need all of
            them. These six explain most shots.
          </p>
          <dl className="mt-10 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {readings.map(item => (
              <div key={item.name} className="border-t border-parchment/20 py-5">
                <dt className="mb-1 text-[19px]">{item.name}</dt>
                <dd className="m-0 text-[16px] leading-[1.65] text-parchment/80">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="lessons-heading" className={`${section} bg-parchment`}>
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <h2 id="lessons-heading" className={heading}>
              Take a lesson in the Swing Lab
            </h2>
            <p className="mt-5 max-w-[60ch] text-[16px] leading-[1.75] text-ink-mid">
              WSC golf coaches teach private lessons here and on the driving
              range. Indoors, you and your coach can look at the numbers from
              each swing together and see what a change does. Send a request and
              tell us what you want to work on.
            </p>
            <Link
              href="/golf-lessons"
              className={`${button} mt-7 border border-ink/40 text-ink hover:bg-parchment-mid`}
            >
              Request a golf lesson
            </Link>
          </div>
          <ResponsiveImage
            src={LESSON_IMG}
            alt="A golf coach adjusting a golfer’s backswing in front of a simulator screen"
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
            style={{ objectPosition: "center 40%" }}
          />
        </div>
      </section>

      <section aria-labelledby="access-heading" className={`${section} bg-parchment-mid`}>
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 id="access-heading" className={heading}>
              Guests and members
            </h2>
            <p className="mt-5 max-w-[42ch] text-[16px] leading-[1.75] text-ink-mid">
              Anyone can book. If you have a pass, sign in to CourtReserve
              before you reserve.
            </p>
            <Link href="/membership" className={`${textLink} mt-5 inline-flex min-h-11 items-center text-[15px]`}>
              Compare membership passes
            </Link>
          </div>
          <dl className="border-t border-ink/15">
            {access.map(item => (
              <div
                key={item.name}
                className="grid gap-x-8 gap-y-1 border-b border-ink/15 py-6 sm:grid-cols-[1fr_1.3fr]"
              >
                <dt>
                  <span className="block text-[19px]">{item.name}</span>
                  <span className="text-[15px] text-ink-mid">{item.cost}</span>
                </dt>
                <dd className="m-0 text-[16px] leading-[1.7] text-ink-mid">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="visit-heading" className={`${section} bg-parchment`}>
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 id="visit-heading" className={heading}>
              Swing Lab or driving range?
            </h2>
            <p className="mt-5 max-w-[60ch] text-[16px] leading-[1.75] text-ink-mid">
              Choose the Swing Lab to play courses indoors or study your swing
              numbers. Choose the range to buy a bucket and watch the ball fly
              outside. The range is open to the public, no membership required.
            </p>
            <Link href="/golf/driving-range" className={`${textLink} mt-3 inline-flex min-h-11 items-center text-[15px]`}>
              See range hours and prices
            </Link>
          </div>
          <div>
            <h2 className={heading}>Questions before you book</h2>
            <p className="mt-5 max-w-[60ch] text-[16px] leading-[1.75] text-ink-mid">
              Call the golf desk at{" "}
              <a href="tel:4254857319" className={`${textLink} whitespace-nowrap`}>
                (425) 485-7319
              </a>
              . The Swing Lab is on the WSC campus at 15327 140th Pl NE,
              Woodinville, WA 98072, with free parking.
            </p>
            <a
              href={GUEST_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${button} mt-7 bg-dark-bg text-parchment hover:bg-dark-mid`}
            >
              Book a simulator
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
