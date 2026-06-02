import Image from "next/image";
import SectionCard from "@/components/SectionCard";
import type { ProjectCard } from "@/lib/resumeData";

type ProjectsGridProps = {
  projects: ProjectCard[];
};

export default function ProjectsGrid({ projects }: ProjectsGridProps) {
  return (
    <SectionCard title="Projects">
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50"
          >
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="space-y-1 p-4">
              <h3 className="font-semibold text-zinc-900">{project.title}</h3>
              <p className="text-sm text-zinc-600">{project.subtitle}</p>
            </div>
          </article>
        ))}
      </div>
    </SectionCard>
  );
}
