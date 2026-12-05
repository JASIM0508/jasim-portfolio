import {
  ArrowRight,
  ExternalLink,
  Github,
  X,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "../ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";
import thanosOriginal from "../../assets/projects/thanos-original.jpg";
import gta6Custom from "../../assets/projects/gta6-custom.jpg";
import happyHelperOriginal from "../../assets/projects/happy-helper-original.jpg";
import bbzCrewOriginal from "../../assets/projects/bbz-crew-original.jpg";
import fitBotOriginal from "../../assets/projects/fit-bot-original.png";

interface PortfolioProject {
  number: string;
  titleKey: string;
  descriptionKey: string;
  tech: string[];
  visualLabel: string;
  background: string;
  image: string;
  imageAlt: string;
  link?: string;
  github?: string;
  cardOpensGithub?: boolean;
}

const portfolioProjects: PortfolioProject[] = [
  {
    number: "01",
    titleKey: "project.projects.thanos.title",
    descriptionKey: "project.projects.thanos.description",
    tech: ["AI", "Physical Well-Being", "HealthTech"],
    visualLabel: "AI / WELLNESS",
    background:
      "radial-gradient(circle at 75% 30%, rgba(56, 189, 248, 0.3), transparent 34%), linear-gradient(135deg, #0b1c34, #102d3a 55%, #10172d)",
    image: thanosOriginal,
    imageAlt: "THANOS project display image",
    github: "https://github.com/JASIM0508/THANOS",
    cardOpensGithub: true,
  },
  {
    number: "02",
    titleKey: "project.projects.gta6.title",
    descriptionKey: "project.projects.gta6.description",
    tech: ["3D Web", "Interactive Design", "Gaming"],
    visualLabel: "GTA 6 / 3D",
    background:
      "radial-gradient(circle at 70% 28%, rgba(244, 114, 182, 0.35), transparent 34%), linear-gradient(135deg, #1d163a, #3a1c50 55%, #102940)",
    image: gta6Custom,
    imageAlt: "GTA 6 artwork",
    github: "https://github.com/JASIM0508/GTA-6",
  },
  {
    number: "03",
    titleKey: "project.projects.happyHelper.title",
    descriptionKey: "project.projects.happyHelper.description",
    tech: ["Mental Wellness", "Digital Well-Being", "Web"],
    visualLabel: "CARE / COMMUNITY",
    background:
      "radial-gradient(circle at 72% 25%, rgba(52, 211, 153, 0.28), transparent 36%), linear-gradient(135deg, #102a2b, #143b3c 55%, #13243b)",
    image: happyHelperOriginal,
    imageAlt: "Happy Helper project display image",
    github: "https://github.com/JASIM0508/Happy_Helper",
    cardOpensGithub: true,
  },
  {
    number: "04",
    titleKey: "project.projects.bbzCrew.title",
    descriptionKey: "project.projects.bbzCrew.description",
    tech: ["Responsive Web", "Brand Design", "Startup"],
    visualLabel: "BRAND / DIGITAL",
    background:
      "radial-gradient(circle at 72% 28%, rgba(251, 191, 36, 0.3), transparent 34%), linear-gradient(135deg, #282019, #393020 55%, #191d32)",
    image: bbzCrewOriginal,
    imageAlt: "BB'Z CREW project display image",
    github: "https://github.com/JASIM0508/BB-z-CREW",
    cardOpensGithub: true,
  },
  {
    number: "05",
    titleKey: "project.projects.fitBot.title",
    descriptionKey: "project.projects.fitBot.description",
    tech: ["AGI", "AI", "Fitness Tech"],
    visualLabel: "FITNESS / AI",
    background:
      "radial-gradient(circle at 72% 28%, rgba(167, 139, 250, 0.32), transparent 34%), linear-gradient(135deg, #171b38, #28204a 55%, #10263a)",
    image: fitBotOriginal,
    imageAlt: "Fit-Bot project display image",
    github: "https://github.com/JASIM0508/GITBOT",
    cardOpensGithub: true,
  },
];

function ProjectArtwork({ project }: { project: PortfolioProject }) {
  return (
    <div
      className="relative aspect-video overflow-hidden border-b border-white/10"
      style={{ background: project.background }}
    >
      <img
        src={project.image}
        alt={project.imageAlt}
        loading="lazy"
        decoding="async"
        className="project-card-artwork absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-slate-950/25" />
      <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-slate-950/40 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-white/80 backdrop-blur-sm">
        PROJECT {project.number}
      </span>
      <span
        aria-hidden="true"
        className="absolute right-5 top-5 grid size-8 place-items-center rounded-full border border-white/15 bg-slate-950/40 text-white/75 transition-all duration-500 group-hover:translate-x-1.5 group-hover:border-white/30 group-hover:text-white"
      >
        <ArrowRight size={16} />
      </span>
      <span className="absolute bottom-4 right-5 rounded-full border border-white/20 bg-slate-950/45 px-3 py-1.5 text-[11px] font-bold tracking-[0.18em] text-white/95 backdrop-blur-sm transition-all duration-300 group-hover:border-white/35 group-hover:text-white">
        {project.visualLabel}
      </span>
    </div>
  );
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: PortfolioProject;
  onOpen: () => void;
}) {
  const { t } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [6, -6]), {
    stiffness: 280,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 280,
    damping: 24,
  });

  useEffect(() => {
    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updateHoverCapability = () => setCanHover(hoverQuery.matches);
    updateHoverCapability();
    hoverQuery.addEventListener("change", updateHoverCapability);
    return () => hoverQuery.removeEventListener("change", updateHoverCapability);
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !canHover || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const resetTilt = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.div
      className="h-full"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      style={{
        rotateX: shouldReduceMotion || !canHover ? 0 : rotateX,
        rotateY: shouldReduceMotion || !canHover ? 0 : rotateY,
        transformPerspective: 1100,
        transformStyle: "preserve-3d",
      }}
      whileHover={
        shouldReduceMotion || !canHover
          ? undefined
          : {
              y: -8,
              scale: 1.015,
              boxShadow:
                "0 24px 64px rgba(37, 99, 235, 0.2), 0 0 30px rgba(139, 92, 246, 0.14)",
            }
      }
      transition={{
        duration: shouldReduceMotion ? 0 : 0.4,
        ease: [0.22, 1, 0.36, 1],
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onPointerUp={resetTilt}
      onPointerCancel={resetTilt}
    >
      <Card className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b1120]/90 p-0 text-[#FCF7F8] shadow-[0_12px_38px_rgba(0,0,0,0.24)] backdrop-blur-sm transition-colors duration-500 hover:border-sky-300/40">
        {project.cardOpensGithub && project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t(project.titleKey)} GitHub repository (opens in a new tab)`}
            className="absolute inset-0 z-10 rounded-2xl bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-300"
          />
        ) : (
          <button
            type="button"
            aria-label={`${t(project.titleKey)} project details`}
            onClick={onOpen}
            className="absolute inset-0 z-10 rounded-2xl bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-300"
          />
        )}
        <CardHeader className="pointer-events-none p-0">
          <ProjectArtwork project={project} />
        </CardHeader>
        <CardContent className="pointer-events-none relative flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="mb-3 text-xl font-semibold leading-snug text-white transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-sky-100">
            {t(project.titleKey)}
          </h3>
          <p className="mb-5 text-sm leading-relaxed text-slate-400">
            {t(project.descriptionKey)}
          </p>
          <div className="mt-auto flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-slate-300 transition-colors duration-300 group-hover:border-sky-200/20 group-hover:text-blue-100"
              >
                {tech}
              </span>
            ))}
          </div>
        </CardContent>
        {(project.link || project.github) && (
          <CardFooter className="pointer-events-none relative z-20 flex gap-2 border-t border-white/[0.06] px-5 pb-5 pt-4 sm:px-6">
            {project.link && (
              <Button asChild className="pointer-events-auto h-10 flex-1 bg-sky-400 text-slate-950 hover:bg-sky-300">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(event) => event.stopPropagation()}
                >
                  <ExternalLink size={16} className="mr-2" />
                  {t("project.ariaLabels.viewLive")}
                </a>
              </Button>
            )}
            {project.github && (
              <Button
                asChild
                variant="outline"
                className="pointer-events-auto h-10 flex-1 border-white/15 bg-transparent text-white hover:bg-white/10"
              >
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(event) => event.stopPropagation()}
                >
                  <Github size={16} className="mr-2" />
                  {t("project.ariaLabels.viewGithub")}
                </a>
              </Button>
            )}
          </CardFooter>
        )}
      </Card>
    </motion.div>
  );
}

function ProjectDetailsModal({
  project,
  onClose,
}: {
  project: PortfolioProject;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusableElements = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusableElements.length === 0) return;

      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-slate-950/85 p-4 backdrop-blur-md sm:p-6"
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-details-title"
        tabIndex={-1}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
        className="relative my-auto grid w-full max-w-4xl overflow-hidden rounded-3xl border border-blue-200/15 bg-[#0b1120] shadow-[0_28px_100px_rgba(0,0,0,0.65),0_0_55px_rgba(59,130,246,0.12)] lg:grid-cols-[1.05fr_0.95fr]"
      >
        <div
          className="relative aspect-video overflow-hidden lg:aspect-auto lg:min-h-[25rem]"
          style={{ background: project.background }}
        >
          <img
            src={project.image}
            alt={project.imageAlt}
            className="absolute inset-0 size-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/10 lg:bg-gradient-to-r" />
          <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-slate-950/55 px-3 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-white/90 backdrop-blur-sm sm:bottom-5 sm:left-5">
            PROJECT {project.number}
          </span>
        </div>

        <div className="relative p-5 sm:p-7 lg:p-9">
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-blue-300/35 hover:bg-blue-400/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 sm:right-5 sm:top-5"
          >
            <X aria-hidden="true" size={19} />
          </button>

          <p className="mb-3 pr-12 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
            {project.visualLabel}
          </p>
          <h2
            id="project-details-title"
            className="pr-10 text-2xl font-semibold leading-tight text-white sm:text-3xl"
          >
            {t(project.titleKey)}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-300/80 sm:text-base">
            {t(project.descriptionKey)}
          </p>

          <div className="mt-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              {t("project.modal.technologies")}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-blue-200/10 bg-blue-400/[0.06] px-3 py-1.5 text-xs font-medium text-slate-200"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>

          {(project.link || project.github) && (
            <div className="mt-7 flex flex-wrap gap-3">
              {project.link && (
                <Button asChild className="h-11 bg-sky-400 text-slate-950 hover:bg-sky-300">
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={16} />
                    {t("project.ariaLabels.viewLive")}
                  </a>
                </Button>
              )}
              {project.github && (
                <Button
                  asChild
                  variant="outline"
                  className="h-11 border-white/15 bg-transparent text-white hover:bg-white/10"
                >
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github size={16} />
                    {t("project.ariaLabels.viewGithub")}
                  </a>
                </Button>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function PortfolioProjects() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(
    null,
  );
  const closeModal = useCallback(() => setSelectedProject(null), []);

  return (
    <>
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {portfolioProjects.map((project) => (
          <ProjectCard
            key={project.titleKey}
            project={project}
            onOpen={() => setSelectedProject(project)}
          />
        ))}
      </div>
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailsModal
            project={selectedProject}
            onClose={closeModal}
          />
        )}
      </AnimatePresence>
    </>
  );
}
