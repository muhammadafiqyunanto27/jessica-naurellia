import { motion, useReducedMotion } from "framer-motion";
import { EDUCATION, PROFILE } from "../data/portfolio";
import { EditorialRule } from "./EditorialRule";
import { BloomingFlower } from "./floral/BloomingFlower";
import { BotanicalStem } from "./floral/BotanicalStem";
import { WildflowerSprig } from "./floral/WildflowerSprig";

export function AboutEducation() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      className="relative scroll-mt-20 overflow-hidden bg-[#FAF6F4] py-14 sm:py-16 lg:py-20"
    >
      {/* Subtle Outer-Left Ivory Blossom */}
      <BloomingFlower
        variant="ivory"
        size={108}
        swayDuration={10.2}
        swayDelay={2.6}
        className="pointer-events-none absolute -left-3 bottom-4 z-0 hidden opacity-75 2xl:block"
      />

      {/* Multi-Species Botanical Composition Seated in Bottom-Right Open Margin */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 right-4 z-0 hidden items-end lg:flex"
      >
        <WildflowerSprig
          variant="rose"
          size={128}
          swayDuration={9.4}
          swayDelay={2.2}
          className="-mr-8 hidden opacity-82 xl:block"
        />
        <BotanicalStem className="h-60 w-44 opacity-85" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <EditorialRule title="Profile & Education" subtle />

        <div className="mt-8 grid items-start gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Diptych (Natural Aspect Ratios) & Personal Ledger */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="grid max-w-[460px] grid-cols-12 items-start gap-4">
              <div className="col-span-7">
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#EFE6E9]">
                  <img
                    src={PROFILE.aboutImages.primary}
                    alt="Jessica Naurellia full-length portrait"
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-500 ease-out hover:scale-[1.02]"
                  />
                </div>
              </div>

              <div className="col-span-5 pt-6 sm:pt-8">
                <div className="aspect-[9/16] w-full overflow-hidden bg-[#F6E9ED]">
                  <img
                    src={PROFILE.aboutImages.secondary}
                    alt="Jessica Naurellia close-up portrait"
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-500 ease-out hover:scale-[1.02]"
                  />
                </div>
              </div>
            </div>

            <dl className="mt-6 max-w-[460px] divide-y divide-[rgba(31,23,26,0.1)] border-y border-[rgba(31,23,26,0.1)]">
              <div className="flex items-baseline justify-between py-3 text-sm">
                <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#826A73]">
                  Date of Birth
                </dt>
                <dd className="font-medium text-[#1F171A]">{PROFILE.birthDate}</dd>
              </div>
              <div className="flex items-baseline justify-between py-3 text-sm">
                <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#826A73]">
                  Base Area
                </dt>
                <dd className="font-medium text-[#1F171A]">{PROFILE.location}</dd>
              </div>
              <div className="flex items-baseline justify-between py-3 text-sm">
                <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#826A73]">
                  Campus Role
                </dt>
                <dd className="font-medium text-[#1F171A]">
                  MC &amp; Organisasi Kampus
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Right Narrative & Education Ledger */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="font-serif text-4xl font-light leading-[1.06] text-[#1F171A] sm:text-5xl">
              Profile
            </h2>

            <p className="mt-4 max-w-2xl text-[15px] leading-[1.78] text-[#5B4950] sm:text-base">
              {PROFILE.bio}
            </p>

            <div className="mt-8">
              <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8F455C]">
                Education
              </h3>

              <div className="mt-3 divide-y divide-[rgba(31,23,26,0.11)] border-t border-[rgba(31,23,26,0.11)]">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.id}
                    className="grid gap-2 py-3.5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  >
                    <span className="text-xs font-medium tracking-[0.12em] text-[#826A73] sm:col-span-3">
                      {edu.period}
                    </span>
                    <div className="sm:col-span-9">
                      <h4 className="font-serif text-2xl font-normal text-[#1F171A]">
                        {edu.institution}
                      </h4>
                      <p className="mt-0.5 text-xs uppercase tracking-[0.16em] text-[#826A73]">
                        {edu.level}
                      </p>
                      {edu.notes && (
                        <p className="mt-1.5 text-sm leading-relaxed text-[#5B4950]">
                          {edu.notes}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
