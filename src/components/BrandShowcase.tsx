import { BRANDS } from "../data/portfolio";

export function BrandShowcase() {
  const trackItems = [...BRANDS, ...BRANDS];

  const renderTrack = (keyPrefix: string, ariaHidden?: boolean) => (
    <div
      aria-hidden={ariaHidden}
      className={`animate-marquee-track flex shrink-0 items-baseline ${
        ariaHidden ? "motion-reduce:hidden" : ""
      }`}
    >
      {trackItems.map((brand, idx) => (
        <div
          key={`${keyPrefix}-${brand.name}-${idx}`}
          className="flex shrink-0 items-baseline gap-2.5 pr-6 sm:gap-3 sm:pr-12"
        >
          <span className="font-serif text-lg font-normal tracking-wide text-[#1F171A] sm:text-2xl">
            {brand.name}
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#8F455C]">
            {brand.category}
          </span>
          <span
            aria-hidden="true"
            className="ml-3.5 text-xs text-[rgba(31,23,26,0.22)] sm:ml-9"
          >
            /
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <section
      aria-label="Selected brand collaborations"
      className="border-y border-[rgba(31,23,26,0.11)] bg-[#FFFFFF] py-4 sm:py-6"
    >
      <div className="mx-auto flex max-w-[1380px] flex-col gap-2.5 px-5 sm:gap-3 sm:px-8 lg:flex-row lg:items-center lg:gap-10 lg:px-12">
        <p className="shrink-0 text-[10px] font-medium uppercase tracking-[0.24em] text-[#826A73]">
          Selected Collaborations
        </p>

        {/* Seamless Dual-Track Infinite Marquee */}
        <div className="group relative min-w-0 flex-1 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-[#FFFFFF] to-transparent sm:w-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-[#FFFFFF] to-transparent sm:w-20"
          />

          <div className="flex w-max motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:gap-y-2">
            {renderTrack("primary", false)}
            {renderTrack("duplicate", true)}
          </div>
        </div>
      </div>
    </section>
  );
}
