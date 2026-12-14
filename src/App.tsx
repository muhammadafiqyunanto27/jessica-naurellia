import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Lenis from "lenis";
import { Preloader } from "./components/Preloader";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { BrandShowcase } from "./components/BrandShowcase";
import { AboutEducation } from "./components/AboutEducation";
import { ExperienceSection } from "./components/ExperienceSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { ComcardSection } from "./components/ComcardSection";
import { SkillsSection } from "./components/SkillsSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { Lightbox, type LightboxSlide } from "./components/Lightbox";
import { PROFILE } from "./data/portfolio";
import type {
  ComcardItem,
  LookbookSlide,
  ProjectItem,
} from "./data/portfolio";

const PRELOAD_ASSETS = [PROFILE.heroPrimaryImage, PROFILE.heroSecondaryImage];

export default function App() {
  const [loading, setLoading] = useState(true);
  const [lightboxSlides, setLightboxSlides] = useState<LightboxSlide[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Lock scrolling while the preloader is visible
  useEffect(() => {
    if (!loading) return;
    window.scrollTo(0, 0);
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [loading]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    const offset = sectionId === "hero" ? 0 : -72;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset, duration: 0.9 });
      return;
    }

    const top = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY + offset
    );
    window.scrollTo({ top, behavior: "smooth" });
  }, []);

  const handleOpenProjects = (items: ProjectItem[], index: number) => {
    setLightboxSlides(
      items.map((item) => ({
        image: item.image,
        title: item.title,
        subtitle: `${item.brand} · ${item.platform}`,
        description: item.description,
      }))
    );
    setLightboxIndex(index);
  };

  const handleOpenLookbook = (slides: LookbookSlide[], index: number) => {
    setLightboxSlides(
      slides.map((item) => ({
        image: item.image,
        title: item.title,
        subtitle: `${item.brand} · ${item.platform}`,
        description: item.description,
      }))
    );
    setLightboxIndex(index);
  };

  const handleOpenComcard = (items: ComcardItem[], index: number) => {
    setLightboxSlides(
      items.map((item) => ({
        image: item.image,
        title: item.title,
        subtitle: "Official Comcard · Jessica Naurellia",
        description: item.subtitle,
      }))
    );
    setLightboxIndex(index);
  };

  return (
    <div className="relative min-h-screen bg-[#FAF6F4] text-[#1F171A]">
      <AnimatePresence>
        {loading && (
          <Preloader
            key="preloader"
            assets={PRELOAD_ASSETS}
            onDone={() => setLoading(false)}
          />
        )}
      </AnimatePresence>

      {!loading && (
        <>
      <Navbar onNavigate={scrollToSection} />

      <main>
        <Hero onExploreArchive={() => scrollToSection("projects")} />
        <BrandShowcase />
        <AboutEducation />
        <ExperienceSection />
        <ProjectsSection
          onSelectImage={handleOpenProjects}
          onSelectLookbook={handleOpenLookbook}
        />
        <ComcardSection onSelectComcard={handleOpenComcard} />
        <SkillsSection />
        <ContactSection />
      </main>

      <Footer />
        </>
      )}

      <Lightbox
        slides={lightboxSlides}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
