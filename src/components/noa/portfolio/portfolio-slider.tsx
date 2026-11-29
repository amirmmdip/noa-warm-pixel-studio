import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent } from "react";

import { setupGsap } from "@/animations/gsap";
import { portfolioProjects } from "@/config/portfolio";
import { useLanguage } from "@/i18n/language-context";

import { ProjectCard } from "./project-card";

const SWIPE_THRESHOLD = 50;

export function PortfolioSlider() {
  const { dict, dir } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const captionRef = useRef<HTMLDivElement>(null);
  const previousIndex = useRef(0);
  const pointerStartX = useRef<number | null>(null);

  const count = portfolioProjects.length;
  const activeProject = portfolioProjects[activeIndex];

  const goTo = (index: number) => setActiveIndex((index + count) % count);
  const goNext = () => goTo(activeIndex + 1);
  const goPrevious = () => goTo(activeIndex - 1);

  // Cross-fade between slides with a gentle settle on the incoming image.
  useEffect(() => {
    const from = previousIndex.current;

    if (from === activeIndex) return;

    const { gsap } = setupGsap();
    const incoming = slideRefs.current[activeIndex];
    const outgoing = slideRefs.current[from];
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = prefersReduced ? 0 : 0.9;

    previousIndex.current = activeIndex;

    const timeline = gsap.timeline({ defaults: { ease: "power3.out", duration } });

    if (outgoing) timeline.to(outgoing, { opacity: 0, zIndex: 0 }, 0);

    if (incoming) {
      timeline.fromTo(incoming, { opacity: 0, zIndex: 1 }, { opacity: 1 }, 0);
      timeline.fromTo(incoming.querySelector("img"), { scale: 1.06 }, { scale: 1, duration: duration * 1.6 }, 0);
    }

    if (captionRef.current) {
      timeline.fromTo(captionRef.current, { y: 16, opacity: 0 }, { y: 0, opacity: 1 }, duration * 0.25);
    }

    return () => {
      timeline.progress(1).kill();
    };
  }, [activeIndex]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = event.clientX;
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;

    const delta = event.clientX - pointerStartX.current;
    pointerStartX.current = null;

    if (Math.abs(delta) < SWIPE_THRESHOLD) return;

    // Swiping towards the reading direction's start reveals the next project.
    const isForward = dir === "rtl" ? delta > 0 : delta < 0;
    isForward ? goNext() : goPrevious();
  };

  const PreviousIcon = dir === "rtl" ? ChevronRight : ChevronLeft;
  const NextIcon = dir === "rtl" ? ChevronLeft : ChevronRight;

  return (
    <div>
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={dict.portfolio.title}
        className="relative aspect-[4/5] touch-pan-y overflow-hidden rounded-[1.75rem] bg-cream shadow-lift select-none sm:aspect-[16/10]"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (pointerStartX.current = null)}
      >
        {portfolioProjects.map((project, index) => {
          const copy = dict.portfolio.projects[project.id];
          const isActive = index === activeIndex;

          return (
            <div
              key={project.id}
              ref={(node) => {
                slideRefs.current[index] = node;
              }}
              aria-hidden={!isActive}
              className="absolute inset-0"
              style={{ opacity: index === 0 ? 1 : 0, zIndex: index === 0 ? 1 : 0 }}
            >
              <img
                src={project.image}
                alt={copy.imageAlt}
                width={project.width}
                height={project.height}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="h-full w-full object-cover"
              />
            </div>
          );
        })}

        <div aria-hidden="true" className="slider-shade pointer-events-none absolute inset-0 z-[2]" />

        <div className="absolute inset-x-0 bottom-0 z-[3] flex items-end justify-between gap-4 p-5 md:p-10">
          {activeProject ? (
            <div ref={captionRef} aria-live="polite" className="min-w-0 text-charcoal-foreground">
              {activeProject.isDemo ? <span className="demo-badge">{dict.portfolio.demoBadge}</span> : null}
              <h3 className="mt-3 text-2xl font-bold md:text-4xl">{dict.portfolio.projects[activeProject.id].title}</h3>
              <p className="mt-1.5 text-sm text-charcoal-muted md:text-base">
                {dict.portfolio.projects[activeProject.id].category}
              </p>
            </div>
          ) : null}

          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={goPrevious} aria-label={dict.portfolio.previous} className="slider-control">
              <PreviousIcon className="size-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={goNext} aria-label={dict.portfolio.next} className="slider-control">
              <NextIcon className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <ul className="no-scrollbar -mx-5 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
        {portfolioProjects.map((project, index) => (
          <li key={project.id} className="w-[68%] shrink-0 snap-start sm:w-[42%] md:w-auto">
            <ProjectCard
              project={project}
              copy={dict.portfolio.projects[project.id]}
              demoLabel={dict.portfolio.demoBadge}
              actionLabel={dict.portfolio.showProject}
              isActive={index === activeIndex}
              onSelect={() => goTo(index)}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
