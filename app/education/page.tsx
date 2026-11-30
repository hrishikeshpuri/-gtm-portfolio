import { BackgroundPage, backgroundMetadata } from "@/components/background-page";
import { AcademicJourney, AcademicProjectList, HobbyGrid, LanguageGrid } from "@/components/education-sections";

const label = "Education & Beyond";
export const metadata = backgroundMetadata("education", label,
  "Discover the academic background, engineering projects, language proficiency and personal interests of Hrishikesh Puri.");

export default function EducationPage() {
  return (
    <BackgroundPage page="education" label={label} eyebrow="THE FOUNDATION BEHIND THE ENGINEER"
      heading="Driven by engineering. Powered by curiosity."
      subtitle="Academic foundations, technical exploration and life beyond the professional world.">
      <AcademicJourney />
      <AcademicProjectList />
      <AcademicProjectList college />
      <LanguageGrid />
      <HobbyGrid />
    </BackgroundPage>
  );
}
