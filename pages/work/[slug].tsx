import type { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import Seo from "../../components/Seo";
import ProjectImage from "../../components/ProjectImage";
import { getAdjacent, getProject, projects, Project } from "../../lib/content";

type Props = { project: Project; next: Project };

export default function ProjectPage({ project, next }: Props) {
  const meta: [string, string][] = [
    ["Client / Place", project.place],
    ["Discipline", project.disciplines.join(", ")],
    ["Year", String(project.year)],
  ];

  return (
    <>
      <Seo
        title={`${project.title} — Roundtable`}
        description={project.summary}
        path={`/work/${project.slug}`}
      />
      <article className="page-pad">
        <Link href="/#work" className="text-link label rise inline-block">
          ← Work
        </Link>
        <h1
          className="rise mt-8 text-[clamp(40px,8vw,128px)] font-light leading-[0.98] tracking-[-0.03em]"
          style={{ ["--i" as string]: 1 }}
        >
          {project.title}
        </h1>

        <div
          className="rise mt-12 grid gap-10 md:mt-20 md:grid-cols-12"
          style={{ ["--i" as string]: 2 }}
        >
          <dl className="grid gap-5 md:col-span-4">
            {meta.map(([k, v]) => (
              <div key={k}>
                <dt className="label mb-1">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
            {project.liveUrl && (
              <div>
                <dt className="label mb-1">Live</dt>
                <dd>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                  >
                    {project.liveUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")} ↗
                  </a>
                </dd>
              </div>
            )}
          </dl>
          <p className="text-[clamp(22px,2.4vw,34px)] font-light leading-[1.2] tracking-tight md:col-span-7 md:col-start-6">
            {project.summary}
          </p>
        </div>

        <div className="rise mt-16 md:mt-24" style={{ ["--i" as string]: 3 }}>
          <ProjectImage
            project={project}
            aspect="aspect-[4/3] md:aspect-[16/10]"
            sizes="(min-width: 1600px) 1520px, 100vw"
            priority
          />
        </div>

        <Link
          href={`/work/${next.slug}`}
          className="group mt-20 flex items-baseline justify-between gap-6 border-t border-rule py-8 md:mt-32"
        >
          <span className="label">Next</span>
          <span className="text-[clamp(28px,4vw,56px)] font-light tracking-tight transition-transform duration-300 ease-out group-hover:-translate-x-1">
            {next.title} →
          </span>
        </Link>
      </article>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: projects.map((p) => ({ params: { slug: p.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const project = getProject(String(params?.slug));
  if (!project) return { notFound: true };
  return { props: { project, next: getAdjacent(project.slug).next } };
};
