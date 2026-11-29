import { cn } from "@/lib/utils";

/** NOA wordmark: a soft-edged mark followed by the name, always set left-to-right. */
export function NoaLogo({ className }: { className?: string }) {
  return (
    <span dir="ltr" className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
        <rect width="32" height="32" rx="9" className="fill-foreground" />
        <circle cx="16" cy="16" r="6.5" className="fill-none stroke-background" strokeWidth="2.6" />
        <circle cx="16" cy="16" r="1.8" className="fill-background" />
      </svg>
      <span className="text-[1.05rem] font-bold tracking-[0.18em]">NOA</span>
    </span>
  );
}
