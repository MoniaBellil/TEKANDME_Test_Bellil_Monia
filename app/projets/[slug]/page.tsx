import projects from "../../data/projects.json";
import Link from "next/link";

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {

  const { slug } = await params;  

  console.log("PARAMS =", slug);
  console.log("FOUND =", projects.find(p => p.slug === slug));

  const index = projects.findIndex(p => p.slug === slug);
  const project = projects[index];

  if (!project) return <main>Projet introuvable</main>;

  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="pt-32 pb-40 w-full flex flex-col items-center">

      <div className="w-[1600px] flex justify-between mb-12">
        {project.images.map((img, i) => (
          <img key={i} src={img} className="w-[500px] h-[650px] object-cover" />
        ))}
      </div>

    
      <div className="w-[1600px] text-left mb-24">
        <p className="text-[15px] leading-relaxed text-[#444] mb-4">
          {project.description}
          <span className="underline cursor-pointer ml-1">Lire plus +</span>
        </p>
        <p className="italic text-[14px] text-gray-700">{project.city}</p>
      </div>

     
      <div className="w-[1600px] flex justify-between items-center mt-10">
        <Link href={`/projets/${previous.slug}`}>
          <span className="text-5xl cursor-pointer hover:opacity-50">←</span>
        </Link>

        <span className="text-[13px] tracking-[0.2em] text-gray-700">
          {next.title.toUpperCase()}
        </span>

        <Link href={`/projets/${next.slug}`}>
          <span className="text-5xl cursor-pointer hover:opacity-50">→</span>
        </Link>
      </div>

      <div className="mt-10 text-sm tracking-widest text-gray-500">
        {index + 1} / {projects.length}
      </div>

    </main>
  );
}
