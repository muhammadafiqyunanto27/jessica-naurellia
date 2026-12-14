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
    wrapper: "w-full sm:col-span-7 lg:col-span-5 lg:mt-0",
    ratio: "aspect-[3/4.1]",
  },
  {
    wrapper:
      "w-[84%] ml-auto sm:w-full sm:ml-0 sm:col-span-5 sm:mt-10 lg:col-span-3 lg:mt-16",
    ratio: "aspect-[3/4]",
  },
  {
    wrapper: "w-[92%] sm:w-full sm:col-span-6 lg:col-span-4 lg:mt-4",
    ratio: "aspect-[4/5.2]",
  },
  {
    wrapper:
      "w-[86%] ml-auto sm:w-full sm:ml-0 sm:col-span-6 sm:mt-8 lg:col-span-4 lg:col-start-2 lg:mt-0",
    ratio: "aspect-[3/4.2]",
  },
  {
    wrapper:
      "w-full sm:col-span-8 sm:col-start-3 lg:col-span-5 lg:col-start-7 lg:mt-10",
    ratio: "aspect-[4/4.6]",
  },
  {
    wrapper: "w-[82%] sm:w-full sm:col-span-5 lg:col-span-3 lg:mt-12",
    ratio: "aspect-[3/4]",
  },
  {
    wrapper: "w-full sm:col-span-7 sm:mt-6 lg:col-span-5 lg:mt-0",
    ratio: "aspect-[4/5]",
  },
  {
    wrapper:
      "w-[84%] ml-auto sm:w-full sm:ml-0 sm:col-span-6 sm:col-start-4 lg:col-span-4 lg:col-start-auto lg:mt-14",
    ratio: "aspect-[2/3]",
  },
] as const;

const ARCHIVE_COLLAGE_4 = [
  {
    wrapper: "w-full sm:col-span-6 lg:col-span-5 lg:mt-0",
    ratio: "aspect-[3/4.2]",
  },
  {
    wrapper:
      "w-[84%] ml-auto sm:w-full sm:ml-0 sm:col-span-6 sm:mt-10 lg:col-span-4 lg:col-start-8 lg:mt-14",
    ratio: "aspect-[3/4]",
  },
  {
    wrapper: "w-full sm:col-span-7 lg:col-span-5 lg:col-start-2 lg:mt-2",
    ratio: "aspect-[4/4.6]",
  },
  {
    wrapper:
      "w-[86%] ml-auto sm:w-full sm:ml-0 sm:col-span-5 sm:mt-8 lg:col-span-4 lg:col-start-8 lg:mt-12",
    ratio: "aspect-[4/5.2]",
  },
] as const;

const ARCHIVE_COLLAGE_2 = [
  {
    wrapper: "w-full sm:col-span-7 lg:col-span-5 lg:col-start-1 lg:mt-0",
    ratio: "aspect-[3/4.2]",
  },
  {
    wrapper:
      "w-[84%] ml-auto sm:w-full sm:ml-0 sm:col-span-5 sm:mt-12 lg:col-span-4 lg:col-start-7 lg:mt-16",
    ratio: "aspect-[3/4]",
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
      className="relative scroll-mt-20 overflow-hidden bg-[#FAF6F4] py-14 sm:py-16 lg:py-20"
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
        <div className="mt-9 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <h2 className="font-serif text-4xl font-light leading-[1.06] text-[#1F171A] sm:text-5xl">
            Archive
          </h2>

          <div
            role="tablist"
            aria-label="Filter projects by brand"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-[rgba(31,23,26,0.1)] pb-2"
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
                  className={`relative pb-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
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
        <div className="mt-10 grid grid-cols-1 items-start gap-x-6 gap-y-10 sm:grid-cols-12 lg:gap-x-8 lg:gap-y-12">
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

                    <div className="mt-2.5 flex items-baseline justify-between gap-3 border-t border-[rgba(31,23,26,0.1)] pt-2">
                      <div>
                        <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#8F455C]">
                          <span className="mr-2 font-serif italic text-[#826A73]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {project.brand}
                        </p>
                        <h3 className="mt-0.5 font-serif text-xl font-normal text-[#1F171A] transition-colors group-hover:text-[#8F455C]">
                          {project.title}
                        </h3>
                      </div>
                      <span className="shrink-0 text-[10px] font-medium uppercase tracking-[0.16em] text-[#826A73]">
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
