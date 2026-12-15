import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowDownToLine } from "lucide-react";
import { PROFILE } from "../data/portfolio";
import { BloomingFlower } from "./floral/BloomingFlower";
import { BotanicalStem } from "./floral/BotanicalStem";
import { FloatingPetals } from "./floral/FloatingPetals";
import { WildflowerSprig } from "./floral/WildflowerSprig";

interface HeroProps {
  onExploreArchive?: () => void;
}

export function Hero({ onExploreArchive }: HeroProps) {
  const prefersReduced = useReducedMotion();

  const fadeUp = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.55,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="hero"
      className="relative overflow-hidden pb-10 pt-24 sm:pb-12 sm:pt-26 lg:flex lg:min-h-[min(80vh,690px)] lg:items-center lg:pb-12 lg:pt-22"
      style={{
        background:
          "linear-gradient(162deg, #FAF6F4 0%, #FAF6F4 52%, #F6E9ED 100%)",
      }}
    >
      <FloatingPetals count={9} className="z-0" />

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-7 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Identity & Specs Column — Framed by Asymmetric Left & Right Florals */}
          <div className="relative z-20 mx-auto w-full max-w-xl lg:col-span-5 lg:mx-0 lg:max-w-none">
            {/* Left of Hero Text Area (Desktop & Tablet): Sweeping Stem + Lower Rose Bloom */}
            <BotanicalStem className="pointer-events-none absolute -left-10 -top-8 z-0 hidden h-44 w-32 opacity-58 sm:block md:-left-14 lg:-left-16 lg:-top-10 lg:h-52 lg:w-36 xl:-left-20 xl:h-60 xl:w-44" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-8 -bottom-3 z-0 hidden sm:block md:-left-12 lg:-left-14 lg:-bottom-4 xl:-left-18"
            >
              <BloomingFlower
                variant="rose"
                size={116}
                immediate
                swayDuration={10.4}
                swayDelay={1.6}
                className="opacity-85"
              />
            </div>

            {/* Left of Hero Text Area (Mobile): Subtle Lower-Left Margin Stem Clear of Copy */}
            <BotanicalStem className="pointer-events-none absolute -left-6 -bottom-4 z-0 h-24 w-16 opacity-38 sm:hidden" />

            {/* Right of Hero Text Area (Desktop & Tablet): Asymmetric Multi-Species Cluster + Lower Rose Sprig */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -top-6 z-0 hidden items-end sm:flex md:-right-10 lg:-right-6 lg:-top-10 xl:-right-4"
            >
              <WildflowerSprig
                variant="ivory"
                size={108}
                immediate
                flip
                swayDuration={9.4}
                swayDelay={2.2}
                className="-mr-5 opacity-85"
              />
              <BloomingFlower
                variant="blush"
                size={136}
                immediate
                flip
                swayDuration={8.2}
                swayDelay={1.8}
                className="opacity-90"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 bottom-0 z-0 hidden md:block lg:-right-5"
            >
              <WildflowerSprig
                variant="rose"
                size={88}
                immediate
                swayDuration={11.0}
                swayDelay={2.9}
                className="opacity-72"
              />
            </div>

            {/* Right of Hero Text Area (Mobile): Compact Wildflower in Open Pocket Beside Name */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-10 z-0 opacity-80 sm:hidden"
            >
              <WildflowerSprig
                variant="blush"
                size={72}
                immediate
                flip
                swayDuration={9.0}
                swayDelay={1.8}
              />
            </div>

            <div className="relative z-10 text-center md:text-left">
              <motion.p
                {...fadeUp(0)}
                className="mx-auto max-w-[310px] text-[10px] font-medium uppercase leading-relaxed tracking-[0.16em] text-[#8F455C] sm:max-w-md sm:text-[11px] sm:tracking-[0.2em] md:mx-0 md:max-w-none"
              >
                {PROFILE.location} · {PROFILE.roles.join(" · ")}
              </motion.p>

              <motion.h1
                {...fadeUp(0.06)}
                className="mx-auto mt-3 w-fit max-w-full text-left font-serif text-[2.55rem] font-light leading-[0.95] tracking-[-0.02em] text-[#1F171A] min-[390px]:text-[2.95rem] sm:mt-3.5 sm:text-[3.85rem] md:mx-0 md:w-auto lg:text-[4.75rem]"
              >
                <span className="block pr-8 min-[390px]:pr-10 sm:pr-12 md:pr-0">
                  Jessica
                </span>
                <span className="block pl-8 italic font-normal text-[#8F455C] min-[390px]:pl-10 sm:pl-12 md:pl-10 lg:pl-12">
                  Naurellia
                </span>
              </motion.h1>

              <motion.div
                {...fadeUp(0.12)}
                className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3.5 sm:mt-7 sm:gap-6 md:justify-start"
              >
                <a
                  href="#projects"
                  onClick={(e) => {
                    if (onExploreArchive) {
                      e.preventDefault();
                      onExploreArchive();
                    }
                  }}
                  className="inline-flex min-h-[44px] touch-manipulation items-center gap-3 bg-[#1F171A] px-5 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF6F4] transition-colors duration-300 hover:bg-[#8F455C] sm:px-6"
                >
                  <span>Explore Archive</span>
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.pdfUrl}
                  download={PROFILE.pdfFilename}
                  className="editorial-link inline-flex touch-manipulation items-center gap-2 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#1F171A] transition-colors hover:text-[#8F455C]"
                >
                  <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Combined PDF</span>
                </a>
              </motion.div>

              <motion.dl
                {...fadeUp(0.16)}
                className="mx-auto mt-6 grid max-w-md grid-cols-3 border-y border-[rgba(31,23,26,0.12)] py-3 sm:mt-8 sm:py-3.5 md:mx-0"
              >
                <div className="px-2 md:px-0 md:pr-3">
                  <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#826A73] sm:tracking-[0.2em]">
                    Height
                  </dt>
                  <dd className="mt-0.5 whitespace-nowrap font-serif text-[1.12rem] font-normal text-[#1F171A] min-[390px]:text-[1.3rem] sm:text-2xl">
                    {PROFILE.stats.height}
                  </dd>
                </div>
                <div className="border-l border-[rgba(31,23,26,0.12)] px-2 md:px-4">
                  <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#826A73] sm:tracking-[0.2em]">
                    Weight
                  </dt>
                  <dd className="mt-0.5 whitespace-nowrap font-serif text-[1.12rem] font-normal text-[#1F171A] min-[390px]:text-[1.3rem] sm:text-2xl">
                    {PROFILE.stats.weight}
                  </dd>
                </div>
                <div className="border-l border-[rgba(31,23,26,0.12)] px-2 md:px-0 md:pl-4">
                  <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#826A73] sm:tracking-[0.2em]">
                    Brands
                  </dt>
                  <dd className="mt-0.5 whitespace-nowrap font-serif text-[1.12rem] font-normal text-[#8F455C] min-[390px]:text-[1.3rem] sm:text-2xl">
                    {PROFILE.stats.brandsCount}
                  </dd>
                </div>
              </motion.dl>
            </div>
          </div>

          {/* Right Uncropped Dual-Plate Photography — Clean Without Competing Florals */}
          <div className="relative lg:col-span-7">
            <div className="mx-auto flex max-w-[440px] items-end justify-center gap-3 sm:max-w-none sm:gap-5 lg:justify-end">
              {/* Primary 9:16 Monochrome Portrait (Full Subject Uncropped) */}
              <motion.div
                initial={
                  prefersReduced ? false : { opacity: 0, scale: 1.02 }
                }
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="w-[54%] sm:w-[250px] lg:w-[275px] xl:w-[290px]"
              >
                <div className="aspect-[9/16] w-full overflow-hidden bg-[#EDE3E6]">
                  <img
                    src={PROFILE.heroPrimaryImage}
                    alt="Jessica Naurellia monochrome portrait"
                    fetchPriority="high"
                    className="h-full w-full object-contain"
                  />
                </div>
              </motion.div>

              {/* Secondary 3:4 Outdoor Soft-Pink Portrait (Full Umbrella & Skirt Uncropped) */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-[42%] pb-3 sm:w-[225px] sm:pb-5 lg:w-[245px] xl:w-[260px]"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#F6E9ED]">
                  <img
                    src={PROFILE.heroSecondaryImage}
                    alt="Jessica Naurellia soft pink editorial portrait"
                    className="h-full w-full object-contain"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
