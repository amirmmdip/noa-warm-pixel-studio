import { useEffect, useRef } from "react";

import { MOTION_OK, setupGsap } from "./gsap";

/**
 * Hero entrance: headline lines rise from their masks, supporting copy fades in,
 * then the visual settles. The visual also drifts gently as the page scrolls.
 */
export function useHeroIntro<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const hero = ref.current;

    if (!hero) return;

    const { gsap } = setupGsap();
    const media = gsap.matchMedia();

    media.add(
      MOTION_OK,
      () => {
        const timeline = gsap.timeline({ defaults: { ease: "power4.out" } });

        timeline
          .from("[data-hero='line']", { yPercent: 110, duration: 1.2, stagger: 0.12 })
          .from("[data-hero='fade']", { y: 20, opacity: 0, duration: 0.9, stagger: 0.1 }, "-=0.8")
          .from("[data-hero='visual']", { y: 40, scale: 0.96, opacity: 0, duration: 1.4 }, "-=1.1");

        gsap.to("[data-hero='image']", {
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
        });
      },
      hero,
    );

    return () => media.revert();
  }, []);

  return ref;
}
