import Image from "next/image";
import { ArrowRight, Workflow } from "lucide-react";
import { DateRange, Location, OrganizationLogo } from "@/components/background-details";
import { AchievementCounter, ContributionPanel } from "@/components/background-motion";
import { ProjectTechnologyPills } from "@/components/project-technology-pills";
import type { Experience } from "@/lib/experience";
import { technologyRegistry } from "@/lib/technologies";

export function ExperienceCard({ entry }: { entry: Experience }) {
  return (
    <article className="card career-card" aria-labelledby={entry.id}>
      <header className="background-card-header">
        <OrganizationLogo name={entry.company} path={entry.logoPath} />
        <div className="background-card-title">
          <p className="background-kicker">{entry.company}</p>
          <h3 id={entry.id}>{entry.role}</h3>
          <p className="background-category">{entry.employmentType ?? entry.domain}</p>
        </div>
        <div className="background-card-meta">
          <span className="background-date">
            <DateRange start={entry.startDate} end={entry.endDate} ongoing={entry.employmentStatus === "current"} />
          </span>
          <Location>{entry.location}</Location>
        </div>
      </header>
      <p className="career-summary">{entry.summary}</p>
      {!!entry.achievements?.length && (
        <div className="career-achievements">
          {entry.achievementScope && <p>{entry.achievementScope}</p>}
          <dl>
            {entry.achievements.map(({ value, suffix, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd><AchievementCounter value={value} suffix={suffix} /></dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      {!!entry.workflow?.length && (
        <ol className="career-workflow" aria-label="Market intelligence workflow">
          {entry.workflow.map((id, index) => {
            const { name, logoPath } = technologyRegistry[id];
            return (
              <li key={id}>
                {index > 0 && <ArrowRight className="career-workflow-arrow" size={14} aria-hidden="true" />}
                <span>
                  {logoPath ? <Image src={logoPath} alt="" width={16} height={16} unoptimized /> : <Workflow size={16} aria-hidden="true" />}
                  {name}
                </span>
              </li>
            );
          })}
        </ol>
      )}
      <div className="career-tags">
        {entry.technologyIds.length > 0 && <ProjectTechnologyPills ids={entry.technologyIds} />}
        {!!entry.expertiseTags?.length && (
          <ul className="project-pills" aria-label="Expertise">
            {entry.expertiseTags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        )}
      </div>
      <ContributionPanel company={entry.company}>{entry.contributionHighlights}</ContributionPanel>
    </article>
  );
}
