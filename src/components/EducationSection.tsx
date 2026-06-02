import SectionCard from "@/components/SectionCard";
import type { Education } from "@/lib/resumeData";

type EducationSectionProps = {
  items: Education[];
};

export default function EducationSection({ items }: EducationSectionProps) {
  return (
    <SectionCard title="Education">
      <ul className="space-y-3">
        {items.map((item) => (
          <li
            key={`${item.degree}-${item.university}`}
            className="rounded-xl border border-zinc-200 bg-zinc-50 p-4"
          >
            <p className="font-semibold text-zinc-900">
              {item.degree} {item.major}
            </p>
            <p className="text-sm text-zinc-600">{item.university}</p>
            <p className="text-xs text-zinc-500">{item.period}</p>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}
