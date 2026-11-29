import { useReveal } from "@/animations/use-reveal";
import { sectionIds } from "@/config/site";
import { useLanguage } from "@/i18n/language-context";

import { GrowthEstimator } from "../growth/growth-estimator";
import { SectionHeading } from "../ui/section-heading";

export function Growth() {
  const { dict, locale } = useLanguage();
  const sectionRef = useReveal<HTMLElement>();

  return (
    <section id={sectionIds.growth} ref={sectionRef} className="section-space bg-growth">
      <div className="container-noa">
        <SectionHeading
          eyebrow={dict.growth.eyebrow}
          title={dict.growth.title}
          description={dict.growth.description}
          className="mx-auto text-center"
        />

        <div data-reveal className="mt-12 md:mt-16">
          {/* Remount per language so currency defaults match the locale. */}
          <GrowthEstimator key={locale} />
        </div>
      </div>
    </section>
  );
}
