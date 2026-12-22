import { useState } from "react";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import ResponsiveImage from "@/components/ResponsiveImage";
import SEOHead from "@/components/SEOHead";
import StructuredData, {
  getBreadcrumbSchema,
} from "@/components/StructuredData";
import { useSessionCalendar } from "@/hooks/useSessionCalendar";
import {
  COURT_RESERVE_PORTAL_URL,
  TIER_1_GOLF_URL,
  TIER_1_TENNIS_URL,
} from "@/lib/booking-links";
import {
  classPassPrice,
  firstStep,
  players,
  sports,
  type FirstStep,
  type Player,
  type Sport,
} from "@/lib/first-steps";
import { SEO } from "@/lib/seo-data";

const DIRECTIONS_URL = `https://maps.google.com/?q=${encodeURIComponent("15327 140th Pl NE, Woodinville, WA 98072")}`;
const heading =
  "text-[clamp(28px,3vw,40px)] font-light leading-[1.15] tracking-[-0.03em]";
const inlineLink = "text-ink underline underline-offset-4";

const tier1Programs = [
  {
    title: "First tennis lessons",
    body: "Core classes are for juniors from age 3. You can register without an evaluation.",
  },
  {
    title: "Golf classes",
    body: "Juniors start at age 4. There are also beginner, women’s, men’s and senior classes for adults.",
  },
  {
    title: "Academy training",
    body: "For juniors ready to compete. Tennis players train after school or full time for tournaments and college tennis, and High Performance golf starts at age 10. Players need a coach’s approval to join.",
  },
];

const visitFacts = [
  {
    title: "Getting here",
    body: (
      <>
        15327 140th Pl NE, Woodinville. Parking is free.{" "}
        <a
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={inlineLink}
        >
          Get directions
        </a>
      </>
    ),
  },
  {
    title: "Checking in",
    body: "Come in 10 to 15 minutes early and check in at the front desk or in the CourtReserve app before you go to your court.",
  },
  {
    title: "Going to the driving range",
    body: "You don’t need a pass. Buy a bucket at the range.",
  },
  {
    title: "Hours",
    body: "Tennis and gym: 6 am to 11 pm on weekdays, 7 am to 10 pm on weekends. Golf: 9 am to 10 pm every day. Holiday hours may vary.",
  },
];

function Choice<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: ReadonlyArray<{ id: T; label: string }>;
  value?: T;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-[20px] font-normal tracking-[-0.02em]">
        {legend}
      </legend>
      <div className="grid grid-cols-2 gap-2">
        {options.map(option => (
          <label
            key={option.id}
            className="relative flex min-h-[52px] cursor-pointer items-center border border-ink/35 px-4 text-[16px] transition-colors hover:border-ink has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-parchment has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-ink"
          >
            <input
              type="radio"
              name={name}
              value={option.id}
              checked={value === option.id}
              onChange={() => onChange(option.id)}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function StepLink({
  link,
  className,
}: {
  link: FirstStep["action"];
  className: string;
}) {
  if (link.href.startsWith("/"))
    return (
      <Link href={link.href} className={className}>
        {link.label}
      </Link>
    );
  const external = link.href.startsWith("https://");
  return (
    <a
      href={link.href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={className}
    >
      {link.label}
      {external && <ArrowUpRight size={16} aria-hidden="true" />}
    </a>
  );
}

// Turn the emails and phone numbers in plain copy into links.
function linkContacts(text: string) {
  return text
    .split(/([\w.]+@woodinvillesportsclub\.com|\(425\) \d{3}-\d{4})/)
    .map((part, index) =>
      index % 2 ? (
        <a
          key={index}
          href={
            part.includes("@")
              ? `mailto:${part}`
              : `tel:+1${part.replace(/\D/g, "")}`
          }
          className={
            part.includes("@")
              ? `${inlineLink} [overflow-wrap:anywhere]`
              : `${inlineLink} whitespace-nowrap`
          }
        >
          {part}
        </a>
      ) : (
        part
      )
    );
}

function readChoice<T extends string>(
  key: string,
  options: ReadonlyArray<{ id: T }>
) {
  const value = new URLSearchParams(window.location.search).get(key);
  return options.find(option => option.id === value)?.id;
}

// Keep the choice in the address so a result can be shared or bookmarked.
function saveChoice(key: string, value: string) {
  const url = new URL(window.location.href);
  url.searchParams.set(key, value);
  window.history.replaceState(window.history.state, "", url);
}

export default function NewHere() {
  const { today } = useSessionCalendar();
  const [player, setPlayer] = useState<Player | undefined>(() =>
    readChoice("who", players)
  );
  const [sport, setSport] = useState<Sport | undefined>(() =>
    readChoice("sport", sports)
  );
  const step = player && sport ? firstStep(player, sport, today) : undefined;

  return (
    <div className="min-h-screen bg-parchment">
      <SEOHead {...SEO.newHere} image="/images/wsc/contact-campus.webp" />
      <StructuredData
        schemas={[
          getBreadcrumbSchema([
            { name: "Home", url: "https://www.woodinvillesportsclub.com/" },
            {
              name: "New here?",
              url: "https://www.woodinvillesportsclub.com/new-here",
            },
          ]),
        ]}
      />

      <section className="bg-dark-bg pt-[var(--site-header-height,130px)] text-parchment">
        <div className="mx-auto max-w-[1440px] px-6 py-9 lg:px-14 lg:py-14">
          <h1 className="text-[clamp(34px,5vw,58px)] font-light leading-[1.06] tracking-[-0.035em]">
            New here? Find your first step.
          </h1>
          <p className="mt-4 max-w-[56ch] text-[16px] leading-[1.65] text-parchment/85">
            Tell us who is playing and which sport. You will see where to
            start, what it costs and what to bring.
          </p>
        </div>
      </section>

      <section className="px-6 py-9 lg:px-14 lg:py-16">
        <div className="mx-auto grid max-w-[1328px] items-start gap-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-16">
          <div className="space-y-8 lg:sticky lg:top-[calc(var(--site-header-height,130px)+2rem)]">
            <Choice
              legend="Who’s playing?"
              name="who"
              options={players}
              value={player}
              onChange={value => {
                setPlayer(value);
                saveChoice("who", value);
              }}
            />
            <Choice
              legend="Which sport?"
              name="sport"
              options={sports}
              value={sport}
              onChange={value => {
                setSport(value);
                saveChoice("sport", value);
              }}
            />
          </div>

          <div className="bg-parchment-mid" aria-live="polite">
            <ResponsiveImage
              src={step?.image.src ?? "/images/wsc/contact-campus.webp"}
              alt={step?.image.alt ?? "The Woodinville Sports Club campus"}
              loading="eager"
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="aspect-[16/7] w-full object-cover"
              style={{ objectPosition: step?.image.position ?? "center" }}
            />
            {step ? (
              <div className="p-6 sm:p-9">
                <h2 className={heading}>{step.title}</h2>
                <p className="mt-4 max-w-[60ch] text-[16px] leading-[1.65] text-ink-mid">
                  {linkContacts(step.intro)}
                </p>
                <dl className="mt-7 border-b border-ink/20">
                  {step.facts.map(fact => (
                    <div
                      key={fact.label}
                      className="grid gap-1 border-t border-ink/20 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6"
                    >
                      <dt className="text-[16px] font-medium">{fact.label}</dt>
                      <dd className="space-y-1 text-[16px] leading-[1.6] text-ink-mid">
                        {fact.lines.map(line => (
                          <p key={line}>{linkContacts(line)}</p>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <StepLink
                    link={step.action}
                    className="home-button bg-ink text-parchment hover:bg-ink-mid"
                  />
                  <StepLink link={step.more} className="home-text-link" />
                </div>
                {step.alternative && (
                  <p className="mt-6 max-w-[62ch] text-[16px] leading-[1.65] text-ink-mid">
                    {linkContacts(step.alternative)}
                  </p>
                )}
              </div>
            ) : (
              <p className="p-6 text-[18px] leading-[1.6] text-ink-mid sm:p-9">
                {player
                  ? "Now choose a sport."
                  : sport
                    ? "Now choose who’s playing."
                    : "Choose one of each to see your first step."}
              </p>
            )}
          </div>
        </div>
      </section>

      <section
        id="tier-1"
        className="scroll-mt-[var(--site-header-height,130px)] border-t border-wsc-border px-6 py-12 lg:px-14 lg:py-20"
      >
        <div className="mx-auto grid max-w-[1328px] items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-16">
          <ResponsiveImage
            src="/images/wsc/tennis-coach-conversation.webp"
            alt="A Tier 1 coach talking with a player on an indoor court at Woodinville Sports Club"
            loading="lazy"
            sizes="(min-width: 1024px) 36vw, 100vw"
            className="aspect-[3/2] w-full object-cover"
            style={{ objectPosition: "center 30%" }}
          />
          <div>
            <h2 className={heading}>Tier 1 is our academy</h2>
            <p className="mt-4 max-w-[60ch] text-[16px] leading-[1.65] text-ink-mid">
              Woodinville Sports Club is the place: the courts, the range, the
              gym and your pass. Tier 1 Performance is the academy that
              coaches here. It teaches kids’ tennis and our golf classes, from
              a first lesson to tournament training.
            </p>
            <dl className="mt-7 border-b border-ink/20">
              {tier1Programs.map(program => (
                <div
                  key={program.title}
                  className="grid gap-1 border-t border-ink/20 py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6"
                >
                  <dt className="text-[16px] font-medium">{program.title}</dt>
                  <dd className="text-[16px] leading-[1.6] text-ink-mid">
                    {program.body}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1">
              <StepLink
                link={{ label: "Explore Tier 1 Tennis", href: TIER_1_TENNIS_URL }}
                className="home-text-link"
              />
              <StepLink
                link={{ label: "Explore Tier 1 Golf", href: TIER_1_GOLF_URL }}
                className="home-text-link"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-parchment-mid px-6 py-12 lg:px-14 lg:py-20">
        <div className="mx-auto grid max-w-[1328px] gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-16">
          <h2 className={heading}>Your first visit</h2>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {visitFacts.map(fact => (
              <div key={fact.title}>
                <dt className="text-[18px] font-medium tracking-[-0.01em]">
                  {fact.title}
                </dt>
                <dd className="mt-2 text-[16px] leading-[1.65] text-ink-mid">
                  {fact.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="px-6 py-12 lg:px-14 lg:py-20">
        <div className="mx-auto grid max-w-[1328px] gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-16">
          <h2 className={heading}>How to join a class</h2>
          <div>
            <ol className="list-decimal space-y-4 pl-5 text-[16px] leading-[1.65] text-ink-mid marker:text-ink">
              <li className="pl-2">
                Create an account in{" "}
                <a
                  href={COURT_RESERVE_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={inlineLink}
                >
                  CourtReserve
                </a>
                , our booking site.
              </li>
              <li className="pl-2">
                Add a Class Registration Pass. It costs {classPassPrice} and
                covers your household. If you also want to book courts or use
                the gym,{" "}
                <Link href="/membership" className={inlineLink}>
                  compare the passes
                </Link>{" "}
                first.
              </li>
              <li className="pl-2">
                Choose your class and register. Class fees are separate from
                the pass.
              </li>
            </ol>
            <p className="mt-8 border-t border-wsc-border pt-6 text-[16px] leading-[1.65] text-ink-mid">
              Prefer to talk to someone? Call the front desk at{" "}
              <a href="tel:+14254871090" className={inlineLink}>
                (425) 487-1090
              </a>{" "}
              or email{" "}
              <a
                href="mailto:info@woodinvillesportsclub.com"
                className={`${inlineLink} [overflow-wrap:anywhere]`}
              >
                info@woodinvillesportsclub.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
