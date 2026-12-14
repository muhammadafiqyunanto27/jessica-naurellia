import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BloomingFlower } from "./floral/BloomingFlower";

interface PreloaderProps {
  assets: string[];
  onDone: () => void;
}

const MIN_DURATION_MS = 1500;
const MAX_DURATION_MS = 4000;

/**
 * Editorial loading screen: blooming botanical, name reveal and a hairline progress rule.
 * Waits for web fonts and key photographs, then lifts like a curtain.
 */
export function Preloader({ assets, onDone }: PreloaderProps) {
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [assetsReady, setAssetsReady] = useState(false);
  const [minElapsed, setMinElapsed] = useState(false);

  // Load fonts + key images
  useEffect(() => {
    let cancelled = false;

    const imagePromises = assets.map(
      (src) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.onload = () => resolve();
          img.onerror = () => resolve();
          img.src = src;
        })
    );
    const fontPromise =
      "fonts" in document ? document.fonts.ready.then(() => undefined) : Promise.resolve();

    Promise.all([fontPromise, ...imagePromises]).then(() => {
      if (!cancelled) setAssetsReady(true);
    });

    const minTimer = window.setTimeout(
      () => setMinElapsed(true),
      prefersReduced ? 500 : MIN_DURATION_MS
    );
    const maxTimer = window.setTimeout(() => {
      setAssetsReady(true);
      setMinElapsed(true);
    }, MAX_DURATION_MS);

    return () => {
      cancelled = true;
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
    };
  }, [assets, prefersReduced]);

  const canFinish = assetsReady && minElapsed;

  // Smoothly ease the displayed progress toward its target
  useEffect(() => {
    const id = window.setInterval(() => {
      setProgress((prev) => {
        const target = canFinish ? 100 : 90;
        const next = prev + (target - prev) * 0.15;
        return target - next < 0.4 ? target : next;
      });
    }, 40);
    return () => window.clearInterval(id);
  }, [canFinish]);

  useEffect(() => {
    if (canFinish && progress >= 100) {
      const t = window.setTimeout(onDone, 150);
      return () => window.clearTimeout(t);
    }
  }, [canFinish, progress, onDone]);

  const firstLetters = "Jessica".split("");
  const lastLetters = "Naurellia".split("");

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      initial={{ y: 0 }}
      exit={
        prefersReduced
          ? { opacity: 0, transition: { duration: 0.3 } }
          : { y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }
      }
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-5 sm:px-6"
      style={{
        background:
          "linear-gradient(165deg, #FAF6F4 0%, #FAF6F4 55%, #F6E9ED 100%)",
      }}
    >
      {/* Botanical bloom */}
      <div className="relative mb-2 flex h-[140px] items-end justify-center sm:h-[170px]">
        <BloomingFlower
          variant="blush"
          size={120}
          immediate
          swayDuration={7.5}
          swayDelay={1.8}
          className="opacity-95"
        />
      </div>

      {/* Name reveal — keep each word intact across narrow mobile screens */}
      <h1
        aria-hidden="true"
        className="flex flex-wrap items-baseline justify-center gap-x-2.5 font-serif text-[2rem] font-light tracking-[0.04em] text-[#1F171A] min-[375px]:text-[2.35rem] sm:gap-x-3.5 sm:text-5xl"
      >
        <span className="inline-flex whitespace-nowrap">
          {firstLetters.map((char, i) => (
            <motion.span
              key={`first-${char}-${i}`}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.35 + i * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </span>
        <span className="inline-flex whitespace-nowrap italic text-[#8F455C]">
          {lastLetters.map((char, i) => (
            <motion.span
              key={`last-${char}-${i}`}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.35 + (i + 8) * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </span>
      </h1>

      {/* Hairline progress */}
      <div className="mt-7 w-44 sm:mt-9 sm:w-60">
        <div className="relative h-px w-full bg-[rgba(31,23,26,0.14)]">
          <div
            className="absolute inset-y-0 left-0 bg-[#8F455C]"
            style={{ width: `${progress}%` }}
          />
          <span
            aria-hidden="true"
            className="absolute top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#B86B82]"
            style={{ left: `${progress}%` }}
          />
        </div>
        <p className="mt-3 text-center text-[10px] font-medium uppercase tracking-[0.28em] text-[#826A73] tabular-nums">
          {String(Math.round(progress)).padStart(3, "0")}
        </p>
      </div>
    </motion.div>
  );
}
