export default function ProjectCard({ project }) {
  return (
    <div className="bg-gray-900 p-6 rounded-xl">
      <h3 className="font-bold text-xl">{project.title}</h3>
      <p className="text-gray-400">{project.tech}</p>
      <p className="mt-2">{project.description}</p>
      <a
        href={project.github}
        className="text-blue-400 mt-3 inline-block"
      >
        GitHub →
      </a>
    </div>
  );
}
