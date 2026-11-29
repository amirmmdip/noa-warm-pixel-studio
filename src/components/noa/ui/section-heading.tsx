import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  className?: string;
  inverse?: boolean;
}

export function SectionHeading({ eyebrow, title, description, className, inverse = false }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p data-reveal className={cn("eyebrow", inverse && "text-charcoal-muted")}>
        {eyebrow}
      </p>

      <h2 data-reveal className="text-title mt-4 font-bold text-balance">
        {title}
      </h2>

      {description ? (
        <p
          data-reveal
          className={cn("mt-5 text-lg leading-loose", inverse ? "text-charcoal-muted" : "text-muted-foreground")}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
