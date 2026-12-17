import Link from "next/link";
import { useState } from "react";
import type { Project } from "../lib/content";
import ProjectImage from "./ProjectImage";

/**
 * Typography-led project index. One project per row. On desktop, hovering
 * (or keyboard-focusing) a row reveals a large image; below `lg` each row
 * carries a small thumbnail instead.
 */
export default function WorkIndex({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-8">
      <div className="page-pad">
        <div className="mb-6 flex items-baseline justify-between md:mb-8">
          <h2 id="work-heading" className="label">
            Work
          </h2>
          <span className="label">{String(projects.length).padStart(2, "0")}</span>
        </div>

        <div className="relative">
          {/* Desktop hover preview: sits in the right-hand third. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 top-0 hidden w-1/3 lg:block"
          >
            <div className="sticky top-[22vh]">
              <div className="relative">
                {projects.map((p, i) => (
                  <div
                    key={p.slug}
                    className={`transition-opacity duration-500 ease-out ${
                      i === 0 ? "" : "absolute inset-0"
                    } ${active === p.slug ? "opacity-100" : "opacity-0"}`}
                  >
                    <ProjectImage
                      project={p}
                      aspect="aspect-square"
                      sizes="33vw"
                      quiet
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:w-2/3 lg:pr-10">
            <div className="label hidden grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_3.5rem] gap-6 border-b border-rule pb-3 lg:grid">
              <span>Project</span>
              <span>Client / Place</span>
              <span>Discipline</span>
              <span className="text-right">Year</span>
            </div>

            <ul onMouseLeave={() => setActive(null)}>
              {projects.map((p, i) => (
                <li
                  key={p.slug}
                  className={`rise border-b border-rule transition-opacity duration-300 ${
                    active && active !== p.slug ? "lg:opacity-30" : ""
                  }`}
                  style={{ ["--i" as string]: i + 2 }}
                >
                  <Link
                    href={`/work/${p.slug}`}
                    onMouseEnter={() => setActive(p.slug)}
                    onFocus={() => setActive(p.slug)}
                    onBlur={() => setActive(null)}
                    className="group flex items-center gap-5 py-5 lg:grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_3.5rem] lg:items-baseline lg:gap-6 lg:py-6"
                  >
                    <span className="w-[88px] shrink-0 lg:hidden">
                      <ProjectImage
                        project={p}
                        aspect="aspect-[4/3]"
                        sizes="88px"
                        quiet
                        thumb
                      />
                    </span>
                    <span className="min-w-0 flex-1 lg:contents">
                      <span className="block text-[26px] font-light leading-tight tracking-tight transition-transform duration-300 ease-out group-hover:translate-x-1 md:text-[30px] lg:text-[clamp(26px,2.4vw,40px)]">
                        {p.title}
                      </span>
                      <span className="mt-1 block text-mute lg:mt-0 lg:text-ink">
                        {p.place}
                        <span className="lg:hidden">
                          {" · "}
                          {p.disciplines.join(", ")}
                          {" · "}
                          {p.year}
                        </span>
                      </span>
                      <span className="hidden lg:block">
                        {p.disciplines.join(", ")}
                      </span>
                      <span className="hidden text-right tabular-nums lg:block">
                        {p.year}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
