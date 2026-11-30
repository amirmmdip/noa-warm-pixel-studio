import { createFileRoute } from "@tanstack/react-router";

import heroImage from "@/assets/images/hero/hero-devices.jpg";
import { FloatingContact } from "@/components/noa/layout/floating-contact";
import { SiteFooter } from "@/components/noa/layout/site-footer";
import { SiteHeader } from "@/components/noa/layout/site-header";
import { Contact } from "@/components/noa/sections/contact";
import { Growth } from "@/components/noa/sections/growth";
import { Hero } from "@/components/noa/sections/hero";
import { Intro } from "@/components/noa/sections/intro";
import { Portfolio } from "@/components/noa/sections/portfolio";
import { Process } from "@/components/noa/sections/process";
import { Services } from "@/components/noa/sections/services";
import { TechStack } from "@/components/noa/sections/tech-stack";
import { siteConfig } from "@/config/site";
import { defaultDictionary, LanguageProvider, useLanguage } from "@/i18n/language-context";

const { title, description } = defaultDictionary.meta;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "fa_IR" },
      { property: "og:locale:alternate", content: "en_US" },
      { property: "og:url", content: siteConfig.url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [
      { rel: "canonical", href: `${siteConfig.url}/` },
      { rel: "preload", as: "image", href: heroImage, fetchPriority: "high" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <LanguageProvider>
      <LandingPage />
    </LanguageProvider>
  );
}

function LandingPage() {
  const { dir, locale } = useLanguage();

  return (
    <div dir={dir} lang={locale} className="font-primary">
      <SiteHeader />

      <main>
        <Hero />
        <Intro />
        <Services />
        <Portfolio />
        <Growth />
        <Process />
        <TechStack />
        <Contact />
      </main>

      <SiteFooter />
      <FloatingContact />
    </div>
  );
}
