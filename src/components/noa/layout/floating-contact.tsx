import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

import { siteConfig } from "@/config/site";
import { useLanguage } from "@/i18n/language-context";
import { cn } from "@/lib/utils";

/** Keeps the WhatsApp contact one tap away once the visitor scrolls past the hero. */
export function FloatingContact() {
  const { dict } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsVisible(window.scrollY > window.innerHeight * 0.8);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={siteConfig.contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={dict.contact.whatsapp}
      tabIndex={isVisible ? 0 : -1}
      className={cn(
        "fixed bottom-5 end-5 z-40 inline-flex size-12 items-center justify-center gap-2 rounded-full bg-foreground sm:w-auto sm:px-5",
        "text-sm font-medium text-background shadow-lift transition-[opacity,transform] duration-500",
        isVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <MessageCircle className="size-4" aria-hidden="true" />
      <span className="hidden sm:inline">{dict.footer.floatingCta}</span>
    </a>
  );
}
