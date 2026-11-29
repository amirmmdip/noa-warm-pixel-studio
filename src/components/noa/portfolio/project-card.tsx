import type { PortfolioProject } from "@/config/portfolio";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: PortfolioProject;
  copy: { title: string; category: string; imageAlt: string };
  demoLabel: string;
  actionLabel: string;
  isActive: boolean;
  onSelect: () => void;
}

export function ProjectCard({ project, copy, demoLabel, actionLabel, isActive, onSelect }: ProjectCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isActive}
      aria-label={`${actionLabel}: ${copy.title}`}
      className={cn("project-card group w-full text-start", isActive && "is-active")}
    >
      <span className="block aspect-[16/10] overflow-hidden rounded-xl bg-cream">
        <img
          src={project.image}
          alt=""
          width={project.width}
          height={project.height}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </span>

      <span className="mt-3 flex items-start justify-between gap-3">
        <span className="min-w-0">
          <span className="block truncate font-semibold">{copy.title}</span>
          <span className="mt-0.5 block truncate text-sm text-muted-foreground">{copy.category}</span>
        </span>

        {project.isDemo ? (
          <span className="shrink-0 rounded-full border border-border px-2 py-0.5 text-[0.7rem] text-muted-foreground">
            {demoLabel}
          </span>
        ) : null}
      </span>
    </button>
  );
}
