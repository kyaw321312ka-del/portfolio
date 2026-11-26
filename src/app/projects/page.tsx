import type { Metadata } from "next";
import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected projects and experiments by Kyaw Zayar Min.",
};

export default function ProjectsPage() {
  return (
    <div className="page-shell">
      <header className="page-heading">
        <p className="eyebrow">Selected work</p>
        <h1>Projects</h1>
        <p className="lead">
          A collection of work, experiments, and ideas brought to life.
        </p>
      </header>

      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
