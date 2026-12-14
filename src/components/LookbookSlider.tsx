import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { LOOKBOOK_SLIDES, type LookbookSlide } from "../data/portfolio";
import { BotanicalStem } from "./floral/BotanicalStem";
import { WildflowerSprig } from "./floral/WildflowerSprig";

interface LookbookSliderProps {
  onOpenLightbox: (slides: LookbookSlide[], index: number) => void;
}

export function LookbookSlider({ onOpenLightbox }: LookbookSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const total = LOOKBOOK_SLIDES.length;
  const current = LOOKBOOK_SLIDES[activeIndex];

  useEffect(() => {
    const nextIdx = (activeIndex + 1) % total;
    const prevIdx = (activeIndex - 1 + total) % total;
    [LOOKBOOK_SLIDES[nextIdx].image, LOOKBOOK_SLIDES[prevIdx].image].forEach(
      (src) => {
        const img = new Image();
        img.src = src;
      }
    );
  }, [activeIndex, total]);

  const goToPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goToNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <div
      aria-label="Featured lookbook slider"
      className="relative overflow-x-clip border-b border-[rgba(31,23,26,0.12)] pb-10 sm:pb-12"
    >
      {/* Subtle Multi-Species Botanical Accent in Lower-Right Open Space */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-4 -right-2 z-0 hidden items-end opacity-65 xl:flex"
      >
        <WildflowerSprig
          variant="ivory"
          size={128}
          swayDuration={9.6}
          swayDelay={2.5}
          className="-mr-6 opacity-75"
        />
        <BotanicalStem className="h-40 w-32 opacity-65" />
      </div>

      {/* Header & Controls */}
      <div className="relative z-10 mb-5 flex items-center justify-between gap-3 sm:mb-6">
        <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8F455C]">
          Lookbook
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Previous slide"
            className="flex h-11 w-11 touch-manipulation items-center justify-center border border-[rgba(31,23,26,0.18)] bg-[#FFFFFF] text-[#1F171A] transition-colors hover:border-[#8F455C] hover:text-[#8F455C] active:bg-[#F4ECEE] md:h-10 md:w-10"
          >
            <ChevronLeft
              className="h-[18px] w-[18px] md:h-4 md:w-4"
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            onClick={goToNext}
            aria-label="Next slide"
            className="flex h-11 w-11 touch-manipulation items-center justify-center border border-[rgba(31,23,26,0.18)] bg-[#FFFFFF] text-[#1F171A] transition-colors hover:border-[#8F455C] hover:text-[#8F455C] active:bg-[#F4ECEE] md:h-10 md:w-10"
          >
            <ChevronRight
              className="h-[18px] w-[18px] md:h-4 md:w-4"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Balanced Editorial Stage — Single Column on Mobile, Two Columns on Tablet & Desktop */}
      <div className="relative z-10 grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-12 md:items-stretch md:gap-8 lg:gap-12">
        {/* Stable Fixed-Size Main Photograph Frame */}
        <div className="min-w-0 md:col-span-6">
          <button
            type="button"
            onClick={() => onOpenLightbox(LOOKBOOK_SLIDES, activeIndex)}
            aria-label={`Inspect ${current.title} in full view`}
            className="group relative block w-full touch-manipulation overflow-hidden border border-[rgba(31,23,26,0.07)] bg-[#F4ECEE] text-left"
          >
            <div className="relative flex h-[360px] w-full items-center justify-center overflow-hidden p-3 sm:h-[420px] sm:p-4 md:h-[440px] md:p-5 lg:h-[500px] lg:p-6">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={
                    prefersReduced
                      ? false
                      : { opacity: 0, y: 6, scale: 0.992 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full w-full items-center justify-center"
                >
                  <img
                    src={current.image}
                    alt={`${current.title} — ${current.brand}`}
                    style={{
                      objectPosition: current.objectPosition ?? "center center",
                    }}
                    className="max-h-full max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                  />
                </motion.div>
              </AnimatePresence>

              <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center bg-[#FAF6F4]/90 text-[#1F171A] opacity-85 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </button>
        </div>

        {/* Minimalist Editorial Copy, Active Project Metadata & Compact Thumbnails */}
        <div className="flex min-w-0 flex-col justify-between gap-6 md:col-span-6 md:min-h-[440px] md:py-0.5 lg:min-h-[500px] lg:gap-7 lg:py-1">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#8F455C]">
              LOOKBOOK · SELECTED WORK
            </p>
            <h3 className="mt-2.5 break-words font-serif text-[1.65rem] font-light leading-[1.18] tracking-[-0.01em] text-[#1F171A] sm:text-[1.85rem] md:text-[1.75rem] lg:text-[1.95rem]">
              A Collection of Visual Stories.
            </h3>
            <p className="mt-2.5 max-w-md text-[13.5px] leading-relaxed text-[#5B4950] sm:mt-3 sm:text-sm">
              A curated selection of fashion, beauty, and lifestyle projects,
              showcasing different concepts, styling, and visual directions.
            </p>
          </div>

          <div className="flex flex-col gap-5 border-t border-[rgba(31,23,26,0.1)] pt-4 sm:gap-6 sm:pt-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
                transition={{ duration: 0.26 }}
              >
                <p className="font-serif text-sm italic tracking-[0.06em] text-[#826A73]">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </p>
                <h4 className="mt-1.5 break-words font-serif text-[1.45rem] font-light leading-snug text-[#1F171A] sm:text-[1.6rem] lg:text-[1.75rem]">
                  {current.title}
                </h4>
                <p className="mt-1.5 break-words text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#8F455C] sm:mt-2 sm:text-[11px] sm:tracking-[0.2em]">
                  {current.brand} · {current.platform}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="grid w-full max-w-[430px] grid-cols-6 gap-1.5 sm:gap-2.5 md:max-w-none lg:max-w-[430px]">
              {LOOKBOOK_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                const thumbFit =
                  slide.aspect === "landscape"
                    ? "object-contain p-0.5"
                    : "object-cover";

                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View slide ${idx + 1}: ${slide.title}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`group touch-manipulation py-1 text-left transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-55 hover:opacity-100"
                    }`}
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden bg-[#F3ECEE]">
                      <img
                        src={slide.image}
                        alt={slide.title}
                        style={{
                          objectPosition: slide.objectPosition ?? "center top",
                        }}
                        className={`h-full w-full ${thumbFit} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                      />
                    </div>
                    <span
                      aria-hidden="true"
                      className={`mt-1.5 block h-[1.5px] w-full transition-colors duration-300 ${
                        isActive
                          ? "bg-[#8F455C]"
                          : "bg-transparent group-hover:bg-[rgba(31,23,26,0.2)]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
