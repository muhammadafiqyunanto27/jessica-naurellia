import { motion, useReducedMotion } from "framer-motion";

interface EditorialRuleProps {
  title: string;
  label?: string;
  subtle?: boolean;
}

/**
 * Animated 1px editorial chapter divider with a restrained rose diamond accent.
 */
export function EditorialRule({
  title,
  label,
  subtle = false,
}: EditorialRuleProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative">
      <div className="flex flex-wrap items-baseline justify-between gap-4 pb-3.5">
        <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8F455C]">
          {title}
        </span>
        {label && (
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#826A73]">
            {label}
          </span>
        )}
      </div>

      <div className="relative h-px w-full overflow-visible bg-[rgba(31,23,26,0.08)]">
        <motion.div
          initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "left center" }}
          className={`h-full w-full ${
            subtle ? "bg-[rgba(31,23,26,0.14)]" : "bg-[rgba(184,107,130,0.34)]"
          }`}
        />
        <span
          aria-hidden="true"
          className="absolute right-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rotate-45 bg-[#B86B82]/55"
        />
      </div>
    </div>
  );
}
