import { useEffect, useRef } from "react";

import { MOTION_OK, setupGsap } from "@/animations/gsap";
import { useReveal } from "@/animations/use-reveal";
import { sectionIds } from "@/config/site";
import { useLanguage } from "@/i18n/language-context";

import { SectionHeading } from "../ui/section-heading";

export function Process() {
  const { dict, locale } = useLanguage();
  const sectionRef = useReveal<HTMLElement>();
  const lineRef = useRef<HTMLDivElement>(null);

  // The progress line fills as the timeline scrolls through the viewport.
  useEffect(() => {
    const line = lineRef.current;

    if (!line) return;

    const { gsap } = setupGsap();
    const media = gsap.matchMedia();

    media.add(MOTION_OK, () => {
      gsap.fromTo(
        line,
        { scale: 0 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: line.parentElement, start: "top 75%", end: "bottom 45%", scrub: 0.6 },
        },
      );
    });

    return () => media.revert();
  }, []);

  const formatStep = (step: number) =>
    step.toLocaleString(locale === "fa" ? "fa-IR" : "en-US", { minimumIntegerDigits: 2 });

  return (
    <section id={sectionIds.process} ref={sectionRef} className="section-space bg-background">
      <div className="container-noa">
        <SectionHeading eyebrow={dict.process.eyebrow} title={dict.process.title} />

        <div className="relative mt-14 md:mt-20">
          <div aria-hidden="true" className="process-track">
            <div ref={lineRef} className="process-progress" />
          </div>

          <ol className="grid gap-10 ps-10 lg:grid-cols-6 lg:gap-6 lg:ps-0 lg:pt-12">
            {dict.process.steps.map((step, index) => (
              <li key={step.title} data-reveal className="relative">
                <span aria-hidden="true" className="process-dot" />

                <span className="text-sm tabular-nums text-muted-foreground">{formatStep(index + 1)}</span>
                <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
