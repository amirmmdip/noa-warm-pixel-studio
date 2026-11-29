import { ArrowUpLeft, ArrowUpRight, Instagram, MessageCircle, type LucideIcon } from "lucide-react";

import { useReveal } from "@/animations/use-reveal";
import { sectionIds, siteConfig } from "@/config/site";
import { useLanguage } from "@/i18n/language-context";

interface ChannelCardProps {
  href: string;
  icon: LucideIcon;
  label: string;
  hint: string;
}

function ChannelCard({ href, icon: Icon, label, hint }: ChannelCardProps) {
  const { dir } = useLanguage();
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-reveal
      className="channel-card group"
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-background shadow-soft">
        <Icon className="size-5" aria-hidden="true" />
      </span>

      <span className="min-w-0">
        <span className="block text-lg font-semibold">{label}</span>
        <span className="mt-0.5 block text-sm text-muted-foreground">{hint}</span>
      </span>

      <ArrowIcon
        aria-hidden="true"
        className="size-5 shrink-0 text-muted-foreground transition-transform duration-500 group-hover:-translate-y-1 group-hover:text-foreground"
      />
    </a>
  );
}

export function Contact() {
  const { dict } = useLanguage();
  const sectionRef = useReveal<HTMLElement>();

  return (
    <section id={sectionIds.contact} ref={sectionRef} className="section-space relative overflow-hidden bg-contact">
      <div aria-hidden="true" className="ambient-light pointer-events-none absolute inset-0" />

      <div className="container-noa relative text-center">
        <p data-reveal className="eyebrow">
          {dict.contact.eyebrow}
        </p>

        <h2 data-reveal className="text-display mx-auto mt-6 max-w-4xl font-extrabold text-balance">
          {dict.contact.title}
        </h2>

        <p data-reveal className="mx-auto mt-6 max-w-lg text-lg leading-loose text-muted-foreground">
          {dict.contact.description}
        </p>

        <div className="mx-auto mt-12 grid max-w-3xl gap-4 text-start sm:grid-cols-2">
          <ChannelCard
            href={siteConfig.contact.whatsapp}
            icon={MessageCircle}
            label={dict.contact.whatsapp}
            hint={dict.contact.whatsappHint}
          />
          <ChannelCard
            href={siteConfig.contact.instagram}
            icon={Instagram}
            label={dict.contact.instagram}
            hint={dict.contact.instagramHint}
          />
        </div>
      </div>
    </section>
  );
}
