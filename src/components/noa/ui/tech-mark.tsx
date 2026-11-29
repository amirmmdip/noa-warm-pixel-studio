export type TechId = "next" | "react" | "javascript" | "tailwind" | "gsap" | "node";

/** Minimal line marks that hint at each technology without copying brand artwork. */
export function TechMark({ id }: { id: TechId }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className="size-10 text-charcoal-foreground transition-transform duration-500 group-hover:-translate-y-1"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {renderMark(id)}
    </svg>
  );
}

function renderMark(id: TechId) {
  switch (id) {
    case "next":
      return (
        <>
          <circle cx="20" cy="20" r="15" />
          <path d="M15 26V14l11 14M25 14v8" />
        </>
      );
    case "react":
      return (
        <>
          <ellipse cx="20" cy="20" rx="15" ry="6" />
          <ellipse cx="20" cy="20" rx="15" ry="6" transform="rotate(60 20 20)" />
          <ellipse cx="20" cy="20" rx="15" ry="6" transform="rotate(120 20 20)" />
          <circle cx="20" cy="20" r="1.8" fill="currentColor" />
        </>
      );
    case "javascript":
      return (
        <>
          <rect x="6" y="6" width="28" height="28" rx="5" />
          <path d="M18 17v8a3 3 0 0 1-5 2M29 18a3 3 0 0 0-5 1c0 3 6 2 6 5a3 3 0 0 1-6 1" />
        </>
      );
    case "tailwind":
      return <path d="M8 18c2-5 5-7 9-6 3 1 4 4 7 4s5-1 8-4c-2 5-5 7-9 6-3-1-4-4-7-4s-5 1-8 4Zm0 9c2-5 5-7 9-6 3 1 4 4 7 4s5-1 8-4c-2 5-5 7-9 6-3-1-4-4-7-4s-5 1-8 4Z" />;
    case "gsap":
      return <path d="M6 28c6 0 8-16 14-16s8 16 14 16" />;
    case "node":
      return (
        <>
          <path d="M20 5 33 12.5v15L20 35 7 27.5v-15Z" />
          <path d="M20 14v12M15 17v6l5 3 5-3v-6l-5-3Z" />
        </>
      );
  }
}
