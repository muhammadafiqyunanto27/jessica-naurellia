import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { PROFILE } from "../data/portfolio";
import { EditorialRule } from "./EditorialRule";
import { BloomingFlower } from "./floral/BloomingFlower";
import { FloatingPetals } from "./floral/FloatingPetals";
import { WildflowerSprig } from "./floral/WildflowerSprig";

export function ContactSection() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard unavailable in restricted browser context
    }
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden pb-32 pt-12 sm:pb-36 sm:pt-16 lg:py-20"
      style={{
        background: "linear-gradient(180deg, #FAF6F4 0%, #F5E6EB 100%)",
      }}
    >
      <FloatingPetals count={8} className="z-0" />

      {/* Mobile & Tablet Twin-Species Bottom-Right Composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-2 z-0 flex items-end sm:right-4 lg:hidden"
      >
        <WildflowerSprig
          variant="ivory"
          size={86}
          swayDuration={10.2}
          swayDelay={2.7}
          className="-mr-5 opacity-82"
        />
        <BloomingFlower
          variant="rose"
          size={112}
          flip
          swayDuration={8.0}
          swayDelay={2.0}
          className="opacity-85"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <EditorialRule
          title="Booking & Inquiries"
          label={PROFILE.location}
          subtle
        />

        <div className="mt-7 grid items-start gap-8 sm:mt-8 md:grid-cols-12 md:gap-8 lg:mt-10 lg:gap-12">
          {/* Left Editorial Statement & 3-Stem Multi-Species Composition */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="min-w-0 md:col-span-5 lg:col-span-6"
          >
            <h2 className="font-serif text-[2.45rem] font-light leading-[1.04] text-[#1F171A] sm:text-5xl lg:text-[4.15rem] lg:leading-[1.02]">
              Let&apos;s Work
              <span className="block italic text-[#8F455C]">Together</span>
            </h2>

            <p className="mt-3.5 text-[14.5px] leading-[1.7] text-[#5B4950] sm:mt-4 sm:text-[15px]">
              {PROFILE.location} · Available for bookings &amp; remote
              collaborations.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3.5 sm:mt-7 sm:gap-6">
              <a
                href={PROFILE.contacts.whatsappBooking.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] touch-manipulation items-center gap-3 bg-[#1F171A] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF6F4] transition-colors duration-300 hover:bg-[#8F455C] sm:px-7"
              >
                <span>WhatsApp Booking</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.pdfUrl}
                download={PROFILE.pdfFilename}
                className="editorial-link inline-flex touch-manipulation items-center gap-2 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#1F171A] hover:text-[#8F455C]"
              >
                <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Combined PDF</span>
              </a>
            </div>

            {/* Flagship 3-Stem Botanical Composition Seated Cleanly Below CTAs */}
            <div
              aria-hidden="true"
              className="-mb-20 mt-6 hidden items-end pl-14 lg:flex"
            >
              <BloomingFlower
                variant="rose"
                size={200}
                swayDuration={8.2}
                swayDelay={1.9}
                className="opacity-88"
              />
              <WildflowerSprig
                variant="blush"
                size={165}
                flip
                swayDuration={9.8}
                swayDelay={2.6}
                className="-ml-11 opacity-85"
              />
              <BloomingFlower
                variant="ivory"
                size={118}
                swayDuration={11.2}
                swayDelay={3.3}
                className="-ml-9 opacity-80"
              />
            </div>
          </motion.div>

          {/* Right Contact Directory */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="min-w-0 md:col-span-7 lg:col-span-6"
          >
            <dl className="divide-y divide-[rgba(31,23,26,0.14)] border-y border-[rgba(31,23,26,0.14)]">
              <div className="flex items-center justify-between gap-3 py-3.5 sm:py-4">
                <div className="min-w-0">
                  <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#826A73]">
                    {PROFILE.contacts.whatsappBooking.label}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={PROFILE.contacts.whatsappBooking.href}
                      target="_blank"
                      rel="noreferrer"
                      className="break-all font-serif text-[1.2rem] font-normal text-[#1F171A] transition-colors hover:text-[#8F455C] min-[390px]:text-[1.35rem] sm:break-normal sm:text-2xl"
                    >
                      {PROFILE.contacts.whatsappBooking.display}
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy("booking", PROFILE.contacts.whatsappBooking.display)
                  }
                  className="-mr-2.5 inline-flex min-h-[40px] shrink-0 touch-manipulation items-center px-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8F455C] hover:text-[#1F171A]"
                >
                  {copiedKey === "booking" ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 py-3.5 sm:py-4">
                <div className="min-w-0">
                  <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#826A73]">
                    {PROFILE.contacts.whatsappDirect.label}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={PROFILE.contacts.whatsappDirect.href}
                      target="_blank"
                      rel="noreferrer"
                      className="break-all font-serif text-[1.2rem] font-normal text-[#1F171A] transition-colors hover:text-[#8F455C] min-[390px]:text-[1.35rem] sm:break-normal sm:text-2xl"
                    >
                      {PROFILE.contacts.whatsappDirect.display}
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy("direct", PROFILE.contacts.whatsappDirect.display)
                  }
                  className="-mr-2.5 inline-flex min-h-[40px] shrink-0 touch-manipulation items-center px-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8F455C] hover:text-[#1F171A]"
                >
                  {copiedKey === "direct" ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 py-3.5 sm:py-4">
                <div className="min-w-0">
                  <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#826A73]">
                    Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={PROFILE.contacts.email.href}
                      className="break-all font-serif text-[1.2rem] font-normal text-[#1F171A] transition-colors hover:text-[#8F455C] min-[390px]:text-[1.35rem] sm:break-normal sm:text-2xl"
                    >
                      {PROFILE.contacts.email.display}
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy("email", PROFILE.contacts.email.display)
                  }
                  className="-mr-2.5 inline-flex min-h-[40px] shrink-0 touch-manipulation items-center px-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8F455C] hover:text-[#1F171A]"
                >
                  {copiedKey === "email" ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 py-3.5 sm:py-4">
                <div className="min-w-0">
                  <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#826A73]">
                    Instagram
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={PROFILE.contacts.instagram.href}
                      target="_blank"
                      rel="noreferrer"
                      className="break-all font-serif text-[1.2rem] font-normal text-[#1F171A] transition-colors hover:text-[#8F455C] min-[390px]:text-[1.35rem] sm:break-normal sm:text-2xl"
                    >
                      {PROFILE.contacts.instagram.handle}
                    </a>
                  </dd>
                </div>
                <a
                  href={PROFILE.contacts.instagram.href}
                  target="_blank"
                  rel="noreferrer"
                  className="-mr-2.5 inline-flex min-h-[40px] shrink-0 touch-manipulation items-center gap-1 px-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8F455C] hover:text-[#1F171A]"
                >
                  <span>Visit</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>

              <div className="flex items-center justify-between gap-3 py-3.5 sm:py-4">
                <div className="min-w-0">
                  <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#826A73]">
                    TikTok
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={PROFILE.contacts.tiktok.href}
                      target="_blank"
                      rel="noreferrer"
                      className="break-all font-serif text-[1.2rem] font-normal text-[#1F171A] transition-colors hover:text-[#8F455C] min-[390px]:text-[1.35rem] sm:break-normal sm:text-2xl"
                    >
                      {PROFILE.contacts.tiktok.handle}
                    </a>
                  </dd>
                </div>
                <a
                  href={PROFILE.contacts.tiktok.href}
                  target="_blank"
                  rel="noreferrer"
                  className="-mr-2.5 inline-flex min-h-[40px] shrink-0 touch-manipulation items-center gap-1 px-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8F455C] hover:text-[#1F171A]"
                >
                  <span>Visit</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>

              <div className="flex items-center justify-between gap-3 py-3.5 sm:py-4">
                <div className="min-w-0">
                  <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#826A73]">
                    LinkedIn
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={PROFILE.contacts.linkedin.href}
                      target="_blank"
                      rel="noreferrer"
                      className="break-all font-serif text-[1.2rem] font-normal text-[#1F171A] transition-colors hover:text-[#8F455C] min-[390px]:text-[1.35rem] sm:break-normal sm:text-2xl"
                    >
                      {PROFILE.contacts.linkedin.handle}
                    </a>
                  </dd>
                </div>
                <a
                  href={PROFILE.contacts.linkedin.href}
                  target="_blank"
                  rel="noreferrer"
                  className="-mr-2.5 inline-flex min-h-[40px] shrink-0 touch-manipulation items-center gap-1 px-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8F455C] hover:text-[#1F171A]"
                >
                  <span>Visit</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
