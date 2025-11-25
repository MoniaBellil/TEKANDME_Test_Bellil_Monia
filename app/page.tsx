import projects from "./data/projects.json";

import ProjectCard from "./components/ProjectCard";

export default function Home() {
  return (
    <main className="pt-20 pb-40 flex justify-center">
      <div className="w-[1600px] grid grid-cols-4 gap-x-20 gap-y-32">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </main>
  );
}
