import { BackgroundPage, backgroundMetadata } from "@/components/background-page";
import { Timeline, TimelineEntry } from "@/components/background-motion";
import { ExperienceCard } from "@/components/experience-card";
import { experiences } from "@/lib/experience";

const label = "Professional Experience";
export const metadata = backgroundMetadata("experience", label,
  "Explore the professional journey of Hrishikesh Puri across GTM engineering, AI automation, sales operations, business intelligence and revenue infrastructure.");

export default function ExperiencePage() {
  const entries = [...experiences].sort((first, second) => first.displayOrder - second.displayOrder);
  const earliestStart = experiences.map(({ startDate }) => startDate).sort()[0];
  const overview = [
    { label: "Organizations", value: String(new Set(experiences.map(({ company }) => company)).size).padStart(2, "0") },
    { label: "Countries", value: String(new Set(experiences.map(({ country }) => country)).size).padStart(2, "0") },
    { label: "Journey began", value: earliestStart?.slice(0, 4) ?? "—" },
  ];

  return (
    <BackgroundPage page="experience" label={label} eyebrow="THE PROFESSIONAL JOURNEY"
      heading="From business strategy to engineered revenue systems."
      subtitle="Exploring the intersection of data, technology, automation and business growth.">
      <dl className="career-overview" aria-label="Career overview">
        {overview.map(({ label, value }) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      <p className="career-overview-note">Country counts reflect company locations.</p>
      <section className="background-section" aria-labelledby="career-heading">
        <h2 id="career-heading">Career timeline</h2>
        <Timeline>
          {entries.map((entry) => <TimelineEntry key={entry.id}><ExperienceCard entry={entry} /></TimelineEntry>)}
        </Timeline>
      </section>
    </BackgroundPage>
  );
}
