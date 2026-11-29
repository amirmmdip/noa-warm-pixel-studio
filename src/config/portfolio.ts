/**
 * Portfolio image registry.
 * Every entry here is a DEMO concept, not a client project.
 * To add a real project: drop its image in src/assets/images/portfolio/,
 * import it below, set `isDemo: false` and add its copy in src/i18n/fa.ts and en.ts.
 */
import demoArchitecture from "@/assets/images/portfolio/demo-architecture.jpg";
import demoCeramics from "@/assets/images/portfolio/demo-ceramics.jpg";
import demoFashion from "@/assets/images/portfolio/demo-fashion.jpg";
import demoFintech from "@/assets/images/portfolio/demo-fintech.jpg";

export type ProjectId = "fashion" | "ceramics" | "fintech" | "architecture";

export interface PortfolioProject {
  id: ProjectId;
  image: string;
  width: number;
  height: number;
  isDemo: boolean;
}

export const portfolioProjects: PortfolioProject[] = [
  { id: "fashion", image: demoFashion, width: 1600, height: 1008, isDemo: true },
  { id: "ceramics", image: demoCeramics, width: 1600, height: 1008, isDemo: true },
  { id: "fintech", image: demoFintech, width: 1600, height: 1008, isDemo: true },
  { id: "architecture", image: demoArchitecture, width: 1600, height: 1008, isDemo: true },
];
