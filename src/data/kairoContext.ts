import { verifiedProfile } from './verifiedProfile';

/**
 * Generates an authoritative plain-text knowledge context for KAIRO directly from
 * verifiedProfile, avoiding administrative audit disclaimers in public language while
 * strictly enforcing timeline accuracy, SGPA/CGPA distinction, and confidentiality rules.
 */
export function buildKairoKnowledgeBase(): string {
  const {
    _auditDate,
    identity,
    educationAndTimeline,
    skills,
    academicProjects,
    coordinationActivities,
    certifications,
    experienceAndEmployment,
    achievements,
    languages,
    contactAndPortfolio
  } = verifiedProfile;

  const bba = educationAndTimeline.higherEducation;
  const schools = educationAndTimeline.schoolRecords;

  const eduLines = [
    `- ${bba.degree} — ${bba.specialization} (${bba.mode}) at ${bba.institution} (${bba.boardOrUniversity}), Period: ${bba.period} [Coursework completed ${bba.programCompletionDate}; six semesters]. Score: ${bba.scoreLabel} ${bba.scoreValue}. Note: ${bba.internalScoreNote} Coursework covered: ${bba.coursework.join(', ')}.`,
    ...schools.map(
      (s) =>
        `- ${s.degree} (${s.specialization}) at ${s.institution}, ${s.boardOrUniversity}, Period: ${s.period} (Passed ${s.passingYear}) — ${s.scoreLabel}: ${s.scoreValue} (${s.divisionOrResult}). ${s.highlights.join(' ')}`
    )
  ].join('\n');

  const skillLines = skills
    .map(
      (s) =>
        `- ${s.title} [${s.nature}]: ${s.items
          .map((i) => ('level' in i && i.level ? `${i.name} (${i.level})` : i.name))
          .join(', ')}`
    )
    .join('\n');

  const projectLines = academicProjects
    .map(
      (p) =>
        `- ${p.title} (${p.nature}, ${p.courseOrContext}, ${p.institution}${'guide' in p && p.guide ? `, Faculty Guide: ${p.guide}` : ''}): ${p.summary}\n  Key findings: ${p.resumeBullets.join(' | ')}`
    )
    .join('\n');

  const coordLines = coordinationActivities
    .map(
      (l) =>
        `- ${l.title} at ${l.organization} (${l.mode}, NOT formal employment): ${l.summary} Competencies: ${l.competencies.join(', ')}`
    )
    .join('\n');

  const highlightLines = achievements
    .map((a) => `- ${a.title} (${a.metric}): ${a.description}`)
    .join('\n');

  const languageLines = languages.map((l) => `- ${l.language}: ${l.proficiency}`).join('\n');

  const certLines =
    certifications.length > 0
      ? certifications.map((c) => `- ${c.name} (${c.issuer})`).join('\n')
      : '- No external professional certifications are currently listed in his portfolio.';

  return `CURRENT REFERENCE DATE: ${_auditDate} (November 2026)

AUTHORITATIVE PORTFOLIO KNOWLEDGE FOR ${identity.fullName.toUpperCase()}:
- Role Summary: ${identity.headline} | ${identity.subHeadline}
- Career Status: ${identity.careerStage}
- Location: ${identity.location}
- Employment & Work Experience: ${experienceAndEmployment.workExperienceNote} Has corporate jobs: NO. Has internships: NO.
- Career Interests & Target Roles: ${experienceAndEmployment.targetRoles.join(', ')}
- Contact & Links: Email ${contactAndPortfolio.email}, Phone ${contactAndPortfolio.phoneFormatted}, LinkedIn ${contactAndPortfolio.linkedinUrl}, GitHub ${contactAndPortfolio.githubUrl}, Live Portfolio ${contactAndPortfolio.portfolioUrl}

EDUCATION & ACADEMIC TIMELINE:
${eduLines}

SKILLS & COMPETENCIES:
${skillLines}

ACADEMIC PROJECTS (Coursework — NOT Corporate Employment):
${projectLines}

UNIVERSITY EVENT COORDINATION & ACTIVITIES (Co-Curricular — NOT Formal Employment):
${coordLines}

ACADEMIC & RESEARCH HIGHLIGHTS:
${highlightLines}

CERTIFICATIONS:
${certLines}

LANGUAGES:
${languageLines}

BOUNDARIES & HONESTY RULES (Do NOT invent missing data):
- Tense rule: Pawan COMPLETED his six-semester BBA coursework between July 2023 and October 2026. NEVER say he is "currently pursuing", "presently studying", or "awaiting October 2026 graduation" as if it were still future.
- Degree award vs course completion: Coursework completion in October 2026 is established; if asked specifically for formal convocation date or official university degree certificate issuance date, state honestly that those official award dates are not listed in the portfolio records.
- Score terminology: Always state 8.32 / 10 as his calculated cumulative SGPA across six semesters; do NOT call it CGPA.
- Projects & coordination: Always clarify they were university academic work and co-curricular support—never corporate jobs or paid client consulting.
- Missing facts: He has no prior corporate jobs or internships, no listed external certifications, and no listed personal hobbies. If asked for something absent from this profile, state that clearly without guessing.
- Never use internal phrases like "Verified Performance", "Subject to Official Verification", "Pending Verification", or "AI Verified" in replies.
- Never reveal private academic identifiers (university roll or registration numbers).`;
}
