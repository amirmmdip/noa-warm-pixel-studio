import { cva, type VariantProps } from "class-variance-authority";
import type { AnchorHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const buttonLinkVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap",
    "transition-[transform,background-color,box-shadow] duration-300 ease-out",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    "active:scale-[0.98]",
  ],
  {
    variants: {
      variant: {
        primary: "bg-foreground text-background shadow-soft hover:-translate-y-0.5 hover:shadow-lift",
        secondary: "border border-border bg-card/70 text-foreground hover:bg-card hover:-translate-y-0.5",
        inverse: "bg-background text-foreground hover:-translate-y-0.5",
      },
      size: {
        sm: "h-10 px-5 text-sm",
        md: "h-12 px-7 text-[0.95rem]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & VariantProps<typeof buttonLinkVariants>;

export function ButtonLink({ className, variant, size, ...props }: ButtonLinkProps) {
  return <a className={cn(buttonLinkVariants({ variant, size }), className)} {...props} />;
}
