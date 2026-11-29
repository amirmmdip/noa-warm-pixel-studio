import { useEffect, useRef } from "react";

import { MOTION_OK, setupGsap } from "./gsap";

/**
 * Scroll-triggered entrance for a section.
 * - [data-reveal]: fades and rises into place, staggered in DOM order.
 * - [data-parallax="<percent>"]: drifts vertically while the section scrolls by.
 * Does nothing for visitors who prefer reduced motion.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const section = ref.current;

    if (!section) return;

    const { gsap } = setupGsap();
    const media = gsap.matchMedia();

    media.add(
      MOTION_OK,
      () => {
        const items = section.querySelectorAll<HTMLElement>("[data-reveal]");

        if (items.length > 0) {
          gsap.from(items, {
            y: 36,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.07,
            scrollTrigger: { trigger: section, start: "top 78%", once: true },
          });
        }

        section.querySelectorAll<HTMLElement>("[data-parallax]").forEach((node) => {
          const distance = Number(node.dataset["parallax"] ?? 8);

          gsap.fromTo(
            node,
            { yPercent: distance },
            {
              yPercent: -distance,
              ease: "none",
              scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
      },
      section,
    );

    return () => media.revert();
  }, []);

  return ref;
}
