import SectionCard from "@/components/SectionCard";
import type { Experience } from "@/lib/resumeData";

type ExperienceSectionProps = {
  items: Experience[];
};

export default function ExperienceSection({ items }: ExperienceSectionProps) {
  return (
    <SectionCard title="Experience">
      <div className="space-y-6">
        {items.map((item) => (
          <article key={`${item.role}-${item.period}`} className="space-y-3">
            <div>
              <h3 className="text-lg font-semibold text-zinc-900">
                {item.role} · {item.company}
              </h3>
              <p className="text-sm text-zinc-500">{item.period}</p>
            </div>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-zinc-700">
              {item.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </SectionCard>
  );
}
