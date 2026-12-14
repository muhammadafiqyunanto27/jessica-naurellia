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
      className="relative scroll-mt-20 overflow-hidden pb-44 pt-14 sm:pb-48 sm:pt-16 lg:py-20"
      style={{
        background: "linear-gradient(180deg, #FAF6F4 0%, #F5E6EB 100%)",
      }}
    >
      <FloatingPetals count={8} className="z-0" />

      {/* Mobile & Tablet Twin-Species Bottom-Right Composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-4 z-0 flex items-end lg:hidden"
      >
        <WildflowerSprig
          variant="ivory"
          size={105}
          swayDuration={10.2}
          swayDelay={2.7}
          className="-mr-6 opacity-82"
        />
        <BloomingFlower
          variant="rose"
          size={134}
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

        <div className="mt-8 grid items-start gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Statement & 3-Stem Multi-Species Composition */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <h2 className="font-serif text-5xl font-light leading-[1.02] text-[#1F171A] sm:text-6xl lg:text-[4.15rem]">
              Let&apos;s Work
              <span className="block italic text-[#8F455C]">Together</span>
            </h2>

            <p className="mt-4 text-[15px] leading-[1.7] text-[#5B4950]">
              {PROFILE.location} · Available for bookings &amp; remote
              collaborations.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-6">
              <a
                href={PROFILE.contacts.whatsappBooking.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 bg-[#1F171A] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF6F4] transition-colors duration-300 hover:bg-[#8F455C]"
              >
                <span>WhatsApp Booking</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.pdfUrl}
                download={PROFILE.pdfFilename}
                className="editorial-link inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#1F171A] hover:text-[#8F455C]"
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
            className="lg:col-span-6"
          >
            <dl className="divide-y divide-[rgba(31,23,26,0.14)] border-y border-[rgba(31,23,26,0.14)]">
              <div className="flex flex-wrap items-baseline justify-between gap-3 py-4">
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#826A73]">
                    {PROFILE.contacts.whatsappBooking.label}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={PROFILE.contacts.whatsappBooking.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-serif text-2xl font-normal text-[#1F171A] transition-colors hover:text-[#8F455C]"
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
                  className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8F455C] hover:text-[#1F171A]"
                >
                  {copiedKey === "booking" ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-3 py-4">
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#826A73]">
                    {PROFILE.contacts.whatsappDirect.label}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={PROFILE.contacts.whatsappDirect.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-serif text-2xl font-normal text-[#1F171A] transition-colors hover:text-[#8F455C]"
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
                  className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8F455C] hover:text-[#1F171A]"
                >
                  {copiedKey === "direct" ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-3 py-4">
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#826A73]">
                    Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={PROFILE.contacts.email.href}
                      className="font-serif text-2xl font-normal text-[#1F171A] transition-colors hover:text-[#8F455C]"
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
                  className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8F455C] hover:text-[#1F171A]"
                >
                  {copiedKey === "email" ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-3 py-4">
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#826A73]">
                    Instagram
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={PROFILE.contacts.instagram.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-serif text-2xl font-normal text-[#1F171A] transition-colors hover:text-[#8F455C]"
                    >
                      {PROFILE.contacts.instagram.handle}
                    </a>
                  </dd>
                </div>
                <a
                  href={PROFILE.contacts.instagram.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8F455C] hover:text-[#1F171A]"
                >
                  <span>Visit</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-3 py-4">
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#826A73]">
                    TikTok
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={PROFILE.contacts.tiktok.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-serif text-2xl font-normal text-[#1F171A] transition-colors hover:text-[#8F455C]"
                    >
                      {PROFILE.contacts.tiktok.handle}
                    </a>
                  </dd>
                </div>
                <a
                  href={PROFILE.contacts.tiktok.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8F455C] hover:text-[#1F171A]"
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
