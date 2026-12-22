import { Link } from "wouter";
import { CampInterestForm } from "@/components/InquiryForms";
import ResponsiveImage from "@/components/ResponsiveImage";
import SEOHead from "@/components/SEOHead";
import StructuredData, { getBreadcrumbSchema } from "@/components/StructuredData";
import { SEO } from "@/lib/seo-data";

const HERO_IMG = "/images/wsc/tennis-core-group.webp";

// These describe Summer 2026. Do not present them as confirmed for 2027.
const lastSummer = [
  {
    name: "Tennis",
    ages: "Ages 3–18",
    text: "Red, orange, green and yellow ball groups, from first rallies to match play.",
  },
  {
    name: "Golf",
    ages: "Ages 7–18",
    text: "Time on the driving range, the practice greens and the indoor simulators.",
  },
  {
    name: "Adventure Club",
    ages: "Ages 5–12",
    text: "Games, team challenges and several sports, with a new part of the world each week.",
  },
];

export default function SummerInterestPage() {
  return (
    <div className="min-h-screen">
      <SEOHead {...SEO.summer} image={HERO_IMG} />
      <StructuredData
        schemas={[
          getBreadcrumbSchema([
            { name: "Home", url: "https://www.woodinvillesportsclub.com/" },
            { name: "Summer Camps", url: "https://www.woodinvillesportsclub.com/summer" },
          ]),
        ]}
      />

      <section className="bg-parchment pt-[var(--site-header-height,130px)]">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
          <div className="px-6 py-12 lg:px-14 lg:py-20">
            <h1 className="mb-5 max-w-[14ch] text-[clamp(36px,4.6vw,64px)] font-light leading-[1.06] tracking-[-0.035em] text-ink">
              Summer 2027 camps at WSC
            </h1>
            <p className="mb-9 max-w-[52ch] text-[17px] leading-[1.65] text-ink-mid">
              We're planning next summer now. Leave your email and we'll write
              when dates, prices and registration details are ready.
            </p>
            <CampInterestForm />
            <p className="mt-3 text-[13px] leading-[1.65] text-ink-mid">
              To stop these emails, write to{" "}
              <a
                href="mailto:info@woodinvillesportsclub.com"
                className="text-accent-on-light underline underline-offset-2"
              >
                info@woodinvillesportsclub.com
              </a>
              . See our{" "}
              <Link
                href="/policies#privacy"
                className="text-accent-on-light underline underline-offset-2"
              >
                privacy policy
              </Link>
              .
            </p>
          </div>
          <ResponsiveImage
            src={HERO_IMG}
            alt="A coach talks with six young tennis players beside a basket of balls on an indoor court"
            sizes="(min-width: 1024px) 50vw, 100vw"
            pictureClassName="block h-[280px] sm:h-[400px] lg:h-full"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover"
            style={{ objectPosition: "60% center" }}
          />
        </div>
      </section>

      <section className="bg-parchment-mid px-6 py-16 lg:px-14 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <h2 className="mb-4 text-[clamp(26px,2.8vw,38px)] font-light leading-[1.15] tracking-[-0.02em]">
              What families chose last summer
            </h2>
            <p className="max-w-[44ch] text-[16px] leading-[1.7] text-ink-mid">
              In 2026, campers trained in one program or paired two for a full
              day on our 67-acre Woodinville campus. The 2027 programs may
              differ.
            </p>
          </div>
          <dl className="border-t border-ink/15">
            {lastSummer.map(program => (
              <div
                key={program.name}
                className="grid gap-1 border-b border-ink/15 py-5 sm:grid-cols-[180px_1fr] sm:gap-6"
              >
                <dt className="text-[20px] font-normal tracking-[-0.01em] text-ink">
                  {program.name}
                  <span className="mt-1 block text-[14px] tracking-normal text-ink-mid">
                    {program.ages}
                  </span>
                </dt>
                <dd className="text-[16px] leading-[1.65] text-ink-mid">
                  {program.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-parchment px-6 py-14 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="mb-3 text-[24px] font-light tracking-[-0.02em]">
            Looking for something sooner?
          </h2>
          <p className="max-w-[60ch] text-[16px] leading-[1.7] text-ink-mid">
            Classes run through winter and spring. See the{" "}
            <Link href="/sessions" className="text-accent-on-light underline underline-offset-2">
              program calendar
            </Link>{" "}
            or call{" "}
            <a href="tel:+14254871090" className="whitespace-nowrap text-accent-on-light underline underline-offset-2">
              (425) 487-1090
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
