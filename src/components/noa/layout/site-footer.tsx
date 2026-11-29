import { ArrowUp } from "lucide-react";

import { sectionIds, siteConfig } from "@/config/site";
import { useLanguage } from "@/i18n/language-context";

import { NoaLogo } from "../ui/noa-logo";

const navKeys = ["services", "work", "growth", "process"] as const;

export function SiteFooter() {
  const { dict } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="container-noa grid gap-10 py-14 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <NoaLogo />
          <p className="mt-4 max-w-xs text-sm leading-loose text-muted-foreground">{dict.footer.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-3 text-sm">
            {navKeys.map((key) => (
              <li key={key}>
                <a href={`#${sectionIds[key]}`} className="text-muted-foreground transition-colors hover:text-foreground">
                  {dict.nav[key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex flex-col gap-3 text-sm">
          <li>
            <a href={siteConfig.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
              {dict.contact.whatsapp}
            </a>
          </li>
          <li>
            <a href={siteConfig.contact.instagram} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
              {dict.contact.instagram}
            </a>
          </li>
        </ul>
      </div>

      <div className="container-noa flex items-center justify-between gap-4 border-t border-border py-6 text-xs text-muted-foreground">
        <p>
          © {year} NOA. {dict.footer.rights}
        </p>

        <a href="#top" className="inline-flex items-center gap-1.5 hover:text-foreground">
          {dict.footer.backToTop}
          <ArrowUp className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
