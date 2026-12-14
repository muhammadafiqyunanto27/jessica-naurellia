import { motion, useReducedMotion } from "framer-motion";
import { SKILLS } from "../data/portfolio";
import { EditorialRule } from "./EditorialRule";

export function SkillsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="skills"
      className="scroll-mt-20 bg-[#FFFFFF] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <EditorialRule title="Capabilities" subtle />

        <div className="mt-7 grid gap-8 sm:mt-8 md:grid-cols-12 md:gap-8 lg:mt-10 lg:gap-12">
          <div className="md:col-span-3 lg:col-span-4">
            <h2 className="font-serif text-3xl font-light leading-[1.08] text-[#1F171A] sm:text-4xl lg:text-5xl">
              Skills
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 sm:gap-10 md:col-span-9 lg:col-span-8 lg:gap-14">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
            >
              <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8F455C]">
                Hard Skills
              </h3>
              <ul className="mt-4 divide-y divide-[rgba(31,23,26,0.1)] border-y border-[rgba(31,23,26,0.1)]">
                {SKILLS.hard.map((skill) => (
                  <li key={skill} className="py-2.5 text-sm text-[#1F171A]">
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.06 }}
            >
              <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8F455C]">
                Soft Skills
              </h3>
              <ul className="mt-4 divide-y divide-[rgba(31,23,26,0.1)] border-y border-[rgba(31,23,26,0.1)]">
                {SKILLS.soft.map((skill) => (
                  <li key={skill} className="py-2.5 text-sm text-[#1F171A]">
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
