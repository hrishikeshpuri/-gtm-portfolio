export interface Qualification {
  id: string;
  institution: string;
  degree: string;
  specialization?: string;
  location: string;
  startDate: string;
  endDate?: string;
  academicStatus: "unconfirmed" | "enrolled" | "completed";
  gpa?: string;
  logoPath?: `/logos/universities/${string}`;
  academicDomain: string;
  icon: "graduation" | "mechanical";
  displayOrder: number;
}

interface AcademicProject {
  id: string;
  title: string;
  date?: string;
  icon: "workflow" | "database" | "mechanical";
}

export const cefrLevels = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
export type CefrLevel = (typeof cefrLevels)[number];
export const cefrLabels: Record<CefrLevel, string> = {
  A1: "Beginner", A2: "Elementary", B1: "Intermediate",
  B2: "Upper intermediate", C1: "Advanced", C2: "Proficient",
};

interface Language {
  name: string;
  level: CefrLevel;
  flag: string;
}

interface Hobby {
  name: string;
  icon: "travel" | "photography" | "music" | "reading" | "fitness" | "gaming" | "football" | "cooking";
  description?: string;
}

export const qualifications: readonly Qualification[] = [
  {
    id: "bsbi",
    institution: "Berlin School of Business & Innovation",
    degree: "MSc Engineering Management",
    location: "Berlin, Germany",
    startDate: "2025-05",
    academicStatus: "unconfirmed",
    logoPath: "/logos/universities/bsbi.png",
    academicDomain: "Engineering & Management",
    icon: "graduation",
    displayOrder: 1,
  },
  {
    id: "nit-arunachal-pradesh",
    institution: "National Institute of Technology, Arunachal Pradesh",
    degree: "Bachelor of Technology",
    specialization: "Mechanical Engineering",
    location: "India",
    startDate: "2015-07",
    endDate: "2019-06",
    academicStatus: "completed",
    gpa: "7.57",
    logoPath: "/logos/universities/nit-arunachal-pradesh.png",
    academicDomain: "Mechanical Engineering",
    icon: "mechanical",
    displayOrder: 2,
  },
];

export const engineeringProjects: readonly AcademicProject[] = [
  { id: "sales-automation", title: "Sales Automation Workflow | Lead Generation & CRM Integration (APAC – IT Services)", date: "2024-09", icon: "workflow" },
  { id: "instagram-leads", title: "Instagram Lead Generation & Qualification Engine", date: "2026-03", icon: "database" },
];

export const collegeProjects: readonly AcademicProject[] = [];

export const languages: readonly Language[] = [
  { name: "Nepali", level: "C2", flag: "/logos/flags/nepal.svg" },
  { name: "English", level: "C1", flag: "/logos/flags/united-kingdom.svg" },
  { name: "German", level: "A2", flag: "/logos/flags/germany.svg" },
];

export const hobbies: readonly Hobby[] = [];
