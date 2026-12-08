export type VerificationStatus =
  | 'VERIFIED'
  | 'PARTIALLY VERIFIED'
  | 'UNVERIFIED'
  | 'CONFLICTING';

export type ConfidenceLevel = 'High' | 'Medium' | 'Low';

export interface VerificationFactRecord {
  factId: string;
  verifiedFact: string;
  exactValue: string;
  startDate?: string;
  endDate?: string;
  sourceDocument: string;
  status: VerificationStatus;
  confidence: ConfidenceLevel;
  approvedWording: string;
  discrepancyNote?: string;
}

/**
 * Internal single source of truth for Pawan Kumar Verma's portfolio, resume, and KAIRO.
 * Note: `_auditMetadata` / `verificationFactTable` are strictly internal reference structures
 * and are excluded from public UI copy and downloadable resume documents.
 */
export const verifiedProfile = {
  _auditDate: '2026-11-28',

  // 1. Personal introduction
  identity: {
    fullName: 'Pawan Kumar Verma',
    shortName: 'Pawan Verma',
    headline: 'BBA – General Management',
    resumeHeadline: 'BBA – General Management',
    subHeadline: 'HR Management · People Operations · Team Leadership · Talent Coordination · Business Operations',
    positioningBadge: 'BBA – General Management · Manipal University Jaipur',
    careerStage: 'Early-Career HR & Operations Graduate Track (Course Completed Oct 2026)',
    location: 'Ranchi, Jharkhand, India',
    portraitPath: '/images/pawan-portrait.png',
    heroSummary:
      'Business Administration graduate in General Management from Manipal University Jaipur (Online Mode, July 2023 – October 2026) with an 8.32 / 10 calculated cumulative SGPA. Combines university-level campaign leadership, talent identification, and team coordination with empirical banking research and intermediate Microsoft Excel proficiency.',
    aboutParagraphs: [
      'I completed my Bachelor of Business Administration (BBA) in General Management through Manipal University Jaipur’s online program between July 2023 and October 2026, earning a calculated cumulative SGPA of 8.32 / 10 across six semesters.',
      'My undergraduate studies built a structured foundation across human resource management, organizational behaviour, business operations, financial analysis, and management information systems. Through academic research, I examined ten-year Non-Performing Asset (NPA) and profitability trends across India’s Public Sector Banks and evaluated OnePlus’s global strategy and competitive positioning.',
      'Alongside coursework, I led university-level campaign operations—managing ~6–10 campaigns with ~12–15 students per campaign, identifying and deploying student talent, coordinating weekly performance reviews across ~50 indicators, and overseeing ~320 forms across all campaigns. I am focused on early-career roles in HR Management, People Operations, Talent Acquisition Coordination, Business Operations, Operations Coordination, and Management Trainee programs.'
    ],
    resumeSummary:
      'Business Administration graduate specializing in General Management, with practical experience in team leadership, campaign coordination, talent identification, organizational planning, and performance tracking. Through university-level leadership initiatives, I have developed the ability to coordinate teams, organize activities, manage responsibilities, and support data-driven decisions. With a foundation in business research and working knowledge of MS Excel, I am interested in contributing to people management, organizational effectiveness, and business operations. I am seeking opportunities across HR Management, HR Operations, People Operations, Talent Acquisition, Business Operations, Administration, and Management Trainee roles.'
  },

  // 2 & 3 & 4. Academic background, educational qualifications & performance
  educationAndTimeline: {
    higherEducation: {
      id: 'bba-muj',
      institution: 'Manipal University Jaipur',
      location: 'Online Mode',
      degree: 'Bachelor of Business Administration (BBA)',
      specialization: 'General Management',
      boardOrUniversity: 'Directorate of Online Education, Manipal University Jaipur',
      mode: 'Online Mode',
      startDate: 'July 2023',
      endDate: 'October 2026',
      period: 'July 2023 – October 2026',
      programCompletionDate: 'October 2026',
      status: 'Course Completed · Six Semesters',
      scoreLabel: 'Calculated Cumulative SGPA',
      scoreValue: '8.32 / 10',
      numericScore: 8.32,
      scoreSuffix: '/ 10',
      divisionOrResult: 'All six semesters completed (July 2023 – October 2026)',
      internalScoreNote:
        'Calculated credit-weighted cumulative SGPA (8.32 / 10 across six semesters). Do not relabel as official CGPA or claim formal degree convocation certificate award without an official MUJ transcript.',
      highlights: [
        'Completed all six semesters of the Online BBA in General Management program from July 2023 through October 2026 with a calculated cumulative SGPA of 8.32 / 10.',
        'Conducted an empirical BBA capstone study on Indian Public Sector Bank NPAs under faculty guidance and authored a marketing strategy term paper on OnePlus.'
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

    schoolRecords: [
      {
        id: 'class-12-jac',
        institution: 'B.D.A. Inter College, Pichhri, Bermo',
        location: 'Bermo, Jharkhand',
        degree: 'Senior Secondary Education (Class XII)',
        specialization: 'Arts / Humanities',
        boardOrUniversity: 'Jharkhand Academic Council (JAC), Ranchi',
        startDate: 'April 2021',
        endDate: 'May 2023',
        passingYear: 2023,
        period: 'April 2021 – May 2023',
        status: 'Passed 2023 · First Division',
        scoreLabel: 'Aggregate Marks',
        scoreValue: '342 / 500 (68.4%)',
        numericScore: 68.4,
        scoreSuffix: '%',
        divisionOrResult: 'First Division (2023)',
        highlights: [
          'Passed Class XII in Arts / Humanities under JAC Ranchi in 2023 with First Division standing (342 / 500 · 68.4%).',
          'Core subjects: Economics, Geography, History, Sociology, Hindi, and English.'
        ]
      },
      {
        id: 'class-10-cbse',
        institution: 'Bharat Singh Public School',
        location: 'Bermo, Bokaro, Jharkhand',
        degree: 'Secondary School Certificate (Class X)',
        specialization: 'General Studies',
        boardOrUniversity: 'Central Board of Secondary Education (CBSE)',
        startDate: 'April 2013',
        endDate: 'April 2020',
        passingYear: 2020,
        period: 'April 2013 – April 2020',
        status: 'Passed 2020',
        scoreLabel: 'Overall Percentage',
        scoreValue: '62.8%',
        numericScore: 62.8,
        scoreSuffix: '%',
        divisionOrResult: 'CBSE Secondary Board (2020)',
        highlights: [
          'Completed Class X secondary board examination under CBSE in 2020 with 62.8%.',
          'Coursework included Mathematics, Science, Social Science, English, and Information Technology.'
        ]
      }
    ]
  },

  // 5 & 6. Business/management knowledge, technical/office productivity & competencies
  skills: [
    {
      id: 'business-management',
      title: 'Business & Management',
      nature: 'Academic Foundation' as const,
      description: 'Core commercial, operational, and organizational concepts studied across the BBA curriculum.',
      items: [
        { name: 'Business Administration & Operations' },
        { name: 'Marketing Management & Consumer Behaviour' },
        { name: 'Financial Management & Accounting' },
        { name: 'Human Resource Management' },
        { name: 'Organizational Behaviour' },
        { name: 'E-Commerce, CRM & Entrepreneurship' }
      ]
    },
    {
      id: 'digital-productivity',
      title: 'Digital & Office Productivity',
      nature: 'Practical Proficiency' as const,
      description: 'Hands-on familiarity with spreadsheet reporting, document formatting, and presentation tools.',
      items: [
        { name: 'MS Excel', level: 'Intermediate' },
        { name: 'MS Word' },
        { name: 'MS PowerPoint' },
        { name: 'Digital Documentation' },
        { name: 'General Computer Operations' }
      ]
    },
    {
      id: 'analytical-research',
      title: 'Analytical & Research Skills',
      nature: 'Applied Coursework' as const,
      description: 'Structured quantitative and qualitative frameworks applied across university research reports.',
      items: [
        { name: 'Financial Ratio Analysis (ROA, ROE, PCR)' },
        { name: 'Business Analytics & MIS' },
        { name: 'Secondary Banking & Market Research' },
        { name: 'Marketing Mix (4Ps) & SWOT Analysis' },
        { name: 'Structured Report Preparation' }
      ]
    },
    {
      id: 'professional-competencies',
      title: 'Professional Competencies',
      nature: 'Core Strengths' as const,
      description: 'Execution and interpersonal habits developed through team coursework and virtual coordination.',
      items: [
        { name: 'Event Coordination' },
        { name: 'Planning & Scheduling' },
        { name: 'Stakeholder Communication' },
        { name: 'Team Collaboration' },
        { name: 'Time & Task Management' }
      ]
    }
  ],

  // 7. Academic projects
  academicProjects: [
    {
      id: 'npa-psb-research',
      title: 'Analysis of Non-Performing Assets and Their Impact on the Profitability of Public Sector Banks in India',
      shortTitle: 'Non-Performing Assets & Profitability of Indian PSBs',
      nature: 'Academic BBA Research Project',
      category: 'BBA Research Report · Finance & Banking',
      courseOrContext: 'BBA – General Management | Academic Project Report',
      institution: 'Manipal University Jaipur',
      guide: 'Mr. Dhruv Kumar',
      dataHorizon: '2011–2023 (ROE Trend) & 2015–2023 (GNPA, NNPA, PCR)',
      objective:
        'Evaluate how Non-Performing Assets affect bank profitability ratios (ROA, ROE, NIM), trace sectoral credit stress drivers, and benchmark loan recovery channels across Indian Public Sector Banks.',
      framework:
        'Financial ratio analysis (GNPA, NNPA, PCR, ROA, ROE, NIM, CAR) paired with regulatory review of RBI 90-day norms, Asset Quality Review (AQR), SARFAESI Act (2002), IBC (2016), and Basel III.',
      researchApproach:
        'Mixed-methods academic design analyzing ten years of secondary PSB annual reports, RBI publications, and bank-level profitability indicators across leading Public Sector Banks.',
      summary:
        'An academic finance research study guided by Mr. Dhruv Kumar examining asset quality cycles, provisioning coverage, profitability impact (ROA and ROE), sectoral concentration, and resolution efficiency across India’s Public Sector Banks.',
      banksIncluded: [
        'State Bank of India (SBI)',
        'Punjab National Bank (PNB)',
        'Bank of Baroda (BoB)',
        'Canara Bank',
        'Top 10 Indian Public Sector Banks sample frame'
      ],
      keyObservations: [
        'Asset Quality Cycle (2015–2023): Gross NPAs rose from 5.4% (2015) to an 11.2% peak (2018) before declining to 6.8% (2023); Net NPAs eased from 6.0% (2018) to 2.2% (2023).',
        'Provisioning Buffers (2015–2023): Provision Coverage Ratio (PCR) strengthened steadily from 50% (2015) to 58% (2018), 65% (2020), and 72% (2023).',
        'Profitability Recovery (2011–2023): Return on Equity (ROE) compressed from 14% (2011) to -2% (2018) during peak stress before recovering to 8% (2023).',
        'Bank-Level Comparison: PNB recorded 11.5% GNPA with -0.8% ROA, whereas SBI (9.0% / 0.2%), Bank of Baroda (7.1% / 0.4%), and Canara Bank (6.5% / 0.3%) sustained positive returns.',
        'Sectoral Stress & Resolution: NPAs concentrated in Infrastructure & Power (35%), Corporate Loans (22%), Agriculture (18%), MSMEs (15%), and Others (10%); IBC led recovery efficiency at 32% ahead of ARCs (20%), DRTs (14%), and Lok Adalats (10%).'
      ],
      businessImplications: [
        'Adopt risk-based credit appraisal and early-warning monitoring for high-exposure infrastructure and corporate portfolios.',
        'Accelerate IBC resolution timelines and accountability standards across Asset Reconstruction Companies (ARCs).',
        'Strengthen governance discipline alongside capital provisioning to protect net interest margins and shareholder equity.'
      ],
      methodology: [
        'Longitudinal ratio and trend analysis across GNPA, NNPA, PCR, ROA, ROE, and NIM',
        'Regression modelling and statistical testing (t-test and chi-square)',
        'Regulatory policy review (RBI norms, AQR, SARFAESI, IBC, Basel III)',
        'Secondary data drawn from RBI publications, PSB annual reports, and Ministry of Finance records'
      ],
      topics: [
        'Banking NPA Trends',
        'Asset Quality & PCR',
        'ROA & ROE Analysis',
        'IBC Recovery Channels',
        'Credit Risk Governance'
      ],
      metrics: [
        {
          label: 'GNPA Peak (2018)',
          value: '11.2%',
          numericValue: 11.2,
          decimals: 1,
          suffix: '%',
          context: 'Shifted 5.4% (2015) → 6.8% (2023)'
        },
        {
          label: 'PCR Buffer (2023)',
          value: '72%',
          numericValue: 72,
          decimals: 0,
          suffix: '%',
          context: 'Strengthened from 50% in 2015'
        },
        {
          label: 'ROE Recovery (2023)',
          value: '8%',
          numericValue: 8,
          decimals: 0,
          suffix: '%',
          context: 'Rebounded from -2% in 2018'
        },
        {
          label: 'Top Recovery (IBC)',
          value: '32%',
          numericValue: 32,
          decimals: 0,
          suffix: '%',
          context: 'Ahead of ARCs 20% & DRTs 14%'
        }
      ],
      tables: [
        {
          id: 'table-5-1',
          title: 'Table 5.1 & 5.2 — PSB Asset Quality & Provision Coverage (2015–2023)',
          subtitle: 'Multi-year PSB indicators compiled from Chapter 5 of the academic report',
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
          subtitle: 'Long-horizon banking profitability progression',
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
          title: 'Table 5.3 — GNPA vs. ROA Across Selected Public Sector Banks',
          subtitle: 'Bank-level sub-sample from Chapter 5 analysis',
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
          subtitle: 'Share of Total PSB Non-Performing Assets by Sector (%)',
          items: [
            { label: 'Infrastructure & Power', value: 35, maxScale: 40, unit: '%', note: 'Largest stress concentration' },
            { label: 'Corporate Loans', value: 22, maxScale: 40, unit: '%' },
            { label: 'Agriculture', value: 18, maxScale: 40, unit: '%' },
            { label: 'MSMEs', value: 15, maxScale: 40, unit: '%' },
            { label: 'Others', value: 10, maxScale: 40, unit: '%' }
          ]
        },
        {
          id: 'recovery-channels',
          title: 'Table 5.6 — Recovery Mechanism Comparison',
          subtitle: 'Average Recovery Rate (%) by Resolution Framework',
          items: [
            { label: 'Insolvency & Bankruptcy Code (IBC)', value: 32, maxScale: 40, unit: '%', note: 'Highest average recovery' },
            { label: 'Asset Reconstruction Companies (ARCs)', value: 20, maxScale: 40, unit: '%' },
            { label: 'Debt Recovery Tribunals (DRTs)', value: 14, maxScale: 40, unit: '%' },
            { label: 'Lok Adalats', value: 10, maxScale: 40, unit: '%' }
          ]
        }
      ],
      resumeBullets: [
        'Research Scope & Banking Sample: Evaluated how Non-Performing Assets affect profitability (ROA, ROE, NIM) across Top 10 Indian Public Sector Banks (including SBI, PNB, Bank of Baroda, and Canara Bank) using 10 years of annual reports and RBI publications.',
        'Asset Quality & Buffers (2015–2023): Tracked Gross NPAs rising from 5.4% (2015) to an 11.2% peak (2018) before easing to 6.8% (2023), while Net NPAs moved from 2.8% to 6.0% to 2.2% and Provision Coverage Ratio improved from 50% to 72%.',
        'Profitability & Recovery Findings: Recorded ROE shifting from 14% (2011) to -2% (2018) and recovering to 8% (2023) (PNB 11.5% GNPA / -0.8% ROA vs. SBI 9.0% / 0.2%, BoB 7.1% / 0.4%, Canara 6.5% / 0.3%); identified stress in Infrastructure/Power (35%) and Corporate Loans (22%), with IBC achieving 32% recovery.'
      ],
      verificationNote:
        'Compiled from Chapter 5 (pp. 29–33) of the submitted academic project report under faculty guidance.'
    },
    {
      id: 'oneplus-marketing-paper',
      title: 'OnePlus — Marketing Management Study',
      shortTitle: 'OnePlus Marketing Mix (4Ps) & Strategic Positioning',
      nature: 'Academic BBA Term Paper',
      category: 'Academic Case Study · Marketing & Strategy',
      courseOrContext: 'DBB1206 | Marketing Management',
      institution: 'Manipal University Jaipur',
      objective:
        'Analyze how OnePlus applied its marketing mix, value-tier segmentation, and SWOT positioning to scale from a 2013 challenger brand into an established global smartphone and ecosystem competitor.',
      framework:
        'Philip Kotler’s 4Ps Marketing Mix (Product, Price, Place, Promotion), SWOT Analysis, Porter’s Generic Strategies, and Disruptive Innovation.',
      researchApproach:
        'Qualitative case study examining OnePlus’s product tiering, omnichannel distribution, launch communication, and competitive challenges in India and global markets.',
      summary:
        'Marketing Management term paper (DBB1206) evaluating OnePlus’s value-flagship pricing across Flagship and Nord lines, omnichannel retail network, community-driven promotion, and competitive vulnerabilities.',
      keyObservations: [
        'Product & Price Tiering: Balanced flagship models ($600–$800, e.g., OnePlus 9 and OnePlus 11 running OxygenOS) with the 2020 Nord mid-range line ($300–$500) and ecosystem audio accessories (~$150 Buds Pro).',
        'Omnichannel Distribution & Localization: Combined online direct-to-consumer and Amazon partnerships with roughly 2,000 retail stores globally, ~1,000 service centers, and "Make in India" manufacturing.',
        'Community-Led Promotion: Leveraged early invite-only launch scarcity, OnePlus Community forums, global livestreams, and tech creator partnerships.',
        'Competitive Challenges: Highlighted component supplier dependence alongside intense rivalry from Samsung, Apple, Xiaomi, Oppo, and Vivo, and the need for consistent after-sales service.'
      ],
      businessImplications: [
        'Maintain disciplined component cost management to defend value-flagship margins against premium and mid-tier rivals.',
        'Use customer analytics alongside community feedback loops to sharpen regional product launches in India.',
        'Strengthen service-center consistency as product lines expand across smartphones, wearables, audio, and smart TVs.'
      ],
      methodology: [
        '4Ps Marketing Mix strategic breakdown',
        'SWOT evaluation across competitive positioning and operational dependencies',
        'Secondary market and brand positioning review',
        'Consumer perception analysis across product tiers'
      ],
      topics: [
        'Marketing Mix — 4Ps',
        'SWOT Analysis',
        'Consumer Behaviour',
        'Omnichannel Distribution',
        'Brand Positioning'
      ],
      metrics: [
        {
          label: 'Flagship Price Band',
          value: '$600 – $800',
          context: 'Value-flagship positioning tier'
        },
        {
          label: 'Nord Mid-Range Band',
          value: '$300 – $500',
          context: 'Expanded reach from 2020'
        },
        {
          label: 'Global Retail Reach',
          value: '~2,000 Stores',
          numericValue: 2000,
          prefix: '~',
          suffix: ' Stores',
          context: 'Complementing Amazon & D2C online'
        },
        {
          label: 'Service Footprint',
          value: '~1,000 Centers',
          numericValue: 1000,
          prefix: '~',
          suffix: ' Centers',
          context: 'After-sales customer support'
        }
      ],
      tables: [
        {
          id: 'oneplus-4ps-table',
          title: 'OnePlus 4Ps Marketing Mix & Competitive Matrix',
          subtitle: 'Key strategic observations from the DBB1206 Marketing Management paper',
          headers: ['Strategic Dimension', 'Key Study Observations'],
          rows: [
            ['Product', 'Flagship smartphones (OnePlus 9, OnePlus 11 with OxygenOS), Nord mid-range (2020), smart TVs, earbuds, smartwatches'],
            ['Price', 'Penetration pricing across Flagships ($600–$800), Nord mid-range ($300–$500), and Buds Pro (~$150)'],
            ['Place', 'D2C online, Amazon e-commerce partnerships, ~2,000 global retail stores, ~1,000 service centers, "Make in India" production'],
            ['Promotion', 'Invite-only launch scarcity, OnePlus Community forums, product livestreams, tech creator campaigns'],
            ['Strategic Risk', 'Reliance on external semiconductor vendors and competition from Samsung, Apple, Xiaomi, Oppo, and Vivo']
          ]
        }
      ],
      charts: [
        {
          id: 'oneplus-pricing-tiers',
          title: 'Reported Product Tier Positioning (Upper Price Band USD)',
          subtitle: 'Approximate US Dollar segment benchmarks documented in the DBB1206 study',
          items: [
            { label: 'Flagship Series ($600–$800)', value: 800, maxScale: 900, unit: ' USD', note: 'e.g. OnePlus 11' },
            { label: 'Nord Mid-Range Series ($300–$500)', value: 500, maxScale: 900, unit: ' USD', note: 'Launched 2020' },
            { label: 'OnePlus Buds Pro (~$150)', value: 150, maxScale: 900, unit: ' USD', note: 'Ecosystem audio' }
          ]
        }
      ],
      resumeBullets: [
        '4Ps Marketing Mix & Segmentation: Applied Kotler’s 4Ps and SWOT frameworks to evaluate OnePlus’s positioning across Flagship models ($600–$800, e.g., OnePlus 9, OnePlus 11 with OxygenOS), the 2020 Nord mid-range line ($300–$500), and Buds Pro (~$150).',
        'Omnichannel Distribution & Strategy: Analyzed D2C online and Amazon channels alongside ~2,000 global retail stores, ~1,000 service centers, "Make in India" localization, community launch marketing, and competition from Samsung, Apple, Xiaomi, Oppo, and Vivo.'
      ],
      verificationNote:
        'Figures reflect pricing tiers and distribution benchmarks documented in the submitted DBB1206 term paper.'
    }
  ],

  // 8. Event coordination and activities
  coordinationActivities: [
    {
      id: 'muj-online-events',
      title: 'Online Event Coordination & Organizational Support',
      organization: 'Manipal University Jaipur',
      mode: 'University Co-Curricular Activity',
      formalEmploymentRole: false,
      summary:
        'Contributed to organizing online university events at Manipal University Jaipur—handling session planning, scheduling, participant communication, peer collaboration, and structured virtual coordination workflows.',
      workflowStages: [
        {
          step: '01',
          title: 'Planning & Scheduling',
          detail: 'Organized pre-event timelines, session slots, and preparation checklists for online university programs.'
        },
        {
          step: '02',
          title: 'Participant Communication',
          detail: 'Shared timely schedule updates, instructions, and reminders with student participants across digital channels.'
        },
        {
          step: '03',
          title: 'Peer & Team Collaboration',
          detail: 'Coordinated closely with student peers and university organizers to align responsibilities and handoffs.'
        },
        {
          step: '04',
          title: 'Virtual Operations Support',
          detail: 'Assisted with live session flow and structured follow-through to keep virtual events running smoothly.'
        }
      ],
      competencies: [
        'Event Coordination',
        'Planning & Scheduling',
        'Participant Communication',
        'Cross-Team Collaboration',
        'Virtual Workflow Support'
      ],
      resumeBullets: [
        'Supported online university event organization at Manipal University Jaipur across planning, scheduling, and participant communication.',
        'Collaborated with student peers and organizers to maintain structured virtual workflows and timely execution.'
      ]
    }
  ],

  // 8b. University-Level Leadership & Campaign Operations (separate from formal Work Experience)
  universityLeadership: {
    sectionTitle: 'University-Level Leadership & Campaign Operations',
    overview:
      'Directed end-to-end university-level campaign operations across 6 to 10 campaigns, selecting and coordinating teams of 12 to 15 students per campaign while tracking 50 performance indicators in weekly reviews and 320 forms across all initiatives.',
    metrics: [
      { label: 'University Campaigns', value: '~6–10', context: 'End-to-end campaign operations' },
      { label: 'Students per Campaign', value: '~12–15', context: 'Selected & coordinated team' },
      { label: 'Performance Indicators', value: '~50', context: 'Monitored in weekly reviews' },
      { label: 'Forms Coordinated', value: '~320', context: 'Across all campaigns' }
    ],
    talentIdentification: [
      'Identified suitable student candidates based on communication, confidence, public-speaking ability, presentation skills, interpersonal abilities, and individual potential.',
      'Selected and deployed team members into structured campaign roles aligned with their strengths.'
    ],
    operationsManagement: [
      'Managed team coordination, planning, resource identification, task allocation, delegation, execution oversight, and output monitoring.',
      'Coordinated weekly performance reviews and monitored ~50 performance indicators to keep execution on track.',
      'Coordinated ~320 forms across all campaigns covering registration, participation, feedback, and campaign-related data collection.',
      'Worked closely with faculty members, HODs, and mentors, receiving appreciation for leadership and campaign execution.'
    ],
    campaigns: [
      {
        id: 'pepsico',
        brand: 'PepsiCo',
        label: 'University-level campaign associated with PepsiCo',
        role: 'Campaign Operations & Team Coordination',
        teamSize: '~12–15 students',
        summary:
          'Led university-level campaign planning, student team selection, task delegation, and execution oversight for campus activities associated with PepsiCo.',
        focusAreas: ['Team Selection & Deployment', 'Task Allocation', 'Execution Oversight'],
        details: [
          'Campaign context: University-level campus activation associated with PepsiCo as part of ~6–10 coordinated student-led brand campaigns.',
          'Role & responsibilities: Directed end-to-end campaign operations, campus scheduling, and on-ground execution oversight.',
          'Team selection & deployment: Evaluated and deployed ~12–15 students based on communication, confidence, and interpersonal readiness.',
          'Team coordination & task allocation: Assigned clear booth, outreach, and registration roles with structured handoffs.',
          'Planning, monitoring & follow-up: Tracked ~50 weekly performance indicators and contributed to ~320 forms across campaigns, earning HOD and faculty appreciation.',
          'Relevant skills demonstrated: Operational Planning, Team Leadership, Delegation, Stakeholder Communication.'
        ]
      },
      {
        id: 'nykaa',
        brand: 'Nykaa',
        label: 'University-level campaign associated with Nykaa',
        role: 'Campaign Operations & Team Coordination',
        teamSize: '~12–15 students',
        summary:
          'Coordinated student teams, resource planning, and weekly review tracking for university-level campaign activities associated with Nykaa.',
        focusAreas: ['Resource Identification', 'Team Coordination', 'Weekly Review Tracking'],
        details: [
          'Campaign context: University-level engagement campaign associated with Nykaa focused on structured student outreach.',
          'Role & responsibilities: Managed campaign operations, resource identification, and faculty/mentor alignment.',
          'Team selection & deployment: Selected ~12–15 students with strong presentation, public-speaking, and interpersonal skills.',
          'Team coordination & task allocation: Distributed outreach, engagement, and data-collection duties across student sub-teams.',
          'Planning, monitoring & follow-up: Conducted weekly performance reviews (~50 indicators) and maintained registration/feedback form pipelines.',
          'Relevant skills demonstrated: Resource Planning, Cross-Team Coordination, Performance Tracking, Event Execution.'
        ]
      },
      {
        id: 'lakme',
        brand: 'Lakmé',
        label: 'University-level campaign associated with Lakmé',
        role: 'Campaign Operations & Team Coordination',
        teamSize: '~12–15 students',
        summary:
          'Managed student team deployment, communication workflows, and output monitoring for university-level campaign activities associated with Lakmé.',
        focusAreas: ['Talent Deployment', 'Communication Workflows', 'Output Monitoring'],
        details: [
          'Campaign context: University-level campus campaign associated with Lakmé requiring polished student representation.',
          'Role & responsibilities: Oversaw student deployment, communication workflows, and daily execution standards.',
          'Team selection & deployment: Identified ~12–15 confident student presenters suited for high-engagement campus interactions.',
          'Team coordination & task allocation: Structured shift schedules, briefing notes, and role-specific deliverables.',
          'Planning, monitoring & follow-up: Monitored output quality against weekly review benchmarks and feedback form targets.',
          'Relevant skills demonstrated: Talent Identification, Workflow Structuring, Quality Oversight, Interpersonal Leadership.'
        ]
      },
      {
        id: 'samsung',
        brand: 'Samsung',
        label: 'University-level campaign associated with Samsung',
        role: 'Campaign Operations & Team Coordination',
        teamSize: '~12–15 students',
        summary:
          'Oversaw campaign scheduling, delegation, and structured student coordination for university-level campaign activities associated with Samsung.',
        focusAreas: ['Planning & Scheduling', 'Delegation', 'Performance Monitoring'],
        details: [
          'Campaign context: University-level campus campaign associated with Samsung involving coordinated student-led demonstrations.',
          'Role & responsibilities: Directed campaign scheduling, task delegation, and operational readiness.',
          'Team selection & deployment: Recruited and deployed ~12–15 students demonstrating strong communication and presentation clarity.',
          'Team coordination & task allocation: Balanced team workloads across campus touchpoints and registration desks.',
          'Planning, monitoring & follow-up: Tracked weekly performance indicators (~50 metrics) and ensured timely form/data submissions.',
          'Relevant skills demonstrated: Schedule Management, Structured Delegation, Operational Discipline, Team Accountability.'
        ]
      },
      {
        id: 'hdfc-mf',
        brand: 'HDFC Mutual Fund',
        label: 'University-level campaign associated with HDFC Mutual Fund',
        role: 'End-to-End Campaign Management & Execution Oversight',
        teamSize: '~12–15 students',
        summary:
          'Handled end-to-end campaign management and execution oversight—identifying and selecting students, managing responsibilities, planning, allocating resources, and monitoring progress and output.',
        focusAreas: ['End-to-End Oversight', 'Resource Allocation', 'Team Output Monitoring'],
        details: [
          'Campaign context: University-level financial awareness campaign associated with HDFC Mutual Fund.',
          'Role & responsibilities: Handled end-to-end campaign management, resource allocation, and execution oversight.',
          'Team selection & deployment: Identified and selected ~12–15 students capable of explaining financial concepts clearly.',
          'Team coordination & task allocation: Selected student team members handled awareness activity using campaign documents on HDFC Mutual Fund, Balanced Funds, Equity Funds, and ~3–4 additional fund categories.',
          'Planning, monitoring & follow-up: Monitored progress, weekly performance indicators, and form collection, earning recognition from HODs, faculty, and mentors.',
          'Relevant skills demonstrated: End-to-End Campaign Management, Resource Allocation, Financial Awareness Coordination, Execution Oversight.'
        ]
      }
    ],
    resumeBullets: [
      'Managed ~6–10 university-level campaigns associated with PepsiCo, Nykaa, Lakmé, Samsung, and HDFC Mutual Fund, leading ~12–15 students per campaign.',
      'Identified, selected, and deployed student candidates based on communication, confidence, public-speaking, presentation, and interpersonal skills.',
      'Directed planning, resource identification, task allocation, delegation, weekly performance reviews (~50 indicators), and ~320 forms across all campaigns; recognized by faculty, HODs, and mentors.'
    ]
  },

  // 9. Certifications (populate only when actual certificates exist)
  certifications: [] as {
    id: string;
    name: string;
    issuer: string;
    completionDate?: string;
    credentialUrl?: string;
    verified: boolean;
  }[],

  // 10. Career interests & early-career status
  experienceAndEmployment: {
    hasCorporateWorkExperience: false,
    hasInternships: false,
    employmentStatus:
      'Early-career candidate available for full-time entry-level roles following completion of BBA coursework in October 2026.',
    targetRoles: [
      'HR Coordinator',
      'People Operations Associate',
      'Talent Acquisition Coordinator',
      'Recruitment Coordinator',
      'Employee Engagement Coordinator',
      'Business Operations Executive',
      'Operations Coordinator',
      'Administrative Operations',
      'Management Trainee',
      'Organizational Coordination'
    ],
    workExperienceNote:
      'Early-career professional with university-level campaign leadership, talent identification, academic research projects, and office productivity skills; no prior formal corporate employment or internship.',
    careerInterestsSummary:
      'HR management, human resource operations, people operations, talent acquisition coordination, employee engagement, business operations, operations coordination, administrative operations, and management trainee tracks.'
  },

  // Non-redundant academic & research highlights (distinct from Education score cards)
  achievements: [
    {
      id: 'npa-research-capstone',
      title: '10-Year Public Sector Bank Asset Quality Study',
      context: 'BBA Finance Research · Manipal University Jaipur',
      metric: 'Top 10 PSBs',
      description:
        'Analyzed multi-year GNPA, NNPA, PCR, ROA, and ROE relationships across leading Indian Public Sector Banks alongside IBC and ARC recovery channels.',
      verified: true
    },
    {
      id: 'oneplus-marketing-study',
      title: 'OnePlus Global 4Ps & Competitive Strategy Study',
      context: 'DBB1206 Marketing Management · Case Analysis',
      metric: '4Ps & SWOT',
      description:
        'Examined flagship-to-Nord tier segmentation, D2C and Amazon channel partnerships, and community-led market positioning.',
      verified: true
    },
    {
      id: 'university-event-coordination',
      title: 'Online University Event Organization Support',
      context: 'Manipal University Jaipur · Co-Curricular Contribution',
      metric: 'Virtual Coordination',
      description:
        'Coordinated session schedules, participant communications, and peer team workflows for online university programs.',
      verified: true
    }
  ],

  // 11. Languages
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

  hobbies: [] as {
    name: string;
    category: string;
    verified: boolean;
  }[],

  // 12. Contact information & social links
  contactAndPortfolio: {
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

  completenessChecklist: [
    {
      field: 'BBA Coursework Completion Timeline',
      section: 'Education',
      status: 'verified' as const,
      note: 'Online BBA (General Management) at Manipal University Jaipur, July 2023 – October 2026.'
    },
    {
      field: 'BBA Calculated Cumulative SGPA',
      section: 'Education',
      status: 'needs_clarification' as const,
      note: '8.32 / 10 calculated credit-weighted cumulative SGPA (retain SGPA label; do not convert to CGPA or assert formal convocation award date without official MUJ transcript).'
    },
    {
      field: 'Class XII & Class X Records',
      section: 'Education',
      status: 'verified' as const,
      note: 'Class XII (JAC, Apr 2021 – May 2023, First Division, 342/500 · 68.4%); Class X (CBSE, Apr 2013 – Apr 2020, 62.8%).'
    },
    {
      field: 'Academic Projects',
      section: 'Projects',
      status: 'verified' as const,
      note: 'NPA Banking Capstone Report (Guide: Mr. Dhruv Kumar) and OnePlus DBB1206 Marketing Study.'
    },
    {
      field: 'Certifications & Hobbies',
      section: 'Optional',
      status: 'pending_user_input' as const,
      note: 'Unpopulated — omitted cleanly from public UI when empty.'
    }
  ]
};

/**
 * Internal-only source-of-truth verification registry (Phase 2).
 * Kept outside verifiedProfile so Vite tree-shakes it from public frontend bundles.
 */
export const internalVerificationFactTable: VerificationFactRecord[] = [
    {
      factId: 'FACT-001',
      verifiedFact: 'Identity & Location',
      exactValue: 'Pawan Kumar Verma · Ranchi, Jharkhand, India',
      sourceDocument: 'Portfolio source records & LinkedIn profile screenshot',
      status: 'VERIFIED',
      confidence: 'High',
      approvedWording: 'Pawan Kumar Verma is an early-career Business Administration graduate based in Ranchi, Jharkhand, India.'
    },
    {
      factId: 'FACT-002',
      verifiedFact: 'BBA Program, Mode & Coursework Timeline',
      exactValue: 'Bachelor of Business Administration (General Management), Online Mode, Manipal University Jaipur',
      startDate: 'July 2023',
      endDate: 'October 2026',
      sourceDocument: 'LinkedIn Education screenshot (media_1795793060235_401f9d95.png)',
      status: 'VERIFIED',
      confidence: 'High',
      approvedWording: 'Pawan completed his Bachelor of Business Administration (BBA) in General Management through Manipal University Jaipur’s online mode (July 2023 – October 2026).'
    },
    {
      factId: 'FACT-003',
      verifiedFact: 'BBA Score & Terminology',
      exactValue: '8.32 / 10 (Calculated credit-weighted cumulative SGPA across six semesters)',
      startDate: 'July 2023',
      endDate: 'October 2026',
      sourceDocument: 'LinkedIn Education screenshot & portfolio records',
      status: 'PARTIALLY VERIFIED',
      confidence: 'Medium',
      approvedWording: 'His academic score across six semesters is a calculated cumulative SGPA of 8.32 / 10 (SGPA, not an official CGPA).',
      discrepancyNote: 'No official MUJ consolidated transcript PDF exists in the workspace; preserve SGPA label rather than relabeling to CGPA.'
    },
    {
      factId: 'FACT-004',
      verifiedFact: 'Formal Result Declaration & Degree Award Date',
      exactValue: 'Not documented in workspace artifacts (coursework completion confirmed Oct 2026)',
      endDate: 'October 2026',
      sourceDocument: 'LinkedIn Education screenshot',
      status: 'UNVERIFIED',
      confidence: 'Low',
      approvedWording: 'His six-semester BBA coursework finished in October 2026; formal university result-declaration and degree-conferral certificate dates are not recorded here.'
    },
    {
      factId: 'FACT-005',
      verifiedFact: 'Class XII Institution, Stream, Timeline & Division',
      exactValue: 'Senior Secondary Education (Class XII), Arts / Humanities — B.D.A. Inter College, Pichhri, Bermo (JAC Ranchi), First Division',
      startDate: 'April 2021',
      endDate: 'May 2023',
      sourceDocument: 'LinkedIn Education screenshot',
      status: 'VERIFIED',
      confidence: 'High',
      approvedWording: 'He passed Class XII (Arts / Humanities) under JAC Ranchi at B.D.A. Inter College, Pichhri, Bermo in May 2023 with First Division.'
    },
    {
      factId: 'FACT-006',
      verifiedFact: 'Class XII Exact Marks & Percentage',
      exactValue: '342 / 500 (68.4%)',
      endDate: 'May 2023',
      sourceDocument: 'User-provided portfolio data (LinkedIn confirms First Division)',
      status: 'PARTIALLY VERIFIED',
      confidence: 'Medium',
      approvedWording: 'He scored 342 / 500 (68.4%, First Division) in Class XII under JAC in 2023.',
      discrepancyNote: 'Original JAC marksheet PDF/photo is not uploaded in workspace artifacts.'
    },
    {
      factId: 'FACT-007',
      verifiedFact: 'Class X Board, School, Timeline & Percentage',
      exactValue: 'Secondary School Certificate (Class X), General Studies — Bharat Singh Public School, Bermo, Bokaro (CBSE), 62.8%',
      startDate: 'April 2013',
      endDate: 'April 2020',
      sourceDocument: 'LinkedIn Education screenshot & portfolio data',
      status: 'VERIFIED',
      confidence: 'High',
      approvedWording: 'He passed Class X under CBSE at Bharat Singh Public School, Bokaro in April 2020 with 62.8%.'
    },
    {
      factId: 'FACT-008',
      verifiedFact: 'NPA Banking Research Report',
      exactValue: 'Analysis of Non-Performing Assets and Their Impact on the Profitability of Public Sector Banks in India (Guide: Mr. Dhruv Kumar, 64 pp.)',
      sourceDocument: 'NPA Project PDF (media_1795793012578_1f35091b.pdf)',
      status: 'CONFLICTING',
      confidence: 'High',
      approvedWording: 'Academic BBA research report (non-employment) guided by Mr. Dhruv Kumar evaluating Top 10 Indian PSBs (2011–2023 / 2015–2023 ratios).',
      discrepancyNote: 'Cover p.6 uses shorter title ("An Analytical Study..."); draft front matter lists conflicting survey sizes (50 vs 100), so ambiguous survey counts are omitted.'
    },
    {
      factId: 'FACT-009',
      verifiedFact: 'OnePlus Marketing Management Study',
      exactValue: 'OnePlus — Marketing Management Term Paper (DBB1206, 15 pp.)',
      sourceDocument: 'DBB1206 Term Paper PDF (media_1795792813206_cb849d8b.pdf)',
      status: 'VERIFIED',
      confidence: 'High',
      approvedWording: 'Academic term paper (DBB1206, non-employment) evaluating OnePlus 4Ps, SWOT, pricing tiers, ~2,000 retail stores, and ~1,000 service centers.'
    },
    {
      factId: 'FACT-010',
      verifiedFact: 'Corporate Employment & Internships',
      exactValue: 'None (0 corporate jobs, 0 internships)',
      sourceDocument: 'Portfolio & LinkedIn records',
      status: 'VERIFIED',
      confidence: 'High',
      approvedWording: 'Pawan is an early-career candidate with no prior corporate employment or internship experience.'
    },
    {
      factId: 'FACT-011',
      verifiedFact: 'Online Event Coordination Support',
      exactValue: 'Co-curricular online university event organization support at Manipal University Jaipur',
      sourceDocument: 'Portfolio records (non-employment co-curricular activity; undated)',
      status: 'PARTIALLY VERIFIED',
      confidence: 'Medium',
      approvedWording: 'Pawan supported online university event coordination at Manipal University Jaipur across scheduling, participant communication, and virtual workflows; this was an academic co-curricular activity, not a formal job.'
    },
    {
      factId: 'FACT-012',
      verifiedFact: 'Skills & Proficiencies',
      exactValue: 'Intermediate MS Excel, MS Word, MS PowerPoint, Business Management domains',
      sourceDocument: 'Portfolio & coursework records',
      status: 'VERIFIED',
      confidence: 'High',
      approvedWording: 'Practical tools include Intermediate MS Excel, MS Word, MS PowerPoint, and Digital Documentation alongside BBA coursework in Operations, Marketing, Finance, HR, and Analytics.'
    },
    {
      factId: 'FACT-013',
      verifiedFact: 'Languages Spoken',
      exactValue: 'Hindi (Native Proficiency), English (Fluent Proficiency)',
      sourceDocument: 'Portfolio records',
      status: 'VERIFIED',
      confidence: 'High',
      approvedWording: 'Hindi (Native Proficiency) and English (Fluent Proficiency).'
    },
    {
      factId: 'FACT-014',
      verifiedFact: 'External Certifications',
      exactValue: 'None recorded',
      sourceDocument: 'Portfolio records (certifications: [])',
      status: 'UNVERIFIED',
      confidence: 'High',
      approvedWording: 'No external professional certifications are listed in his profile yet.'
    },
    {
      factId: 'FACT-015',
      verifiedFact: 'Hobbies & Interests',
      exactValue: 'None listed',
      sourceDocument: 'Portfolio records (hobbies: [])',
      status: 'UNVERIFIED',
      confidence: 'High',
      approvedWording: 'No personal hobbies are listed in his current profile.'
    },
    {
      factId: 'FACT-016',
      verifiedFact: 'Contact & Links',
      exactValue: 'pawanverma.me@gmail.com | +91 6205739092 | linkedin.com/in/pawanvermame | https://pawan-portfolio-liart.vercel.app/',
      sourceDocument: 'Portfolio configuration & live Vercel app',
      status: 'VERIFIED',
      confidence: 'High',
      approvedWording: 'Email pawanverma.me@gmail.com, call +91 6205739092, visit LinkedIn (linkedin.com/in/pawanvermame), or view his portfolio at https://pawan-portfolio-liart.vercel.app/.'
    },
    {
      factId: 'FACT-017',
      verifiedFact: 'Private Identifiers (Roll / Registration Numbers)',
      exactValue: 'Confidential — never expose',
      sourceDocument: 'Academic report front pages',
      status: 'VERIFIED',
      confidence: 'High',
      approvedWording: 'Private university roll and registration numbers are kept confidential.'
    }
  ];
