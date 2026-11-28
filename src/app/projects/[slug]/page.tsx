import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import ProjectGallery from "@/components/ui/ProjectGallery";
import { cn } from "@/lib/utils";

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

async function ProjectContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const detailImage =
    project.image ?? (project.gallery?.length ? undefined : project.cardImage);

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

      <div className="project-overview">
        <div>
          <span>Project type</span>
          <strong>{project.category}</strong>
        </div>
        {project.role ? (
          <div>
            <span>My role</span>
            <strong>{project.role}</strong>
          </div>
        ) : null}
        <div>
          <span>Technologies</span>
          <strong>{project.stack.slice(0, 4).join(" · ")}</strong>
        </div>
      </div>

      {detailImage || !project.gallery?.length ? (
        <div
          className={cn(
            "project-art",
            detailImage ? "project-art-image" : `project-art-${project.theme}`,
            detailImage &&
              project.cardImageFit === "contain" &&
              "project-art-image-contain",
            detailImage &&
              project.category === "Mobile application" &&
              "project-art-mobile",
          )}
        >
          {detailImage ? (
            <Image
              alt={`${project.title} preview`}
              fill
              sizes="(max-width: 760px) 100vw, 1200px"
              src={detailImage}
              style={{ objectFit: project.cardImageFit ?? "cover" }}
            />
          ) : (
            <span aria-hidden="true">{project.number}</span>
          )}
        </div>
      ) : null}

      {project.gallery?.length ? <ProjectGallery images={project.gallery} /> : null}

      <div className="project-detail-grid">
        <section className="prose-section">
          <div className="project-description">
            <p className="eyebrow">Overview</p>
            <h2>The project</h2>
            <p>{project.description}</p>
          </div>
          {project.highlights?.length ? (
            <div className="project-functionality">
              <p className="eyebrow">Key capabilities</p>
              <h2>Functionality</h2>
              <ul className="functionality-grid">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>
                    <span aria-hidden="true">✓</span>
                    <p>{highlight}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
        <aside className="project-meta">
          <p className="eyebrow">Technology</p>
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

function ProjectLoading() {
  return (
    <div className="page-shell project-detail" aria-busy="true">
      <p className="eyebrow">Loading project</p>
    </div>
  );
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={<ProjectLoading />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}
