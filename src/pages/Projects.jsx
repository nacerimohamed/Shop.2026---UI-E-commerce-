import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  return (
    <section className="p-40  grid md:grid-cols-2 gap-4">
      {projects.map((p, i) => (
        <ProjectCard key={i} project={p} />
      ))}
    </section>
  );
}
