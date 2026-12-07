import { verifiedProfile } from './verifiedProfile';

export interface EducationItem {
  id: string;
  institution: string;
  location?: string;
  degree: string;
  specialization?: string;
  boardOrUniversity: string;
  mode?: string;
  period: string;
  status: string;
  scoreLabel: string;
  scoreValue: string;
  numericScore?: number;
  scoreSuffix?: string;
  divisionOrResult: string;
  highlights: string[];
  coursework?: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
  numericValue?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  context?: string;
}

export interface ProjectTable {
  id: string;
  title: string;
  subtitle: string;
  headers: string[];
  rows: (string | number)[][];
}

export interface ProjectChartGroup {
  id: string;
  title: string;
  subtitle: string;
  items: { label: string; value: number; maxScale: number; unit: string; note?: string }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  courseOrContext: string;
  institution: string;
  guide?: string;
  objective: string;
  framework: string;
  researchApproach: string;
  summary: string;
  keyObservations: string[];
  businessImplications: string[];
  methodology: string[];
  topics: string[];
  metrics: ProjectMetric[];
  tables?: ProjectTable[];
  charts?: ProjectChartGroup[];
  resumeBullets: string[];
  verificationNote?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  nature: 'Practical Proficiency' | 'Academic Foundation' | 'Applied Coursework' | 'Core Strengths';
  description: string;
  items: { name: string; level?: string }[];
}

export interface CoordinationStage {
  step: string;
  title: string;
  detail: string;
}

export interface LeadershipItem {
  id: string;
  title: string;
  organization: string;
  mode: string;
  summary: string;
  workflowStages: CoordinationStage[];
  competencies: string[];
  resumeBullets: string[];
}

export interface CertificateItem {
  id: string;
  name: string;
  issuer: string;
  completionDate?: string;
  credentialUrl?: string;
  verified: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  context: string;
  metric: string;
  numericValue?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  description: string;
  verified: boolean;
}

export interface LanguageItem {
  language: string;
  proficiency: string;
  levelRatio: number;
  verified: boolean;
}

export interface HobbyItem {
  name: string;
  category: string;
  verified: boolean;
}

export interface ChecklistItem {
  field: string;
  section: string;
  status: 'verified' | 'pending_user_input' | 'needs_clarification';
  note: string;
}

export interface ProfileData {
  personal: {
    fullName: string;
    shortName: string;
    headline: string;
    resumeHeadline: string;
    subHeadline: string;
    positioningBadge: string;
    careerStage: string;
    location: string;
    portraitPath: string;
    heroSummary: string;
    aboutParagraphs: string[];
    resumeSummary: string;
    targetRoles: string[];
    workExperienceNote: string;
  };
  contact: {
    email: string;
    phone: string;
    phoneFormatted: string;
    phoneUri: string;
    location: string;
    linkedinUrl: string;
    linkedinHandle: string;
    githubUrl: string | null;
    portfolioUrl: string | null;
    resumePdfPath: string;
    resumeDocxPath: string;
  };
  education: EducationItem[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  leadership: LeadershipItem[];
  universityLeadership: {
    sectionTitle: string;
    overview: string;
    metrics: { label: string; value: string; context: string }[];
    talentIdentification: string[];
    operationsManagement: string[];
    campaigns: {
      id: string;
      brand: string;
      label: string;
      role: string;
      teamSize: string;
      summary: string;
      focusAreas: string[];
    }[];
    resumeBullets: string[];
  };
  certifications: CertificateItem[];
  achievements: AchievementItem[];
  hobbies: HobbyItem[];
  languages: LanguageItem[];
  completenessChecklist: ChecklistItem[];
}

const bba = verifiedProfile.educationAndTimeline.higherEducation;
const schools = verifiedProfile.educationAndTimeline.schoolRecords;

export const profileData: ProfileData = {
  personal: {
    fullName: verifiedProfile.identity.fullName,
    shortName: verifiedProfile.identity.shortName,
    headline: verifiedProfile.identity.headline,
    resumeHeadline: verifiedProfile.identity.resumeHeadline,
    subHeadline: verifiedProfile.identity.subHeadline,
    positioningBadge: verifiedProfile.identity.positioningBadge,
    careerStage: verifiedProfile.identity.careerStage,
    location: verifiedProfile.identity.location,
    portraitPath: verifiedProfile.identity.portraitPath,
    heroSummary: verifiedProfile.identity.heroSummary,
    aboutParagraphs: [...verifiedProfile.identity.aboutParagraphs],
    resumeSummary: verifiedProfile.identity.resumeSummary,
    targetRoles: [...verifiedProfile.experienceAndEmployment.targetRoles],
    workExperienceNote: verifiedProfile.experienceAndEmployment.workExperienceNote
  },
  contact: { ...verifiedProfile.contactAndPortfolio },
  education: [
    {
      id: bba.id,
      institution: bba.institution,
      location: bba.location,
      degree: bba.degree,
      specialization: bba.specialization,
      boardOrUniversity: bba.boardOrUniversity,
      mode: bba.mode,
      period: bba.period,
      status: bba.status,
      scoreLabel: bba.scoreLabel,
      scoreValue: bba.scoreValue,
      numericScore: bba.numericScore,
      scoreSuffix: bba.scoreSuffix,
      divisionOrResult: bba.divisionOrResult,
      highlights: [...bba.highlights],
      coursework: [...bba.coursework]
    },
    ...schools.map((s) => ({
      id: s.id,
      institution: s.institution,
      location: s.location,
      degree: s.degree,
      specialization: s.specialization,
      boardOrUniversity: s.boardOrUniversity,
      period: s.period,
      status: s.status,
      scoreLabel: s.scoreLabel,
      scoreValue: s.scoreValue,
      numericScore: s.numericScore,
      scoreSuffix: s.scoreSuffix,
      divisionOrResult: s.divisionOrResult,
      highlights: [...s.highlights]
    }))
  ],
  skills: verifiedProfile.skills.map((cat) => ({
    id: cat.id,
    title: cat.title,
    nature: cat.nature,
    description: cat.description,
    items: cat.items.map((i) => ({ ...i }))
  })),
  projects: verifiedProfile.academicProjects.map((p) => ({
    id: p.id,
    title: p.title,
    shortTitle: p.shortTitle,
    category: p.category,
    courseOrContext: p.courseOrContext,
    institution: p.institution,
    guide: 'guide' in p ? p.guide : undefined,
    objective: p.objective,
    framework: p.framework,
    researchApproach: p.researchApproach,
    summary: p.summary,
    keyObservations: [...p.keyObservations],
    businessImplications: [...p.businessImplications],
    methodology: [...p.methodology],
    topics: [...p.topics],
    metrics: p.metrics.map((m) => ({ ...m })),
    tables: p.tables?.map((t) => ({
      ...t,
      headers: [...t.headers],
      rows: t.rows.map((r) => [...r])
    })),
    charts: p.charts?.map((c) => ({
      ...c,
      items: c.items.map((item) => ({ ...item }))
    })),
    resumeBullets: [...p.resumeBullets],
    verificationNote: p.verificationNote
  })),
  leadership: verifiedProfile.coordinationActivities.map((l) => ({
    id: l.id,
    title: l.title,
    organization: l.organization,
    mode: l.mode,
    summary: l.summary,
    workflowStages: l.workflowStages.map((w) => ({ ...w })),
    competencies: [...l.competencies],
    resumeBullets: [...l.resumeBullets]
  })),
  universityLeadership: {
    sectionTitle: verifiedProfile.universityLeadership.sectionTitle,
    overview: verifiedProfile.universityLeadership.overview,
    metrics: verifiedProfile.universityLeadership.metrics.map((m) => ({ ...m })),
    talentIdentification: [...verifiedProfile.universityLeadership.talentIdentification],
    operationsManagement: [...verifiedProfile.universityLeadership.operationsManagement],
    campaigns: verifiedProfile.universityLeadership.campaigns.map((c) => ({
      ...c,
      focusAreas: [...c.focusAreas]
    })),
    resumeBullets: [...verifiedProfile.universityLeadership.resumeBullets]
  },
  certifications: [...verifiedProfile.certifications],
  achievements: verifiedProfile.achievements.map((a) => ({
    ...a,
    numericValue: 'numericValue' in a ? (a as AchievementItem).numericValue : undefined,
    decimals: 'decimals' in a ? (a as AchievementItem).decimals : undefined,
    prefix: 'prefix' in a ? (a as AchievementItem).prefix : undefined,
    suffix: 'suffix' in a ? (a as AchievementItem).suffix : undefined
  })),
  hobbies: [...verifiedProfile.hobbies],
  languages: verifiedProfile.languages.map((l) => ({ ...l })),
  completenessChecklist: verifiedProfile.completenessChecklist.map((c) => ({ ...c }))
};
