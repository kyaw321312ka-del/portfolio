import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="page-shell project-detail">
      <Link className="back-link" href="/projects">
        <span aria-hidden="true">←</span> All projects
      </Link>
      <header className="page-heading">
        <p className="eyebrow">
          {[project.category, project.year, project.role]
            .filter(Boolean)
            .join(" · ")}
        </p>
        <h1>{project.title}</h1>
        <p className="lead">{project.summary}</p>
      </header>

      <div
        className={`project-art ${
          project.image ? "project-art-image" : `project-art-${project.theme}`
        }`}
      >
        {project.image ? (
          <Image
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 760px) 100vw, 1200px"
            src={project.image}
          />
        ) : (
          <span aria-hidden="true">{project.number}</span>
        )}
      </div>

      <div className="project-detail-grid">
        <section className="prose-section">
          <h2>The project</h2>
          <p>{project.description}</p>
          {project.highlights?.length ? (
            <>
              <h2>Functionality</h2>
              <ul className="text-list">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </>
          ) : null}
        </section>
        <aside className="project-meta">
          <h2>Built with</h2>
          <ul className="tag-list">
            {project.stack.map((item) => (
              <li className="tag" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </article>
  );
}
