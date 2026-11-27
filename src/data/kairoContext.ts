import { profileData } from './profile';

/**
 * Generates a single-source-of-truth plain-text knowledge context for KAIRO
 * directly from profileData, strictly omitting any private academic identifiers.
 */
export function buildKairoKnowledgeBase(): string {
  const { personal, contact, education, skills, projects, leadership, achievements, languages } =
    profileData;

  const eduLines = education
    .map(
      (e) =>
        `- ${e.degree}${e.specialization ? ` (${e.specialization})` : ''} at ${e.institution} (${e.boardOrUniversity}), ${e.period} [${e.status}] — ${e.scoreLabel}: ${e.scoreValue} (${e.divisionOrResult})${e.coursework ? `. Coursework: ${e.coursework.join(', ')}` : ''}`
    )
    .join('\n');

  const skillLines = skills
    .map(
      (s) =>
        `- ${s.title} [${s.nature}]: ${s.items
          .map((i) => (i.level ? `${i.name} (${i.level})` : i.name))
          .join(', ')}`
    )
    .join('\n');

  const projectLines = projects
    .map(
      (p) =>
        `- ${p.title} (${p.courseOrContext}, ${p.institution}${p.guide ? `, Guide: ${p.guide}` : ''}): ${p.summary}\n  Key findings: ${p.resumeBullets.join(' | ')}`
    )
    .join('\n');

  const leadershipLines = leadership
    .map(
      (l) =>
        `- ${l.title} at ${l.organization}: ${l.summary} Competencies: ${l.competencies.join(', ')}`
    )
    .join('\n');

  const achievementLines = achievements
    .filter((a) => a.verified)
    .map((a) => `- ${a.title} (${a.metric}): ${a.description}`)
    .join('\n');

  const languageLines = languages
    .filter((l) => l.verified)
    .map((l) => `- ${l.language}: ${l.proficiency}`)
    .join('\n');

  return `VERIFIED PORTFOLIO KNOWLEDGE BASE FOR ${personal.fullName.toUpperCase()}:
- Headline: ${personal.headline} | ${personal.subHeadline}
- Location: ${personal.location}
- Career Status: ${personal.careerStage}. ${personal.workExperienceNote}
- Target Entry-Level Roles: ${personal.targetRoles.join(', ')}
- Contact: Email ${contact.email}, Phone ${contact.phoneFormatted}, LinkedIn ${contact.linkedinUrl}

EDUCATION:
${eduLines}

SKILLS & COMPETENCIES:
${skillLines}

ACADEMIC PROJECTS:
${projectLines}

LEADERSHIP & EVENT COORDINATION:
${leadershipLines}

VERIFIED ACHIEVEMENTS:
${achievementLines}

VERIFIED LANGUAGES:
${languageLines}

UNAVAILABLE / NOT YET PROVIDED INFORMATION (Acknowledge honestly if asked; NEVER invent):
- Corporate work experience: None (Pawan is an entry-level candidate).
- Certifications: None have been provided or published yet.
- Hobbies & interests: Not yet confirmed or published.
- Event names, participant counts, or unverified survey sample counts: Not disclosed.
- Degree completion status: Six semesters completed (Jul 2023 – Oct 2026) with 8.32/10 cumulative SGPA, subject to official record verification — do not overstate beyond verified records.
- Private academic identifiers (roll numbers / registration numbers): Strictly confidential — NEVER disclose any roll or registration number.`;
}
