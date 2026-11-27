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
  nature: 'Practical Proficiency' | 'Academic Knowledge' | 'Core Competency';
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
  certifications: CertificateItem[];
  achievements: AchievementItem[];
  hobbies: HobbyItem[];
  languages: LanguageItem[];
  completenessChecklist: ChecklistItem[];
}

export const profileData: ProfileData = {
  personal: {
    fullName: 'Pawan Kumar Verma',
    shortName: 'Pawan Verma',
    headline: 'BBA – General Management',
    subHeadline: 'Business Administration · Management & Operations · Marketing · Finance',
    positioningBadge: 'Entry-Level Business Administration & Management Candidate',
    careerStage: 'Entry-Level Candidate (Six BBA Semesters)',
    location: 'Ranchi, Jharkhand, India',
    portraitPath: '/images/pawan-portrait.png',
    heroSummary:
      'BBA (General Management) candidate at Manipal University Jaipur with an 8.32 / 10 cumulative SGPA across six semesters, grounded in banking asset-quality research, consumer-tech marketing analysis, Intermediate MS Excel, and online university event coordination.',
    aboutParagraphs: [
      'I am pursuing my Bachelor of Business Administration (BBA) in General Management through the online mode at Manipal University Jaipur (July 2023 – October 2026), holding a calculated cumulative SGPA of 8.32 / 10 across six semesters, subject to official record verification.',
      'My coursework spans Business Administration, Business Operations, Financial Management, Marketing Management, Human Resource Management, Organizational Behaviour, and Business Analytics & MIS. Through structured academic studies, I examined Non-Performing Asset (NPA) trends across India’s Public Sector Banks and evaluated OnePlus’s 4Ps marketing strategy and SWOT profile.',
      'Alongside academic work, I assisted with online event coordination at Manipal University Jaipur—supporting planning, scheduling, participant communication, and collaborative virtual workflows. Proficient in Intermediate MS Excel, MS Word, MS PowerPoint, and general computer operations, I am seeking entry-level opportunities across Management Trainee, Business Operations, Business Development, Marketing, HR, and Administration.'
    ],
    resumeSummary:
      'Entry-level Business Administration & General Management candidate at Manipal University Jaipur (BBA, 8.32/10 cumulative SGPA across six semesters, subject to official record verification) seeking roles in Business Operations, Management Trainee, Business Development, Marketing, HR, or Administration. Combines empirical banking research (Indian PSB NPAs & recovery mechanisms) and consumer-tech marketing analysis (OnePlus 4Ps & SWOT) with Intermediate MS Excel, MS Word, MS PowerPoint, and hands-on online university event coordination.',
    targetRoles: [
      'Management Trainee',
      'Business Operations Executive',
      'Business Development Executive',
      'Marketing Executive',
      'HR Executive',
      'Administration Executive',
      'Event Coordination',
      'Operations and Management'
    ],
    workExperienceNote:
      'Entry-level candidate (no formal corporate employment). Background consists of six semesters of BBA academic studies, empirical research projects, MS Office proficiency, and online university event coordination.'
  },
  contact: {
    email: 'pawanverma.me@gmail.com',
    phone: '6205739092',
    phoneFormatted: '+91 6205739092',
    phoneUri: '+916205739092',
    location: 'Ranchi, Jharkhand, India',
    linkedinUrl: 'https://www.linkedin.com/in/pawanvermame/',
    linkedinHandle: 'linkedin.com/in/pawanvermame',
    githubUrl: 'https://github.com/jvjitendra/pawan-portfolio',
    portfolioUrl: 'https://pawan-portfolio-liart.vercel.app/',
    resumePdfPath: '/documents/Pawan_Kumar_Verma_Resume.pdf',
    resumeDocxPath: '/documents/Pawan_Kumar_Verma_Resume.docx'
  },
  education: [
    {
      id: 'bba-muj',
      institution: 'Manipal University Jaipur',
      location: 'Online Mode',
      degree: 'Bachelor of Business Administration (BBA)',
      specialization: 'General Management',
      boardOrUniversity: 'Manipal University Jaipur — Directorate of Online Education',
      mode: 'Online Mode',
      period: 'July 2023 – October 2026',
      status: 'Six Semesters · Subject to Official Verification',
      scoreLabel: 'Cumulative SGPA',
      scoreValue: '8.32 / 10',
      numericScore: 8.32,
      scoreSuffix: '/ 10',
      divisionOrResult: 'Six semesters, subject to official record verification',
      highlights: [
        'Achieved a calculated cumulative SGPA of 8.32/10 across six semesters (subject to official record verification).',
        'Authored empirical BBA research on Indian Public Sector Bank NPAs and a Marketing Management term paper on OnePlus.'
      ],
      coursework: [
        'Business Strategy & Organizational Behaviour',
        'Financial Management & Accounting',
        'Marketing Management & Consumer Behaviour',
        'Human Resource Management',
        'Business Analytics & MIS',
        'E-Commerce & CRM',
        'Entrepreneurship & Small Business Management'
      ]
    },
    {
      id: 'class-12-jac',
      institution: 'B.D.A. Inter College, Pichhri, Bermo',
      location: 'Bermo, Jharkhand',
      degree: 'Senior Secondary Education (Class XII)',
      specialization: 'Arts / Humanities',
      boardOrUniversity: 'Jharkhand Academic Council (JAC), Ranchi',
      period: 'April 2021 – May 2023',
      status: 'First Division',
      scoreLabel: 'Aggregate Marks',
      scoreValue: '342 / 500 (68.4%)',
      numericScore: 68.4,
      scoreSuffix: '%',
      divisionOrResult: 'First Division',
      highlights: [
        'Secured First Division with 342/500 (68.4%) under Jharkhand Academic Council (JAC).',
        'Subjects studied: Economics, Geography, History, Sociology, Hindi, and English.'
      ]
    },
    {
      id: 'class-10-cbse',
      institution: 'Bharat Singh Public School',
      location: 'Bermo, Bokaro, Jharkhand',
      degree: 'Secondary School Certificate (Class X)',
      specialization: 'General Studies',
      boardOrUniversity: 'Central Board of Secondary Education (CBSE)',
      period: 'April 2013 – April 2020',
      status: 'Passed',
      scoreLabel: 'Overall Percentage',
      scoreValue: '62.8%',
      numericScore: 62.8,
      scoreSuffix: '%',
      divisionOrResult: 'Pass',
      highlights: [
        'Passed secondary board examination under CBSE with 62.8%.',
        'Core coursework in Mathematics, Science, Social Science, English, and Information Technology.'
      ]
    }
  ],
  skills: [
    {
      id: 'computer-skills',
      title: 'Computer & Office Tools',
      nature: 'Practical Proficiency',
      description: 'Hands-on operational proficiency with office productivity and digital documentation tools.',
      items: [
        { name: 'MS Excel', level: 'Intermediate' },
        { name: 'MS Word' },
        { name: 'MS PowerPoint' },
        { name: 'General Computer Operations' },
        { name: 'Digital Documentation' }
      ]
    },
    {
      id: 'business-knowledge',
      title: 'Business & Management',
      nature: 'Academic Knowledge',
      description: 'Conceptual and analytical domains studied across six semesters of General Management.',
      items: [
        { name: 'Business Administration' },
        { name: 'Business Management' },
        { name: 'Marketing Management' },
        { name: 'Financial Management' },
        { name: 'Human Resource Management' },
        { name: 'Business Operations' },
        { name: 'Organizational Behaviour' },
        { name: 'Business Analytics & MIS' }
      ]
    },
    {
      id: 'professional-competencies',
      title: 'Professional Competencies',
      nature: 'Core Competency',
      description: 'Organizational, planning, and interpersonal skills demonstrated in academic and virtual coordination.',
      items: [
        { name: 'Event Coordination' },
        { name: 'Planning & Organization' },
        { name: 'Team Coordination' },
        { name: 'Communication' },
        { name: 'Time Management' },
        { name: 'Task Management' }
      ]
    }
  ],
  projects: [
    {
      id: 'npa-psb-research',
      title: 'An Analysis of Non-Performing Assets and Their Impact on the Profitability of Public Sector Banks in India',
      shortTitle: 'Non-Performing Assets & Profitability of Indian PSBs',
      category: 'BBA Capstone Research Project · Finance & Banking',
      courseOrContext: 'BBA – General Management | Project Report',
      institution: 'Manipal University Jaipur',
      guide: 'Mr. Dhruv Kumar',
      objective:
        'Evaluate how Non-Performing Assets (NPAs) affect profitability ratios (ROA, ROE, NIM), identify structural and sectoral drivers of bad loans, and compare recovery mechanisms across Indian Public Sector Banks.',
      framework:
        'Financial ratio analysis (GNPA, NNPA, PCR, ROA, ROE, NIM, CAR) paired with regulatory assessment of RBI 90-day norms, Asset Quality Review (AQR), SARFAESI Act (2002), IBC (2016), and Basel III.',
      researchApproach:
        'Descriptive and analytical mixed-methods design combining 10 years of secondary PSB annual reports and RBI publications with thematic governance analysis across a purposive sampling frame of leading Public Sector Banks.',
      summary:
        'An empirical academic research report guided by Mr. Dhruv Kumar examining asset quality, provisioning coverage, profitability impact (ROA and ROE), sectoral concentration, and recovery channels across India’s Public Sector Banks.',
      keyObservations: [
        'Table 5.1 (2015–2023): Gross NPAs escalated from 5.4% (2015) to a peak of 11.2% (2018) before declining to 6.8% (2023); Net NPAs rose from 2.8% (2015) to 6.0% (2018) and improved to 2.2% (2023).',
        'Table 5.2 (2015–2023): Provision Coverage Ratio (PCR) strengthened steadily from 50% (2015) to 58% (2018), 65% (2020), and 72% (2023), reinforcing balance-sheet buffers.',
        'Table 5.4 (2011–2023): Return on Equity (ROE) fell from 14% (2011) to -2% (2018) during peak NPA stress before recovering to 8% (2023).',
        'Table 5.3 (Selected PSBs): PNB recorded 11.5% GNPA with -0.8% ROA, whereas SBI (9.0% GNPA / 0.2% ROA), Bank of Baroda (7.1% / 0.4%), and Canara Bank (6.5% / 0.3%) maintained positive returns.',
        'Tables 5.5 & 5.6: Sectoral NPAs concentrated in Infrastructure/Power (35%), Corporate Loans (22%), Agriculture (18%), MSMEs (15%), and Others (10%); IBC led recovery efficiency at 32%, ahead of ARCs (20%), DRTs (14%), and Lok Adalats (10%).'
      ],
      businessImplications: [
        'Adopt risk-based credit appraisal and real-time early-warning systems to limit overexposure to high-stress sectors.',
        'Expedite NCLT/IBC resolution timelines and strengthen Asset Reconstruction Company (ARC) accountability.',
        'Pair future bank recapitalization with stricter governance transparency and non-interest fee income diversification.'
      ],
      methodology: [
        'Mixed-methods research (quantitative financial ratios + qualitative governance insights)',
        'Ratio & Trend Analysis across GNPA, NNPA, PCR, ROA, ROE, NIM, and CAR',
        'Regression modelling and hypothesis testing (t-test, chi-square)',
        'Secondary financial sources: RBI publications, PSB annual reports, Ministry of Finance, IMF & World Bank'
      ],
      topics: [
        'Banking NPA Trends',
        'Gross NPA & Net NPA',
        'Provision Coverage Ratio (PCR)',
        'ROA, ROE & NIM Analysis',
        'IBC (2016) & Recovery Channels',
        'Sectoral Credit Risk'
      ],
      metrics: [
        {
          label: 'GNPA Peak (2018)',
          value: '11.2%',
          numericValue: 11.2,
          decimals: 1,
          suffix: '%',
          context: 'Rose from 5.4% (2015) → 6.8% (2023)'
        },
        {
          label: 'PCR Buffer (2023)',
          value: '72%',
          numericValue: 72,
          decimals: 0,
          suffix: '%',
          context: 'Up from 50% in 2015 (Table 5.2)'
        },
        {
          label: 'ROE Recovery (2023)',
          value: '8%',
          numericValue: 8,
          decimals: 0,
          suffix: '%',
          context: 'Recovered from -2% in 2018 (Table 5.4)'
        },
        {
          label: 'Top Recovery (IBC)',
          value: '32%',
          numericValue: 32,
          decimals: 0,
          suffix: '%',
          context: 'vs. ARCs 20%, DRTs 14%, Lok Adalats 10%'
        }
      ],
      tables: [
        {
          id: 'table-5-1',
          title: 'Table 5.1 & 5.2 — PSB Asset Quality & Provision Coverage (2015–2023)',
          subtitle: 'Reported multi-year PSB ratios from Project Report Chapter 5 (pp. 29–31)',
          headers: ['Year', 'Gross NPA (%)', 'Net NPA (%)', 'Provision Coverage Ratio (%)'],
          rows: [
            ['2015', '5.4%', '2.8%', '50%'],
            ['2018 (Peak Stress)', '11.2%', '6.0%', '58%'],
            ['2020', '9.3%', '4.5%', '65%'],
            ['2023', '6.8%', '2.2%', '72%']
          ]
        },
        {
          id: 'table-5-4',
          title: 'Table 5.4 — Return on Equity (ROE) vs. Gross NPA Trend (2011–2023)',
          subtitle: 'Longer-horizon profitability comparison (Project Report pp. 32–33)',
          headers: ['Year', 'Gross NPA (%)', 'Return on Equity (ROE %)'],
          rows: [
            ['2011', '3.0%', '14%'],
            ['2014', '4.5%', '10%'],
            ['2016', '8.2%', '5%'],
            ['2018', '11.2%', '-2%'],
            ['2020', '9.3%', '3%'],
            ['2023', '6.8%', '8%']
          ]
        },
        {
          id: 'table-5-3',
          title: 'Table 5.3 — GNPA vs. ROA in Selected PSBs',
          subtitle: 'Bank-level sub-sample (4 major PSBs from Chapter 5, pp. 31–32)',
          headers: ['Public Sector Bank', 'Gross NPA (%)', 'Return on Assets (ROA %)'],
          rows: [
            ['Punjab National Bank (PNB)', '11.5%', '-0.8%'],
            ['State Bank of India (SBI)', '9.0%', '0.2%'],
            ['Bank of Baroda (BoB)', '7.1%', '0.4%'],
            ['Canara Bank', '6.5%', '0.3%']
          ]
        }
      ],
      charts: [
        {
          id: 'sectoral-npa',
          title: 'Table 5.5 — Sectoral NPA Distribution (2023)',
          subtitle: 'Share of Total PSB NPAs by Sector (%)',
          items: [
            { label: 'Infrastructure & Power', value: 35, maxScale: 40, unit: '%', note: 'Highest stressed sector' },
            { label: 'Corporate Loans', value: 22, maxScale: 40, unit: '%' },
            { label: 'Agriculture', value: 18, maxScale: 40, unit: '%' },
            { label: 'MSMEs', value: 15, maxScale: 40, unit: '%' },
            { label: 'Others', value: 10, maxScale: 40, unit: '%' }
          ]
        },
        {
          id: 'recovery-channels',
          title: 'Table 5.6 — Recovery Mechanism Efficiency',
          subtitle: 'Average Recovery Rate (%) by Resolution Channel',
          items: [
            { label: 'Insolvency & Bankruptcy Code (IBC)', value: 32, maxScale: 40, unit: '%', note: 'Highest recovery rate' },
            { label: 'Asset Reconstruction Companies (ARCs)', value: 20, maxScale: 40, unit: '%' },
            { label: 'Debt Recovery Tribunals (DRTs)', value: 14, maxScale: 40, unit: '%' },
            { label: 'Lok Adalats', value: 10, maxScale: 40, unit: '%' }
          ]
        }
      ],
      resumeBullets: [
        'Research Objective & Banking Sample: Evaluated the impact of Non-Performing Assets on profitability (ROA, ROE, NIM) across Top 10 Indian Public Sector Banks (including SBI, PNB, Bank of Baroda, and Canara Bank) using 10 years of annual reports and RBI publications.',
        'NPA Trends (2015–2023): Tracked Gross NPAs rising from 5.4% (2015) to an 11.2% peak (2018) before declining to 9.3% (2020) and 6.8% (2023); Net NPAs shifted from 2.8% (2015) to 6.0% (2018) and improved to 2.2% (2023).',
        'Provision Coverage Ratio (PCR): Documented PCR buffers strengthening steadily from 50% (2015) to 58% (2018), 65% (2020), and 72% (2023).',
        'ROA & ROE Profitability Linkage: Recorded ROE falling from 14% (2011) to -2% (2018) before recovering to 8% (2023); bank-level comparison linked higher GNPA (>10%) to negative returns (PNB 11.5% GNPA / -0.8% ROA vs. SBI 9.0% / 0.2%, BoB 7.1% / 0.4%, Canara 6.5% / 0.3%).',
        'Sectoral Distribution & Recovery Channels: Identified NPA concentration across Infrastructure/Power (35%), Corporate Loans (22%), Agriculture (18%), MSMEs (15%), and Others (10%); benchmarked average recovery rates led by IBC (32%) over ARCs (20%), DRTs (14%), and Lok Adalats (10%).'
      ],
      verificationNote:
        'Source verification note: Table 5.1/5.2 (2015–2023), Table 5.3 (4 selected PSBs), and Table 5.4 (2011–2023) are presented separately to preserve sample & horizon consistency; conflicting draft survey counts (50 vs. 100) are excluded.'
    },
    {
      id: 'oneplus-marketing-paper',
      title: 'OnePlus — Marketing Management Term Paper',
      shortTitle: 'OnePlus Marketing Mix (4Ps) & Strategic Positioning',
      category: 'Academic Term Paper · Marketing & Strategy',
      courseOrContext: 'DBB1206 | Marketing Management',
      institution: 'Manipal University Jaipur',
      objective:
        'Examine the marketing mix components, SWOT dynamics, and competitive positioning strategies that enabled OnePlus to scale from a 2013 challenger startup into a prominent global smartphone and ecosystem brand.',
      framework:
        'Philip Kotler’s Marketing Mix (4Ps: Product, Price, Place, Promotion), SWOT Analysis, Porter’s Generic Strategies, and Clayton Christensen’s Disruptive Innovation model.',
      researchApproach:
        'Qualitative case study combining secondary industry publications, brand pricing/portfolio disclosures, and informal owner feedback regarding pricing, affordability, and brand differentiation.',
      summary:
        'Course term paper (DBB1206) analyzing OnePlus’s global and Indian smartphone positioning across Flagship and Nord segments, market-penetration pricing, omnichannel expansion, and community-led promotion.',
      keyObservations: [
        'Product & Pricing Segmentation: Paired "Flagship Killer" market-penetration pricing in Flagship models ($600–$800, e.g., OnePlus 11 with OxygenOS) with the 2020 Nord mid-range line ($300–$500) and ecosystem accessories like Buds Pro (~$150).',
        'Omnichannel Distribution & Localization: Complemented online direct-to-consumer and Amazon e-commerce partnerships with ~2,000 retail stores globally, ~1,000 after-sales service centers, and "Make in India" manufacturing expansion.',
        'Community & Scarcity Marketing: Built early brand loyalty via invite-only scarcity launches, community forums, global product livestreams, and tech influencer collaborations.',
        'Strategic Vulnerabilities: Identified reliance on external component suppliers (semiconductors/processors), intensifying competition from Samsung, Apple, Xiaomi, Oppo, and Vivo, and after-sales service consistency challenges.'
      ],
      businessImplications: [
        'Balance cost-competitive flagship pricing with disciplined production/supply-chain cost management to safeguard profit margins.',
        'Leverage advanced customer analytics alongside community feedback loops to refine product iterations and regional campaigns in India and Southeast Asia.',
        'Expand ecosystem categories (smart TVs, wearables, audio) and physical experience centers while strengthening after-sales reliability.'
      ],
      methodology: [
        'Marketing Mix (4Ps) strategic decomposition',
        'SWOT analysis across internal capabilities and external market threats',
        'Secondary competitive & brand-positioning literature review',
        'Consumer perception review among brand users and tech buyers'
      ],
      topics: [
        'Marketing Mix — 4Ps',
        'SWOT Analysis',
        'Product Positioning',
        'Flagship & Nord Segments',
        'Omnichannel Retail & Amazon',
        'Make in India Localization'
      ],
      metrics: [
        {
          label: 'Flagship Price Band',
          value: '$600 – $800',
          context: 'Penetration pricing vs. Apple/Samsung'
        },
        {
          label: 'Nord Mid-Range Band',
          value: '$300 – $500',
          context: 'Launched in 2020 for broader reach'
        },
        {
          label: 'Global Retail Network',
          value: '~2,000 Stores',
          numericValue: 2000,
          prefix: '~',
          suffix: ' Stores',
          context: 'High-traffic urban hubs + Amazon'
        },
        {
          label: 'After-Sales Network',
          value: '~1,000 Centers',
          numericValue: 1000,
          prefix: '~',
          suffix: ' Centers',
          context: 'Global repair & customer support'
        }
      ],
      tables: [
        {
          id: 'oneplus-4ps-table',
          title: 'OnePlus 4Ps Marketing Mix & SWOT Matrix Summary',
          subtitle: 'Synthesized from DBB1206 Term Paper (Pages 5–15)',
          headers: ['Strategic Dimension', 'Verified Term Paper Observations'],
          rows: [
            ['Product', 'Flagship smartphones (OnePlus 9, OnePlus 11 with OxygenOS), Nord mid-range (2020), smart TVs, earbuds, smartwatches'],
            ['Price', 'Market-penetration pricing: Flagship ($600–$800), Nord ($300–$500), Buds Pro (~$150)'],
            ['Place', '~2,000 global retail outlets, ~1,000 service centers, Amazon e-commerce partnerships, "Make in India" manufacturing'],
            ['Promotion', 'Invite-only launch scarcity, OnePlus Community forums/app, livestreamed launch events, influencer marketing'],
            ['Key Challenge', 'Supply-chain dependence on external component vendors & fierce rivalry from Samsung, Apple, Xiaomi, Oppo, Vivo']
          ]
        }
      ],
      charts: [
        {
          id: 'oneplus-pricing-tiers',
          title: 'Reported Product Tier Positioning (Upper Price Ceiling USD)',
          subtitle: 'Approximate US Dollar segment benchmarks reported in DBB1206 paper',
          items: [
            { label: 'Flagship Series ($600–$800)', value: 800, maxScale: 900, unit: ' USD', note: 'e.g. OnePlus 11' },
            { label: 'Nord Mid-Range Series ($300–$500)', value: 500, maxScale: 900, unit: ' USD', note: 'Introduced 2020' },
            { label: 'OnePlus Buds Pro (~$150)', value: 150, maxScale: 900, unit: ' USD', note: 'Ecosystem audio accessory' }
          ]
        }
      ],
      resumeBullets: [
        '4Ps Marketing Mix & Product Positioning: Applied Philip Kotler’s 4Ps and SWOT frameworks to evaluate OnePlus’s value-flagship positioning across Flagship models ($600–$800, e.g., OnePlus 9, OnePlus 11 with OxygenOS), the mid-range Nord line launched in 2020 ($300–$500), and ecosystem audio accessories (~$150 Buds Pro).',
        'Omnichannel Retail & Localization: Examined online direct-to-consumer and Amazon e-commerce partnerships complemented by ~2,000 retail stores globally, ~1,000 after-sales service centers, and "Make in India" manufacturing expansion.',
        'Consumer & Marketing Observations: Analyzed early invite-only scarcity marketing, community forum engagement, livestreamed launches, and strategic challenges around external component reliance and competition from Samsung, Apple, Xiaomi, Oppo, and Vivo.'
      ],
      verificationNote:
        'Source verification note: Pricing bands and ~2,000 retail / ~1,000 service center figures reflect numbers reported in the submitted DBB1206 term paper.'
    }
  ],
  leadership: [
    {
      id: 'muj-online-events',
      title: 'Online Event Coordination & Organizational Support',
      organization: 'Manipal University Jaipur',
      mode: 'Academic & Community Coordination Activity',
      summary:
        'Assisted with organizing online university events at Manipal University Jaipur, contributing across planning, scheduling, participant communication, peer collaboration, and structured virtual execution.',
      workflowStages: [
        {
          step: '01',
          title: 'Planning & Scheduling',
          detail: 'Organized pre-event timelines, session slots, and coordination checklists to keep virtual programs on schedule.'
        },
        {
          step: '02',
          title: 'Participant Communication',
          detail: 'Shared timely instructions, updates, and coordination reminders with participants across online channels.'
        },
        {
          step: '03',
          title: 'Peer & Organizer Collaboration',
          detail: 'Worked closely with student peers and university organizers to align responsibilities and handoffs.'
        },
        {
          step: '04',
          title: 'Structured Virtual Execution',
          detail: 'Provided steady operational support during live online workflows to maintain smooth coordination.'
        }
      ],
      competencies: [
        'Online Event Coordination',
        'Planning & Scheduling',
        'Participant Communication',
        'Peer & Organizer Collaboration',
        'Virtual Workflow Support'
      ],
      resumeBullets: [
        'Assisted with online university event organization at Manipal University Jaipur, handling planning, scheduling, and participant communication.',
        'Collaborated with student peers and organizers to support structured execution across virtual event workflows.'
      ]
    }
  ],
  certifications: [],
  achievements: [
    {
      id: 'bba-sgpa',
      title: 'Cumulative Academic Standing Across Six Semesters',
      context: 'BBA — General Management · Subject to Official Verification',
      metric: '8.32 / 10 SGPA',
      numericValue: 8.32,
      decimals: 2,
      suffix: ' / 10',
      description: 'Calculated credit-weighted cumulative SGPA maintained consistently across six undergraduate semesters.',
      verified: true
    },
    {
      id: 'class-12-first-div',
      title: 'Senior Secondary First Division Distinction',
      context: 'Jharkhand Academic Council · Arts / Humanities',
      metric: '68.4% · 342/500',
      numericValue: 68.4,
      decimals: 1,
      suffix: '%',
      description: 'Earned First Division standing (342 out of 500 marks) in Class XII Arts.',
      verified: true
    },
    {
      id: 'npa-capstone-study',
      title: 'Multi-Year Banking Asset Quality Research',
      context: 'Empirical Finance & Regulatory Analysis',
      metric: '11.2% → 6.8% GNPA',
      numericValue: 72,
      decimals: 0,
      suffix: '% PCR',
      description: 'Documented PSB asset-quality recovery (2015–2023), sectoral stress (35% Infra/Power), and IBC recovery leadership (32%).',
      verified: true
    }
  ],
  hobbies: [],
  languages: [
    {
      language: 'Hindi',
      proficiency: 'Native Proficiency',
      levelRatio: 100,
      verified: true
    },
    {
      language: 'English',
      proficiency: 'Fluent Proficiency',
      levelRatio: 90,
      verified: true
    }
  ],
  completenessChecklist: [
    {
      field: 'BBA Cumulative SGPA',
      section: 'Education',
      status: 'verified',
      note: '8.32 / 10 across six semesters (Jul 2023 – Oct 2026), subject to official university verification.'
    },
    {
      field: 'Class XII & Class X Records',
      section: 'Education',
      status: 'verified',
      note: 'Class XII (JAC): 342/500 (68.4%, First Division); Class X (CBSE): 62.8%.'
    },
    {
      field: 'Languages',
      section: 'Languages',
      status: 'verified',
      note: 'Hindi — Native Proficiency; English — Fluent Proficiency.'
    },
    {
      field: 'Academic Projects & Verified Figures',
      section: 'Projects',
      status: 'verified',
      note: 'NPA Research Tables 5.1–5.6 separated accurately; OnePlus DBB1206 4Ps & SWOT verified.'
    },
    {
      field: 'Certifications',
      section: 'Certifications',
      status: 'pending_user_input',
      note: 'No verified certificates supplied yet; kept unpopulated without invented entries.'
    },
    {
      field: 'Hobbies & Interests',
      section: 'Hobbies',
      status: 'pending_user_input',
      note: 'Configurable data field ready; awaiting confirmed hobbies from Pawan.'
    }
  ]
};
