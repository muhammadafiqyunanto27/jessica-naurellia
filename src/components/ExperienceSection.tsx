import { motion, useReducedMotion } from "framer-motion";
import { EXPERIENCES } from "../data/portfolio";
import { EditorialRule } from "./EditorialRule";
import { BotanicalStem } from "./floral/BotanicalStem";
import { WildflowerSprig } from "./floral/WildflowerSprig";

export function ExperienceSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative scroll-mt-20 overflow-hidden bg-[#FFFFFF] py-14 sm:py-16 lg:py-20"
    >
      {/* Multi-Species Botanical Accents at Section Transitions */}
      <WildflowerSprig
        variant="blush"
        size={138}
        swayDuration={9.2}
        swayDelay={2.0}
        className="pointer-events-none absolute right-3 top-6 z-0 hidden opacity-78 xl:block"
      />
      <BotanicalStem
        flip
        className="pointer-events-none absolute bottom-4 left-2 z-0 hidden h-60 w-44 opacity-80 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <EditorialRule title="Experience" subtle />

        <h2 className="mt-7 font-serif text-4xl font-light leading-[1.06] text-[#1F171A] sm:text-5xl">
          Experience
        </h2>

        <div className="mt-7 divide-y divide-[rgba(31,23,26,0.11)] border-y border-[rgba(31,23,26,0.11)]">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                duration: 0.35,
                delay: Math.min(idx * 0.025, 0.1),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group grid gap-3.5 py-4.5 transition-colors duration-300 hover:bg-[#FBF2F5]/70 sm:px-3 lg:grid-cols-12 lg:items-baseline lg:gap-8 lg:py-5"
            >
              <div className="lg:col-span-3">
                <p className="text-xs font-medium tracking-[0.12em] text-[#826A73]">
                  {exp.period}
                </p>
              </div>

              <div className="lg:col-span-4">
                <h3 className="font-serif text-2xl font-normal text-[#1F171A] transition-colors group-hover:text-[#8F455C]">
                  {exp.role}
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-[#826A73]">
                  {exp.organization} · {exp.type}
                </p>
              </div>

              <ul className="space-y-1.5 lg:col-span-5">
                {exp.highlights.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#5B4950]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-px w-3 shrink-0 bg-[#B86B82]"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
