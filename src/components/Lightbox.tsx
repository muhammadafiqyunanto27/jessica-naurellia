import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxSlide {
  image: string;
  title: string;
  subtitle?: string;
  description?: string;
}

interface LightboxProps {
  slides: LightboxSlide[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function Lightbox({
  slides,
  currentIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const prefersReduced = useReducedMotion();
  const isOpen = currentIndex !== null && slides[currentIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        onChangeIndex((currentIndex + 1) % slides.length);
      }
      if (e.key === "ArrowLeft") {
        onChangeIndex((currentIndex - 1 + slides.length) % slides.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentIndex, slides.length, onClose, onChangeIndex]);

  const currentSlide = currentIndex !== null ? slides[currentIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && currentSlide && currentIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={currentSlide.title}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1316]/94 p-3 sm:p-8"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col bg-[#FAF6F4]"
          >
            {/* Top Toolbar */}
            <div className="flex items-center justify-between border-b border-[rgba(31,23,26,0.12)] px-4 py-3 sm:px-7 sm:py-3.5">
              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#8F455C]">
                Plate {String(currentIndex + 1).padStart(2, "0")} /{" "}
                {String(slides.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="-mr-2 inline-flex min-h-[40px] touch-manipulation items-center gap-1.5 px-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#1F171A] hover:text-[#8F455C]"
              >
                <span>Close</span>
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative flex h-[48dvh] min-h-[240px] w-full items-center justify-center bg-[#F3ECEE] p-3 sm:h-[62vh] sm:p-8">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={currentSlide.image}
                  src={currentSlide.image}
                  alt={currentSlide.title}
                  initial={prefersReduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="max-h-full max-w-full object-contain"
                />
              </AnimatePresence>

              {slides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex(
                        (currentIndex - 1 + slides.length) % slides.length
                      )
                    }
                    aria-label="Previous plate"
                    className="absolute left-2.5 top-1/2 flex h-11 w-11 -translate-y-1/2 touch-manipulation items-center justify-center border border-[rgba(31,23,26,0.15)] bg-[#FAF6F4]/95 text-[#1F171A] transition-colors hover:border-[#8F455C] hover:text-[#8F455C] sm:left-5 sm:h-10 sm:w-10"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex((currentIndex + 1) % slides.length)
                    }
                    aria-label="Next plate"
                    className="absolute right-2.5 top-1/2 flex h-11 w-11 -translate-y-1/2 touch-manipulation items-center justify-center border border-[rgba(31,23,26,0.15)] bg-[#FAF6F4]/95 text-[#1F171A] transition-colors hover:border-[#8F455C] hover:text-[#8F455C] sm:right-5 sm:h-10 sm:w-10"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>

            {/* Plate Metadata */}
            <div className="overflow-y-auto border-t border-[rgba(31,23,26,0.12)] bg-[#FAF6F4] px-4 py-3.5 sm:px-7 sm:py-4">
              {currentSlide.subtitle && (
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8F455C]">
                  {currentSlide.subtitle}
                </p>
              )}
              <h3 className="mt-1 font-serif text-xl font-normal text-[#1F171A] sm:text-2xl">
                {currentSlide.title}
              </h3>
              {currentSlide.description && (
                <p className="mt-1 text-sm text-[#5B4950]">
                  {currentSlide.description}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
