import CertsLanguagesSection from "@/components/CertsLanguagesSection";
import EducationSection from "@/components/EducationSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsGrid from "@/components/ProjectsGrid";
import SiteHeader from "@/components/SiteHeader";
import SkillsSection from "@/components/SkillsSection";
import { resumeData } from "@/lib/resumeData";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-100 py-10 text-zinc-900">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 md:px-6">
        <SiteHeader
          name={resumeData.name}
          role={resumeData.role}
          company={resumeData.company}
          email={resumeData.email}
          summary={resumeData.summary}
        />
        <ExperienceSection items={resumeData.experience} />
        <SkillsSection skills={resumeData.skills} />
        <EducationSection items={resumeData.education} />
        <CertsLanguagesSection
          certifications={resumeData.certifications}
          languages={resumeData.languages}
        />
        <ProjectsGrid projects={resumeData.projects} />
      </main>
    </div>
  );
}
