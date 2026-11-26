import type { Metadata } from "next";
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

      <div className={`project-art project-art-${project.theme}`}>
        <span aria-hidden="true">{project.number}</span>
      </div>

      <div className="project-detail-grid">
        <section className="prose-section">
          <h2>The project</h2>
          <p>{project.description}</p>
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
