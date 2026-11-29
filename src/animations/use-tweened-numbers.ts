import { useEffect, useRef, useState } from "react";

import { setupGsap } from "./gsap";

/** Smoothly animates a fixed-length list of numbers towards new targets. */
export function useTweenedNumbers(targets: number[]) {
  const [display, setDisplay] = useState(targets);
  const current = useRef<number[]>([...targets]);
  const targetKey = targets.join(",");

  useEffect(() => {
    const { gsap } = setupGsap();
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      current.current = [...targets];
      setDisplay(targets);
      return;
    }

    const endValues = Object.fromEntries(targets.map((value, index) => [index, value]));

    const tween = gsap.to(current.current, {
      ...endValues,
      duration: 0.7,
      ease: "power3.out",
      onUpdate: () => setDisplay([...current.current]),
    });

    return () => {
      tween.kill();
    };
    // targetKey captures every change to targets.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetKey]);

  return display;
}
