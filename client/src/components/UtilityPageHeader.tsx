import HeroSlideshow, { type HeroSlide } from "@/components/HeroSlideshow";

interface UtilityPageHeaderProps {
  eyebrow: string;
  headline: string;
  subtitle?: string;
  /** Optional photos that rotate behind the heading. */
  slides?: ReadonlyArray<HeroSlide>;
}

export default function UtilityPageHeader({
  eyebrow,
  headline,
  subtitle,
  slides,
}: UtilityPageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.08] bg-dark-bg pt-[var(--site-header-height,130px)]">
      {slides && <HeroSlideshow slides={slides} />}
      <div className={`relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-8 px-6 lg:grid-cols-[1fr_auto] lg:items-end lg:px-14 ${slides ? "content-end pb-10 pt-6 lg:min-h-[500px] lg:py-14" : "py-10 sm:py-12 lg:py-14"}`}>
        <div>
          <p className="mb-4 text-[12px] uppercase tracking-[0.22em] text-volt-bright sm:text-[13px]">
            {eyebrow}
          </p>
          <h1 className="max-w-[760px] text-[clamp(34px,5vw,58px)] font-light leading-[1.04] tracking-[-0.03em] text-parchment">
            {headline}
          </h1>
          {subtitle && (
            <p className={`mt-5 max-w-[700px] text-[15px] leading-[1.72] sm:text-[16px] ${slides ? "text-parchment/90" : "text-parchment/72"}`}>
              {subtitle}
            </p>
          )}
        </div>
        {!slides && (
          <div
            className="hidden items-center gap-3 pb-1 lg:flex"
            aria-hidden="true"
          >
            <span className="h-px w-20 bg-volt-bright/80" />
            <span className="h-1.5 w-1.5 bg-volt-bright" />
          </div>
        )}
      </div>
    </section>
  );
}
