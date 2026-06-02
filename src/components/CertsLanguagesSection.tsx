import SectionCard from "@/components/SectionCard";

type CertsLanguagesSectionProps = {
  certifications: string[];
  languages: string[];
};

export default function CertsLanguagesSection({
  certifications,
  languages,
}: CertsLanguagesSectionProps) {
  return (
    <SectionCard title="Certifications & Languages">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500">
            Certifications
          </h3>
          <ul className="list-disc space-y-2 pl-5 text-sm text-zinc-700">
            {certifications.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500">
            Languages
          </h3>
          <ul className="list-disc space-y-2 pl-5 text-sm text-zinc-700">
            {languages.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </SectionCard>
  );
}
