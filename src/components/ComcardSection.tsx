import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownToLine } from "lucide-react";
import { COMCARD_IMAGES, PROFILE, type ComcardItem } from "../data/portfolio";
import { EditorialRule } from "./EditorialRule";
import { BloomingFlower } from "./floral/BloomingFlower";
import { BotanicalStem } from "./floral/BotanicalStem";
import { WildflowerSprig } from "./floral/WildflowerSprig";

interface ComcardSectionProps {
  onSelectComcard: (items: ComcardItem[], index: number) => void;
}

export function ComcardSection({ onSelectComcard }: ComcardSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="comcard"
      className="relative scroll-mt-20 overflow-hidden bg-[#F6E9ED] py-12 sm:py-16 lg:py-20"
    >
      <BotanicalStem className="pointer-events-none absolute -right-4 top-10 z-0 hidden h-56 w-44 opacity-65 2xl:block" />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <EditorialRule title="Composite Card" subtle />

        <div className="mt-7 grid items-start gap-8 sm:mt-8 md:grid-cols-12 md:gap-8 lg:mt-10 lg:gap-12">
          {/* Left Agency Measurements Table & Twin Multi-Species Composition */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="md:col-span-5 lg:col-span-4"
          >
            <h2 className="font-serif text-3xl font-light leading-[1.06] text-[#1F171A] sm:text-4xl lg:text-5xl">
              Model <span className="italic text-[#8F455C]">Comcard</span>
            </h2>

            <dl className="mt-5 divide-y divide-[rgba(31,23,26,0.12)] border-y border-[rgba(31,23,26,0.12)] sm:mt-6">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="shrink-0 text-[10px] font-medium uppercase tracking-[0.2em] text-[#826A73]">
                  Height
                </dt>
                <dd className="text-right font-serif text-xl text-[#1F171A] sm:text-2xl">
                  {PROFILE.stats.height}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="shrink-0 text-[10px] font-medium uppercase tracking-[0.2em] text-[#826A73]">
                  Weight
                </dt>
                <dd className="text-right font-serif text-xl text-[#1F171A] sm:text-2xl">
                  {PROFILE.stats.weight}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="shrink-0 text-[10px] font-medium uppercase tracking-[0.2em] text-[#826A73]">
                  Date of Birth
                </dt>
                <dd className="text-right text-sm font-medium text-[#1F171A]">
                  {PROFILE.birthDate}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="shrink-0 text-[10px] font-medium uppercase tracking-[0.2em] text-[#826A73]">
                  Base Area
                </dt>
                <dd className="text-right text-sm font-medium text-[#1F171A]">
                  {PROFILE.location}
                </dd>
              </div>
              <div className="py-3">
                <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#826A73]">
                  Disciplines
                </dt>
                <dd className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[#8F455C]">
                  Commercial · Catalog · Beauty · Muse · UGC
                </dd>
              </div>
            </dl>

            <div className="mt-4 sm:mt-5">
              <a
                href={PROFILE.pdfUrl}
                download={PROFILE.pdfFilename}
                className="editorial-link inline-flex touch-manipulation items-center gap-2 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#1F171A] hover:text-[#8F455C] sm:tracking-[0.2em]"
              >
                <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Full Comcard &amp; CV PDF</span>
              </a>
            </div>

            <div
              aria-hidden="true"
              className="mt-7 hidden items-end lg:flex"
            >
              <BloomingFlower
                variant="rose"
                size={188}
                swayDuration={8.1}
                swayDelay={2.0}
                className="opacity-85"
              />
              <WildflowerSprig
                variant="ivory"
                size={144}
                flip
                swayDuration={9.8}
                swayDelay={2.8}
                className="-ml-10 opacity-82"
              />
            </div>
          </motion.div>

          {/* Right Proportioned 2-Photo Comcard Study (Uncropped Full Silhouette) */}
          <div className="grid grid-cols-12 items-start gap-3.5 sm:flex sm:flex-row sm:justify-center sm:gap-6 md:col-span-7 md:gap-5 lg:col-span-8 lg:justify-end lg:gap-10">
            {COMCARD_IMAGES.map((item, idx) => {
              const isSilhouette = item.aspect === "silhouette";
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectComcard(COMCARD_IMAGES, idx)}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className={`group block w-full touch-manipulation text-left ${
                    isSilhouette
                      ? "col-span-5 pt-4 sm:max-w-[230px] sm:pt-8 lg:max-w-[245px]"
                      : "col-span-7 sm:max-w-[280px] lg:max-w-[300px]"
                  }`}
                >
                  <div
                    className={`w-full overflow-hidden bg-[#ECDDE2] ${
                      isSilhouette ? "aspect-[9/19.5]" : "aspect-[9/16]"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-2.5 border-t border-[rgba(31,23,26,0.12)] pt-2 sm:mt-3 sm:pt-2.5">
                    <p className="font-serif text-base font-normal text-[#1F171A] transition-colors group-hover:text-[#8F455C] sm:text-xl">
                      {item.title}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
