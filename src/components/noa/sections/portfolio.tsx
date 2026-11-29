import { useReveal } from "@/animations/use-reveal";
import { sectionIds } from "@/config/site";
import { useLanguage } from "@/i18n/language-context";

import { PortfolioSlider } from "../portfolio/portfolio-slider";
import { SectionHeading } from "../ui/section-heading";

export function Portfolio() {
  const { dict } = useLanguage();
  const sectionRef = useReveal<HTMLElement>();

  return (
    <section id={sectionIds.work} ref={sectionRef} className="section-space overflow-hidden bg-background">
      <div className="container-noa">
        <SectionHeading eyebrow={dict.portfolio.eyebrow} title={dict.portfolio.title} description={dict.portfolio.note} />

        <div data-reveal className="mt-12 md:mt-16">
          <PortfolioSlider />
        </div>
      </div>
    </section>
  );
}
