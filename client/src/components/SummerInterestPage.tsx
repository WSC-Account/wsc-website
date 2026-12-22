import { Link } from "wouter";
import { CampInterestForm } from "@/components/InquiryForms";
import ResponsiveImage from "@/components/ResponsiveImage";
import SEOHead from "@/components/SEOHead";
import StructuredData, { getBreadcrumbSchema } from "@/components/StructuredData";
import { SEO } from "@/lib/seo-data";

const HERO_IMG = "/images/wsc/tennis-core-group.webp";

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
          <div className="px-6 py-12 lg:px-14 lg:py-24">
            <h1 className="mb-5 max-w-[14ch] text-[clamp(36px,4.6vw,64px)] font-light leading-[1.06] tracking-[-0.035em] text-ink">
              Summer 2027 camps at WSC
            </h1>
            <p className="mb-9 max-w-[52ch] text-[17px] leading-[1.65] text-ink-mid">
              Last summer we ran tennis, golf and Adventure Club. We're planning
              the next one now. Leave your email and we'll write when the
              details are ready.
            </p>
            <div className="max-w-[460px]">
              <CampInterestForm />
            </div>
            <p className="mt-5 max-w-[460px] text-[13px] leading-[1.65] text-ink-mid">
              This does not hold a spot. We'll send summer camp news only. To
              stop, write to{" "}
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
            pictureClassName="relative block h-[280px] sm:h-[400px] lg:h-auto"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: "60% center" }}
          />
        </div>
      </section>
    </div>
  );
}
