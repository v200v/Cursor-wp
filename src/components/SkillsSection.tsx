import SectionCard from "@/components/SectionCard";

type SkillsSectionProps = {
  skills: {
    marketing: string[];
    analyticsAndTools: string[];
    leadership: string[];
  };
};

type SkillGroupProps = {
  label: string;
  values: string[];
};

function SkillGroup({ label, values }: SkillGroupProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
        {label}
      </h3>
      <div className="flex flex-wrap gap-2">
        {values.map((item) => (
          <span
            key={item}
            className="rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-700"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <SectionCard title="Skills">
      <div className="space-y-5">
        <SkillGroup label="Marketing" values={skills.marketing} />
        <SkillGroup label="Analytics & tools" values={skills.analyticsAndTools} />
        <SkillGroup label="Leadership" values={skills.leadership} />
      </div>
    </SectionCard>
  );
}
