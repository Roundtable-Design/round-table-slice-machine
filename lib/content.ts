import projectsJson from "../content/projects.json";
import siteJson from "../content/site.json";

export type Project = {
  slug: string;
  title: string;
  /** Client location or partner, shown in the "Client / Place" column. */
  place: string;
  disciplines: string[];
  year: number;
  /** One or two sentences of context. */
  summary: string;
  liveUrl: string | null;
  /** Path under /public. `null` renders a designed placeholder. */
  image: string | null;
  imageBackground?: string;
  /** Background tone for the placeholder tile. */
  tone: string;
  /** Fields still awaiting confirmation from Louis (not rendered). */
  draftFields?: string[];
};

export const projects: Project[] = projectsJson as Project[];
export const siteContent = siteJson;

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacent(slug: string): { prev: Project; next: Project } {
  const i = projects.findIndex((p) => p.slug === slug);
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  };
}
