import { ArrowDown } from "lucide-react";

import heroImage from "@/assets/images/hero/hero-devices.jpg";
import { useHeroIntro } from "@/animations/use-hero-intro";
import { sectionIds } from "@/config/site";
import { useLanguage } from "@/i18n/language-context";

import { ButtonLink } from "../ui/button-link";

export function Hero() {
  const { dict } = useLanguage();
  const heroRef = useHeroIntro<HTMLElement>();

  return (
    <section id="top" ref={heroRef} className="relative overflow-hidden bg-hero pt-28 pb-16 md:pt-40 md:pb-24">
      <div aria-hidden="true" className="ambient-light pointer-events-none absolute inset-0" />

      <div className="container-noa relative grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-10">
        <div className="relative z-10">
          <p data-hero="fade" className="eyebrow">
            {dict.hero.eyebrow}
          </p>

          <h1 className="text-display mt-6 font-extrabold">
            {dict.hero.lines.map((line) => (
              <span key={line} className="block overflow-hidden pb-[0.12em]">
                <span data-hero="line" className="block">
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p data-hero="fade" className="mt-6 max-w-md text-lg leading-loose text-muted-foreground">
            {dict.hero.description}
          </p>

          <div data-hero="fade" className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={`#${sectionIds.contact}`}>{dict.hero.primaryCta}</ButtonLink>
            <ButtonLink href={`#${sectionIds.work}`} variant="secondary">
              {dict.hero.secondaryCta}
              <ArrowDown className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <ul data-hero="fade" className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {dict.hero.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-lavender-strong" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div data-hero="visual" className="relative">
          <div aria-hidden="true" className="absolute -inset-6 rounded-[2.5rem] bg-visual-halo md:-inset-10" />

          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-ice shadow-lift">
            <img
              data-hero="image"
              src={heroImage}
              alt={dict.hero.imageAlt}
              width={1600}
              height={1200}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-[110%] w-full -translate-y-[5%] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
