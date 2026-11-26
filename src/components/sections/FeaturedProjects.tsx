import Link from "next/link";
import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/data/projects";

export default function FeaturedProjects() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <section className="section-shell content-section featured-section">
      <div className="section-heading section-heading-row">
        <div>
          <p className="eyebrow">A few things I&apos;ve made</p>
          <h2>Selected projects</h2>
        </div>
        <Link className="text-link" href="/projects">
          View all projects <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="project-grid">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
