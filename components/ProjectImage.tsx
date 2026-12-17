import Image from "next/image";
import type { Project } from "../lib/content";

type Props = {
  project: Project;
  /** Tailwind aspect utility, e.g. "aspect-[4/3]". */
  aspect?: string;
  sizes?: string;
  priority?: boolean;
  /** Hide the small "placeholder" caption (e.g. on tiny thumbnails). */
  quiet?: boolean;
  /** Tiny thumbnail: placeholder shows only the tinted frame. */
  thumb?: boolean;
  className?: string;
};

/**
 * Shows a project's image, or – where no screenshot exists yet – a designed
 * placeholder tile. Placeholders are flagged with a caption so they are easy
 * to find and swap: set `image` in content/projects.json to a file in /public.
 */
export default function ProjectImage({
  project,
  aspect = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority = false,
  quiet = false,
  thumb = false,
  className = "",
}: Props) {
  const showCaption =
    !quiet && process.env.NEXT_PUBLIC_HIDE_PLACEHOLDER_LABEL !== "true";

  if (project.image) {
    return (
      <div
        className={`relative w-full overflow-hidden ${aspect} ${className}`}
        style={{ background: project.imageBackground ?? project.tone }}
      >
        <Image
          src={project.image}
          alt={`${project.title} – ${project.disciplines.join(", ")}`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-contain"
        />
      </div>
    );
  }

  if (thumb) {
    return (
      <div
        aria-hidden="true"
        className={`relative w-full overflow-hidden ${aspect} ${className}`}
        style={{ background: project.tone }}
      >
        <div className="absolute inset-[8%] border border-ink/15" />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${project.title} – image to come`}
      className={`relative w-full overflow-hidden ${aspect} ${className}`}
      style={{ background: project.tone, containerType: "inline-size" }}
    >
      <div className="absolute inset-[6%] border border-ink/15" />
      <div
        className="absolute inset-0 flex flex-col justify-between p-[10%]"
        style={{ fontSize: "clamp(9px, 3cqw, 15px)" }}
      >
        <span className="uppercase tracking-[0.08em] text-ink/60">
          {project.disciplines.join(" · ")}
        </span>
        <span
          className="font-light leading-[0.95] tracking-tight text-ink"
          style={{ fontSize: "min(11cqw, 72px)" }}
        >
          {project.title}
        </span>
        <span className="flex justify-between uppercase tracking-[0.08em] text-ink/60">
          <span>{project.year}</span>
          {showCaption && <span>Placeholder · swap for 2026 screenshot</span>}
        </span>
      </div>
    </div>
  );
}
