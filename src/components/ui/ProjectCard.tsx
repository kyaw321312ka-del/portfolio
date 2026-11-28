import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <Link
        className={cn(
          "project-art",
          project.image ? "project-art-image" : `project-art-${project.theme}`,
        )}
        href={`/projects/${project.slug}`}
        aria-label={`View ${project.title} project`}
      >
        {project.image ? (
          <Image
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 760px) 100vw, 400px"
            src={project.image}
          />
        ) : (
          <>
            <span aria-hidden="true">{project.number}</span>
            <span className="art-caption" aria-hidden="true">
              {project.category}
            </span>
          </>
        )}
      </Link>
      <div className="project-card-copy">
        <div>
          <p className="project-category">
            {project.category}
            {project.year ? <><span aria-hidden="true"> · </span>{project.year}</> : null}
          </p>
          <h3>
            <Link href={`/projects/${project.slug}`}>{project.title}</Link>
          </h3>
          <p className="muted">{project.summary}</p>
        </div>
        <Link
          className="round-link"
          href={`/projects/${project.slug}`}
          aria-label={`Read about ${project.title}`}
        >
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
