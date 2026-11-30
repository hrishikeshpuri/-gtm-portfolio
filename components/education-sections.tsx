import Image from "next/image";
import { BookOpen, Camera, ChefHat, Cog, Database, Dumbbell, Gamepad2, Goal, GraduationCap, Music, Plane, Workflow } from "lucide-react";
import { DateRange, Location, Month, OrganizationLogo } from "@/components/background-details";
import { LanguageProficiencyRing } from "@/components/background-motion";
import { Reveal } from "@/components/reveal";
import { cefrLabels, cefrLevels, collegeProjects, engineeringProjects, hobbies, languages, qualifications } from "@/lib/education";

const qualificationIcons = { graduation: GraduationCap, mechanical: Cog };
const projectIcons = { workflow: Workflow, database: Database, mechanical: Cog };
const hobbyIcons = {
  travel: Plane, photography: Camera, music: Music, reading: BookOpen,
  fitness: Dumbbell, gaming: Gamepad2, football: Goal, cooking: ChefHat,
};

export function AcademicJourney() {
  if (!qualifications.length) return null;
  const ordered = [...qualifications].sort((first, second) => first.displayOrder - second.displayOrder);

  return (
    <section className="background-section" aria-labelledby="academic-heading">
      <h2 id="academic-heading">Academic Journey</h2>
      <div className="academic-grid">
        {ordered.map((qualification) => {
          const Icon = qualificationIcons[qualification.icon];
          const status = qualification.academicStatus;
          return (
            <Reveal key={qualification.id}>
              <article className="card academic-card">
                <header className="background-card-header">
                  <OrganizationLogo name={qualification.institution} path={qualification.logoPath} university />
                  <div className="background-card-title">
                    <p className="background-kicker">{qualification.institution}</p>
                    <h3>{qualification.degree}</h3>
                  </div>
                </header>
                <div className="academic-domain">
                  <Icon size={17} aria-hidden="true" />{qualification.specialization ?? qualification.academicDomain}
                </div>
                <div className="academic-details">
                  <span className="background-date">
                    <DateRange start={qualification.startDate}
                      end={status === "completed" ? qualification.endDate : undefined} ongoing={status === "enrolled"} />
                  </span>
                  <Location>{qualification.location}</Location>
                </div>
                {(status !== "unconfirmed" || qualification.gpa) && (
                  <ul className="project-pills" aria-label="Academic highlights">
                    {status === "completed" && <li>Completed</li>}
                    {status === "enrolled" && <li>Currently enrolled</li>}
                    {qualification.gpa && <li>GPA <strong>{qualification.gpa}</strong></li>}
                  </ul>
                )}
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export function AcademicProjectList({ college = false }: { college?: boolean }) {
  const projects = college ? collegeProjects : engineeringProjects;
  if (!projects.length) return null;
  const headingId = college ? "college-heading" : "engineering-heading";

  return (
    <section className="background-section" aria-labelledby={headingId}>
      <h2 id={headingId}>{college ? "College Projects" : "Engineering Projects"}</h2>
      <ul className="academic-projects">
        {projects.map(({ id, title, date, icon }) => {
          const Icon = projectIcons[icon];
          return (
            <li className="card academic-project" key={id}>
              <span className="background-small-icon"><Icon size={19} aria-hidden="true" /></span>
              <h3>{title}</h3>
              {date && <span className="background-date"><Month value={date} /></span>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function LanguageGrid() {
  if (!languages.length) return null;

  return (
    <section className="background-section" aria-labelledby="languages-heading">
      <h2 id="languages-heading">Languages</h2>
      <ul className="language-grid">
        {languages.map(({ name, flag, level }) => (
          <li className="card language-card" key={name}>
            <div>
              <Image src={flag} width={23} height={16} className="language-flag" alt="" unoptimized />
              <h3>{name}</h3>
              <p><span className="sr-only">CEFR {level}, </span>{cefrLabels[level]}</p>
            </div>
            <LanguageProficiencyRing level={level} />
          </li>
        ))}
      </ul>
      <p className="language-scale">CEFR framework <span>{cefrLevels.join(" · ")}</span></p>
    </section>
  );
}

export function HobbyGrid() {
  if (!hobbies.length) return null;

  return (
    <section className="background-section" aria-labelledby="hobbies-heading">
      <p className="eyebrow">LIFE BEYOND THE SCREEN</p>
      <h2 id="hobbies-heading">Beyond Engineering.</h2>
      <ul className="language-grid">
        {hobbies.map(({ name, icon, description }) => {
          const Icon = hobbyIcons[icon];
          return (
            <li className="card hobby-card" key={name}>
              <span className="background-small-icon"><Icon size={20} aria-hidden="true" /></span>
              <h3>{name}</h3>
              {description && <p>{description}</p>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
