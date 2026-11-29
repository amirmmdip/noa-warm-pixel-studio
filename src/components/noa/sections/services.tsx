import {
  ArrowUpLeft,
  ArrowUpRight,
  Code2,
  Gauge,
  Layers,
  type LucideIcon,
  MousePointerClick,
  PenTool,
  Server,
  ShoppingBag,
} from "lucide-react";

import { useReveal } from "@/animations/use-reveal";
import { sectionIds } from "@/config/site";
import { useLanguage } from "@/i18n/language-context";

import { SectionHeading } from "../ui/section-heading";

// Same order as dict.services.items.
const serviceIcons: LucideIcon[] = [PenTool, Layers, Code2, Server, ShoppingBag, Gauge, MousePointerClick];

export function Services() {
  const { dict, dir } = useLanguage();
  const sectionRef = useReveal<HTMLElement>();
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  return (
    <section id={sectionIds.services} ref={sectionRef} className="section-space bg-cream">
      <div className="container-noa">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <SectionHeading eyebrow={dict.services.eyebrow} title={dict.services.title} />
          <p data-reveal className="max-w-md text-lg leading-loose text-muted-foreground lg:justify-self-end">
            {dict.services.description}
          </p>
        </div>

        <ul className="mt-14 border-t border-foreground/10 md:mt-20">
          {dict.services.items.map((service, index) => {
            const Icon = serviceIcons[index] ?? Layers;

            return (
              <li key={service.title} data-reveal className="service-row group">
                <span aria-hidden="true" className="service-row-fill" />

                <span className="relative grid size-11 shrink-0 place-items-center rounded-xl bg-background shadow-soft">
                  <Icon className="size-5" aria-hidden="true" />
                </span>

                <h3 className="relative min-w-0 text-xl font-semibold md:text-2xl">{service.title}</h3>

                <p className="relative col-span-2 leading-relaxed text-muted-foreground md:col-span-1">
                  {service.text}
                </p>

                <ArrowIcon
                  aria-hidden="true"
                  className="relative hidden size-5 text-muted-foreground transition-transform duration-500 group-hover:-translate-y-1 group-hover:text-foreground md:block"
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
