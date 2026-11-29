import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { sectionIds } from "@/config/site";
import { useLanguage } from "@/i18n/language-context";
import { cn } from "@/lib/utils";

import { ButtonLink } from "../ui/button-link";
import { NoaLogo } from "../ui/noa-logo";

const navKeys = ["services", "work", "growth", "process"] as const;

export function SiteHeader() {
  const { dict, toggleLocale } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-500",
        isScrolled || isMenuOpen
          ? "border-b border-border/70 bg-background/85 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <div className="container-noa flex h-16 items-center justify-between gap-6 md:h-20">
        <a href="#top" aria-label={dict.header.home} className="rounded-md text-foreground">
          <NoaLogo />
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navKeys.map((key) => (
              <li key={key}>
                <a href={`#${sectionIds[key]}`} className="nav-link">
                  {dict.nav[key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={dict.header.switchLanguage}
            className="h-10 min-w-10 rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            {dict.header.otherLanguage}
          </button>

          <ButtonLink href={`#${sectionIds.contact}`} size="sm" className="hidden sm:inline-flex">
            {dict.header.cta}
          </ButtonLink>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? dict.header.closeMenu : dict.header.openMenu}
            className="grid size-10 place-items-center rounded-full text-foreground hover:bg-secondary md:hidden"
          >
            {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!isMenuOpen}
        className="border-t border-border/70 bg-background/95 md:hidden"
      >
        <nav aria-label="Mobile" className="container-noa py-6">
          <ul className="flex flex-col">
            {navKeys.map((key) => (
              <li key={key}>
                <a
                  href={`#${sectionIds[key]}`}
                  onClick={closeMenu}
                  className="block border-b border-border/60 py-4 text-2xl font-semibold"
                >
                  {dict.nav[key]}
                </a>
              </li>
            ))}
          </ul>

          <ButtonLink href={`#${sectionIds.contact}`} onClick={closeMenu} className="mt-8 w-full">
            {dict.header.cta}
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
