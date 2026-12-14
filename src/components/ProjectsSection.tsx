import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  PROJECTS,
  type LookbookSlide,
  type ProjectCategory,
  type ProjectItem,
} from "../data/portfolio";
import { EditorialRule } from "./EditorialRule";
import { LookbookSlider } from "./LookbookSlider";
import { BotanicalStem } from "./floral/BotanicalStem";
import { FloatingPetals } from "./floral/FloatingPetals";
import { WildflowerSprig } from "./floral/WildflowerSprig";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Meibie Beauty",
  "Ambrogio Couture",
  "Baree Official",
];

const ARCHIVE_COLLAGE_8 = [
  {
    wrapper: "col-span-10 sm:col-span-7 lg:col-span-5 lg:mt-0",
    ratio: "aspect-[3/4] sm:aspect-[3/4.1]",
  },
  {
    wrapper: "col-span-6 mt-6 sm:col-span-5 sm:mt-10 lg:col-span-3 lg:mt-16",
    ratio: "aspect-[3/4]",
  },
  {
    wrapper: "col-span-6 mt-0 sm:col-span-6 sm:mt-0 lg:col-span-4 lg:mt-4",
    ratio: "aspect-[3/4.6] sm:aspect-[4/5.2]",
  },
  {
    wrapper:
      "col-span-10 col-start-3 sm:col-span-6 sm:col-start-auto sm:mt-8 lg:col-span-4 lg:col-start-2 lg:mt-0",
    ratio: "aspect-[3/4.5] sm:aspect-[3/4.2]",
  },
  {
    wrapper:
      "col-span-12 sm:col-span-8 sm:col-start-3 lg:col-span-5 lg:col-start-7 lg:mt-10",
    ratio: "aspect-[2/3] sm:aspect-[4/4.6]",
  },
  {
    wrapper: "col-span-6 mt-0 sm:col-span-5 sm:mt-0 lg:col-span-3 lg:mt-12",
    ratio: "aspect-[9/15] sm:aspect-[3/4]",
  },
  {
    wrapper: "col-span-6 mt-7 sm:col-span-7 sm:mt-6 lg:col-span-5 lg:mt-0",
    ratio: "aspect-[3/4.4] sm:aspect-[4/5]",
  },
  {
    wrapper:
      "col-span-9 col-start-2 sm:col-span-6 sm:col-start-4 lg:col-span-4 lg:col-start-auto lg:mt-14",
    ratio: "aspect-[3/4.6] sm:aspect-[2/3]",
  },
] as const;

const ARCHIVE_COLLAGE_4 = [
  {
    wrapper: "col-span-10 sm:col-span-6 lg:col-span-5 lg:mt-0",
    ratio: "aspect-[3/4.5] sm:aspect-[3/4.2]",
  },
  {
    wrapper:
      "col-span-6 mt-0 sm:col-span-6 sm:mt-10 lg:col-span-4 lg:col-start-8 lg:mt-14",
    ratio: "aspect-[3/4.6] sm:aspect-[3/4]",
  },
  {
    wrapper:
      "col-span-6 mt-7 sm:col-span-7 sm:mt-0 lg:col-span-5 lg:col-start-2 lg:mt-2",
    ratio: "aspect-[2/3] sm:aspect-[4/4.6]",
  },
  {
    wrapper:
      "col-span-10 col-start-3 sm:col-span-5 sm:col-start-auto sm:mt-8 lg:col-span-4 lg:col-start-8 lg:mt-12",
    ratio: "aspect-[9/14.5] sm:aspect-[4/5.2]",
  },
] as const;

const ARCHIVE_COLLAGE_2 = [
  {
    wrapper: "col-span-10 sm:col-span-7 lg:col-span-5 lg:col-start-1 lg:mt-0",
    ratio: "aspect-[3/4.2]",
  },
  {
    wrapper:
      "col-span-9 col-start-4 sm:col-span-5 sm:col-start-auto sm:mt-12 lg:col-span-4 lg:col-start-7 lg:mt-16",
    ratio: "aspect-[3/4.2] sm:aspect-[3/4]",
  },
] as const;

interface ProjectsSectionProps {
  onSelectImage: (items: ProjectItem[], index: number) => void;
  onSelectLookbook: (slides: LookbookSlide[], index: number) => void;
}

export function ProjectsSection({
  onSelectImage,
  onSelectLookbook,
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const prefersReduced = useReducedMotion();

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const countFor = (cat: ProjectCategory) =>
    cat === "All"
      ? PROJECTS.length
      : PROJECTS.filter((item) => item.category === cat).length;

  const collagePreset =
    filteredProjects.length <= 2
      ? ARCHIVE_COLLAGE_2
      : filteredProjects.length <= 4
        ? ARCHIVE_COLLAGE_4
        : ARCHIVE_COLLAGE_8;

  return (
    <section
      id="projects"
      className="relative scroll-mt-20 overflow-hidden bg-[#FAF6F4] py-12 sm:py-16 lg:py-20"
    >
      <FloatingPetals count={4} className="z-0 opacity-75" />

      {/* Outer Margin Botanical Accents */}
      <BotanicalStem className="pointer-events-none absolute -right-4 top-28 z-0 hidden h-56 w-44 opacity-60 2xl:block" />
      <WildflowerSprig
        variant="rose"
        size={132}
        flip
        swayDuration={9.2}
        swayDelay={2.2}
        className="pointer-events-none absolute -left-4 bottom-6 z-0 hidden opacity-65 2xl:block"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <EditorialRule title="Campaign Archive" subtle />

        {/* Interactive Lookbook Slider */}
        <div className="mt-8">
          <LookbookSlider onOpenLightbox={onSelectLookbook} />
        </div>

        {/* Heading & Filter Tabs */}
        <div className="mt-8 flex flex-col justify-between gap-4 sm:mt-9 sm:gap-5 lg:flex-row lg:items-end">
          <h2 className="font-serif text-3xl font-light leading-[1.06] text-[#1F171A] sm:text-4xl lg:text-5xl">
            Archive
          </h2>

          <div
            role="tablist"
            aria-label="Filter projects by brand"
            className="flex items-center gap-x-5 overflow-x-auto border-b border-[rgba(31,23,26,0.1)] pb-2 sm:flex-wrap sm:gap-x-6 sm:overflow-visible"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative shrink-0 touch-manipulation whitespace-nowrap py-1.5 pb-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? "text-[#1F171A]"
                      : "text-[#826A73] hover:text-[#1F171A]"
                  }`}
                >
                  <span>{category}</span>
                  <span className="ml-1.5 text-[10px] text-[#B86B82]">
                    ({countFor(category)})
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="activeEditorialFilter"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 360, damping: 32 }
                      }
                      className="absolute inset-x-0 -bottom-[9px] h-[1.5px] bg-[#8F455C]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Collage Archive Grid */}
        <div className="mt-8 grid grid-cols-12 items-start gap-x-3.5 gap-y-7 sm:mt-10 sm:gap-x-6 sm:gap-y-10 lg:gap-x-8 lg:gap-y-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const slot = collagePreset[index % collagePreset.length];
              return (
                <motion.article
                  key={project.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className={slot.wrapper}
                >
                  <button
                    type="button"
                    onClick={() => onSelectImage(filteredProjects, index)}
                    className="group block w-full text-left"
                  >
                    <div
                      className={`relative ${slot.ratio} w-full overflow-hidden bg-[#EFE5E8]`}
                    >
                      <img
                        src={project.image}
                        alt={`${project.title} — ${project.brand}`}
                        loading="lazy"
                        style={{
                          objectPosition: project.objectPosition ?? "center top",
                        }}
                        className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
                          project.fit === "contain"
                            ? "object-contain bg-[#FAF6F4]"
                            : "object-cover"
                        }`}
                      />
                    </div>

                    <div className="mt-2 flex flex-col gap-0.5 border-t border-[rgba(31,23,26,0.1)] pt-2 sm:mt-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                      <div className="min-w-0">
                        <p className="text-[9.5px] font-medium uppercase leading-snug tracking-[0.14em] text-[#8F455C] sm:text-[10px] sm:tracking-[0.18em]">
                          <span className="mr-1.5 font-serif italic text-[#826A73] sm:mr-2">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {project.brand}
                        </p>
                        <h3 className="mt-0.5 font-serif text-[15px] font-normal leading-snug text-[#1F171A] transition-colors group-hover:text-[#8F455C] sm:text-xl">
                          {project.title}
                        </h3>
                      </div>
                      <span className="text-[9.5px] font-medium uppercase tracking-[0.14em] text-[#826A73] sm:shrink-0 sm:text-[10px] sm:tracking-[0.16em]">
                        {project.platform}
                      </span>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
