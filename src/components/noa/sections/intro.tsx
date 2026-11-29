import { useReveal } from "@/animations/use-reveal";
import { sectionIds } from "@/config/site";
import { useLanguage } from "@/i18n/language-context";

export function Intro() {
  const { dict, locale } = useLanguage();
  const sectionRef = useReveal<HTMLElement>();

  return (
    <section id={sectionIds.intro} ref={sectionRef} className="section-space bg-background">
      <div className="container-noa grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p data-reveal className="eyebrow">
            {dict.intro.eyebrow}
          </p>

          <h2 data-reveal className="text-title-lg mt-5 font-bold text-balance">
            {dict.intro.title}
          </h2>
        </div>

        <div className="lg:col-span-5 lg:col-start-8 lg:pt-14">
          {dict.intro.paragraphs.map((paragraph) => (
            <p key={paragraph} data-reveal className="mb-6 text-lg leading-loose text-muted-foreground">
              {paragraph}
            </p>
          ))}

          <ol className="mt-10 border-t border-border">
            {dict.intro.principles.map((principle, index) => (
              <li
                key={principle.title}
                data-reveal
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 border-b border-border py-6"
              >
                <span className="pt-0.5 text-sm tabular-nums text-muted-foreground">
                  {(index + 1).toLocaleString(locale === "fa" ? "fa-IR" : "en-US", { minimumIntegerDigits: 2 })}
                </span>

                <div className="min-w-0">
                  <h3 className="text-lg font-semibold">{principle.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted-foreground">{principle.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
