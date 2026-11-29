import { useReveal } from "@/animations/use-reveal";
import { sectionIds } from "@/config/site";
import { useLanguage } from "@/i18n/language-context";

import { SectionHeading } from "../ui/section-heading";
import { TechMark, type TechId } from "../ui/tech-mark";

const technologies: { id: TechId; name: string }[] = [
  { id: "next", name: "Next.js" },
  { id: "react", name: "React" },
  { id: "javascript", name: "JavaScript" },
  { id: "tailwind", name: "Tailwind CSS" },
  { id: "gsap", name: "GSAP" },
  { id: "node", name: "Node.js" },
];

export function TechStack() {
  const { dict } = useLanguage();
  const sectionRef = useReveal<HTMLElement>();

  return (
    <section id={sectionIds.stack} ref={sectionRef} className="section-space bg-charcoal text-charcoal-foreground">
      <div className="container-noa grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
        <SectionHeading
          eyebrow={dict.stack.eyebrow}
          title={dict.stack.title}
          description={dict.stack.description}
          inverse
        />

        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-charcoal-line sm:grid-cols-3">
          {technologies.map((tech) => (
            <li key={tech.id} data-reveal className="tech-tile group">
              <TechMark id={tech.id} />
              <span dir="ltr" className="mt-6 block text-base font-semibold">
                {tech.name}
              </span>
              <span className="mt-1 block text-sm text-charcoal-muted">{dict.stack.roles[tech.id]}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
