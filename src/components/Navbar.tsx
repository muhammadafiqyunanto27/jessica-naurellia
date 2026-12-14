import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownToLine } from "lucide-react";
import { PROFILE } from "../data/portfolio";

const NAV_LINKS = [
  { id: "about", label: "Profile" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Archive" },
  { id: "comcard", label: "Comcard" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const OBSERVED_IDS = ["hero", ...NAV_LINKS.map((item) => item.id)];

interface NavbarProps {
  onNavigate?: (sectionId: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const ratiosRef = useRef<Record<string, number>>({});
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const updateEdgeScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 20);

      if (scrollY < 140) {
        setActiveSection("hero");
        return true;
      }

      const nearBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveSection("contact");
        return true;
      }
      return false;
    };

    const pickVisibleSection = () => {
      if (updateEdgeScroll()) return;

      let bestId = "";
      let bestRatio = 0;
      for (const id of OBSERVED_IDS) {
        const ratio = ratiosRef.current[id] ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      }
      if (bestId) {
        setActiveSection(bestId);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratiosRef.current[entry.target.id] = entry.isIntersecting
            ? entry.intersectionRatio
            : 0;
        }
        pickVisibleSection();
      },
      {
        rootMargin: "-18% 0px -56% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    OBSERVED_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    window.addEventListener("scroll", pickVisibleSection, { passive: true });
    updateEdgeScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", pickVisibleSection);
    };
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    setMobileOpen(false);
    if (onNavigate) {
      e.preventDefault();
      onNavigate(sectionId);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-[rgba(31,23,26,0.1)] bg-[#FAF6F4]/95 backdrop-blur-sm"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-18 max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        {/* Editorial Masthead Wordmark */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, "hero")}
          className="shrink-0 whitespace-nowrap font-serif text-[15px] font-medium tracking-[0.12em] text-[#1F171A] uppercase transition-colors hover:text-[#8F455C] min-[375px]:text-lg sm:text-xl sm:tracking-[0.14em]"
        >
          Jessica{" "}
          <span className="italic font-normal text-[#8F455C]">Naurellia</span>
        </a>

        {/* Desktop Links with Scroll-Aware Active Indicator */}
        <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id} className="relative py-1">
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`editorial-link whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.2em] transition-colors ${
                    isActive
                      ? "text-[#1F171A]"
                      : "text-[#5B4950] hover:text-[#1F171A]"
                  }`}
                >
                  {item.label}
                </a>
                {isActive && (
                  <motion.span
                    layoutId="activeNavbarUnderline"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 34 }
                    }
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#8F455C]"
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* Right Action */}
        <div className="hidden shrink-0 items-center lg:flex">
          <a
            href={PROFILE.pdfUrl}
            download={PROFILE.pdfFilename}
            className="editorial-link inline-flex items-center gap-2 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.18em] text-[#1F171A] transition-colors hover:text-[#8F455C]"
          >
            <span>Dossier PDF</span>
            <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile & Tablet Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-editorial-menu"
          className="min-h-[42px] shrink-0 touch-manipulation border border-[rgba(31,23,26,0.18)] px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#1F171A] transition-colors hover:border-[#8F455C] hover:text-[#8F455C] lg:hidden"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {/* Full-Height Minimalist Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-editorial-menu"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex max-h-[calc(100dvh-4.5rem)] min-h-[calc(100dvh-4.5rem)] flex-col justify-between overflow-y-auto border-t border-[rgba(31,23,26,0.1)] bg-[#FAF6F4] px-5 pb-10 pt-5 sm:px-8 sm:pt-6 lg:hidden"
          >
            <ul className="divide-y divide-[rgba(31,23,26,0.08)]">
              {NAV_LINKS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleLinkClick(e, item.id)}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex min-h-[48px] touch-manipulation items-baseline justify-between py-3.5 font-serif text-2xl font-normal transition-colors ${
                        isActive
                          ? "text-[#8F455C]"
                          : "text-[#1F171A] hover:text-[#8F455C]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="h-px w-4 bg-[#8F455C]"
                          />
                        )}
                        <span>{item.label}</span>
                      </span>
                      <span className="font-sans text-[10px] tracking-[0.2em] text-[#826A73]">
                        0{idx + 1}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 border-t border-[rgba(31,23,26,0.12)] pt-5">
              <a
                href={PROFILE.pdfUrl}
                download={PROFILE.pdfFilename}
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-between bg-[#1F171A] px-5 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF6F4] transition-colors hover:bg-[#8F455C]"
              >
                <span>Download Combined CV &amp; Portfolio</span>
                <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
