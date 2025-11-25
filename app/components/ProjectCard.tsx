import Link from "next/link";

type Project = {
  slug: string;
  title: string;
  cover: string;
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projets/${project.slug}`}>
      <div className="w-[330px] h-[460px] overflow-hidden">
        <img
          src={project.cover}
          alt={project.title}
          className="w-full h-full object-cover"
        />
      </div>
    </Link>
  );
}
