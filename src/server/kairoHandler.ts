import { GoogleGenAI } from '@google/genai/web';
import { buildKairoKnowledgeBase } from '../data/kairoContext';
import { profileData } from '../data/profile';
import { verifiedProfile } from '../data/verifiedProfile';

export interface KairoHistoryItem {
  role: 'user' | 'assistant';
  content: string;
}

export interface KairoRequestInput {
  message: string;
  history?: KairoHistoryItem[];
}

export type KairoIntent =
  | 'Greeting'
  | 'SmallTalk'
  | 'PrivateIdGuard'
  | 'Profile'
  | 'Education'
  | 'Skills'
  | 'Projects'
  | 'Coordination'
  | 'Certifications'
  | 'Contact'
  | 'GeneralQuestions'
  | 'Unknown';

const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 20;
const rateBuckets = new Map<string, number[]>();

export function checkRateLimit(clientKey: string, now = Date.now()): {
  allowed: boolean;
  retryAfterSec: number;
} {
  const existing = rateBuckets.get(clientKey) ?? [];
  const recent = existing.filter((ts) => now - ts < RATE_WINDOW_MS);

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000));
    rateBuckets.set(clientKey, recent);
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  rateBuckets.set(clientKey, recent);
  return { allowed: true, retryAfterSec: 0 };
}

export function validateKairoPayload(raw: unknown):
  | { ok: true; data: KairoRequestInput }
  | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Request body must be a JSON object.' };
  }

  const body = raw as Record<string, unknown>;
  if (typeof body.message !== 'string') {
    return { ok: false, error: 'Message must be a non-empty string.' };
  }

  const cleanedMessage = body.message.replace(/[\u0000-\u001F\u007F]/g, ' ').trim();
  if (!cleanedMessage) {
    return { ok: false, error: 'Please enter a question for Kairo.' };
  }
  if (cleanedMessage.length > 500) {
    return { ok: false, error: 'Message exceeds the 500-character limit.' };
  }

  const history: KairoHistoryItem[] = [];
  if (Array.isArray(body.history)) {
    for (const entry of body.history.slice(-10)) {
      if (
        entry &&
        typeof entry === 'object' &&
        ((entry as Record<string, unknown>).role === 'user' ||
          (entry as Record<string, unknown>).role === 'assistant') &&
        typeof (entry as Record<string, unknown>).content === 'string'
      ) {
        history.push({
          role: (entry as Record<string, unknown>).role as 'user' | 'assistant',
          content: ((entry as Record<string, unknown>).content as string)
            .replace(/[\u0000-\u001F\u007F]/g, ' ')
            .trim()
            .slice(0, 600)
        });
      }
    }
  }

  return { ok: true, data: { message: cleanedMessage, history } };
}

function getEnv(name: string): string | undefined {
  const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
  return proc?.env?.[name];
}

function isPrivateIdentifierQuery(query: string): boolean {
  return /\b(roll\s*no|roll\s*number|registration\s*no|reg\.?\s*no|student\s*id|enrol+ment)\b/i.test(
    query
  );
}

const TYPO_MAP: Record<string, string> = {
  helo: 'hello',
  hlo: 'hello',
  hii: 'hi',
  hiii: 'hi',
  heyy: 'hey',
  heyyy: 'hey',
  hy: 'hi',
  hyy: 'hi',
  hyyy: 'hi',
  hw: 'how',
  hru: 'how are you',
  hyd: 'how are you doing',
  hows: "how's",
  doin: 'doing',
  doiing: 'doing',
  gm: 'good morning',
  ge: 'good evening',
  gn: 'good night',
  gud: 'good',
  mrng: 'morning',
  evng: 'evening',
  thx: 'thanks',
  thnx: 'thanks',
  thanku: 'thank you',
  ty: 'thanks',
  okie: 'okay',
  oky: 'okay',
  alrite: 'alright',
  wht: 'what',
  abt: 'about',
  educaton: 'education',
  eductaion: 'education',
  edcuation: 'education',
  degre: 'degree',
  manpal: 'manipal',
  manipall: 'manipal',
  semister: 'semester',
  skils: 'skills',
  skil: 'skill',
  exel: 'excel',
  excell: 'excel',
  proejct: 'project',
  proejcts: 'projects',
  projct: 'project',
  projcts: 'projects',
  reasearch: 'research',
  certficate: 'certificate',
  certficates: 'certificates',
  certifcate: 'certificate',
  certificationss: 'certifications',
  cordination: 'coordination',
  coordinaton: 'coordination',
  evnt: 'event',
  evnts: 'events',
  experince: 'experience',
  expereince: 'experience',
  langauge: 'language',
  langauges: 'languages',
  contct: 'contact',
  linkdin: 'linkedin',
  linkdn: 'linkedin',
  hobies: 'hobbies',
  hoby: 'hobby',
  achievment: 'achievement',
  achievments: 'achievements'
};

const FUZZY_KEYWORDS: Record<string, string> = {
  education: 'education',
  manipal: 'manipal',
  degree: 'degree',
  semester: 'semester',
  skills: 'skills',
  excel: 'excel',
  office: 'office',
  projects: 'projects',
  project: 'project',
  research: 'research',
  oneplus: 'oneplus',
  coordination: 'coordination',
  leadership: 'leadership',
  certificates: 'certificates',
  certifications: 'certifications',
  experience: 'experience',
  languages: 'languages',
  hobbies: 'hobbies',
  achievements: 'achievements',
  contact: 'contact',
  linkedin: 'linkedin'
};

function editDistanceAtMostOne(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  if (a === b) return true;
  let i = 0;
  let j = 0;
  let diffs = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i += 1;
      j += 1;
    } else {
      diffs += 1;
      if (diffs > 1) return false;
      if (a.length > b.length) i += 1;
      else if (b.length > a.length) j += 1;
      else {
        i += 1;
        j += 1;
      }
    }
  }
  return diffs + (a.length - i) + (b.length - j) <= 1;
}

export function normalizeQuery(raw: string): string {
  const lowered = raw
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^\w\s'+-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return lowered
    .split(' ')
    .map((tok) => {
      if (TYPO_MAP[tok]) return TYPO_MAP[tok];
      if (tok.length >= 4) {
        for (const [target, canonical] of Object.entries(FUZZY_KEYWORDS)) {
          if (editDistanceAtMostOne(tok, target)) return canonical;
        }
      }
      return tok;
    })
    .join(' ');
}

function getLastTopicFromHistory(history: KairoHistoryItem[]): KairoIntent | null {
  for (let i = history.length - 1; i >= 0; i -= 1) {
    const content = history[i].content.toLowerCase();
    if (history[i].role === 'assistant') {
      if (content.includes('non-performing assets') || content.includes('oneplus')) {
        return 'Projects';
      }
      if (content.includes('manipal university jaipur') && content.includes('sgpa')) {
        return 'Education';
      }
      if (content.includes('ms excel') || content.includes('practical proficiency')) {
        return 'Skills';
      }
      if (content.includes('event coordination')) {
        return 'Coordination';
      }
      if (content.includes('certifications')) {
        return 'Certifications';
      }
      if (content.includes('pawanverma.me@gmail.com')) {
        return 'Contact';
      }
    }
  }
  return null;
}

function classifyCasualIntent(q: string): 'Greeting' | 'SmallTalk' | null {
  const normalized = q
    .replace(/\b(?:h+i+|h+y+|h+e+l+o+|h+e+y+)\b/gi, (m) => (m[1]?.toLowerCase() === 'e' && m.toLowerCase().includes('l') ? 'hello' : m[1]?.toLowerCase() === 'e' ? 'hey' : 'hi'))
    .replace(/\b(?:good\s+)?(?:mrng|morning)\b/gi, 'good morning')
    .replace(/\b(?:good\s+)?(?:afternoon)\b/gi, 'good afternoon')
    .replace(/\b(?:good\s+)?(?:evng|evening)\b/gi, 'good evening')
    .trim();

  // Small-talk phrases (including mixed greeting + small talk such as "hy how are you" or "hey, how's it going?")
  const smallTalkPatterns: RegExp[] = [
    /\bhow\s*(?:are|r)\s*(?:you|u|ya)(?:\s+(?:doing|feeling))?(?:\s+today)?\b/i,
    /\bhow\s*(?:'s|s|\s+is)\s*(?:it\s+going|everything|life|your\s+day|ur\s+day)\b/i,
    /\bhow\s*(?:have\s+(?:you|u)\s+been|(?:are|r)\s*things|(?:you|u)\s+doing)\b/i,
    /\bhope\s+(?:you\s*(?:'re|re|are)\s+|u\s*(?:r|are)\s+|you\s+)?(?:doing\s+)?(?:well|good|great|fine|okay)\b/i,
    /\b(?:all|everything)\s*(?:is\s*)?(?:well|good|ok|okay|great|fine)\b/i,
    /\b(?:what\s*(?:'s|s|\s+is)?\s*up|wassup|wasup|sup)\b/i,
    /\b(?:thanks|thank\s*(?:you|u))(?:\s+(?:a\s+lot|so\s+much|very\s+much|kairo))?\b/i,
    /\b(?:nice\s+(?:to\s+)?(?:meet|chat(?:ting)?|talk(?:ing)?)(?:\s+(?:to|with)\s+(?:you|u))?)\b/i,
    /\b(?:bye+|good\s*bye+|cya|see\s*(?:you|ya)(?:\s+(?:soon|later))?|take\s+care|have\s+a\s+(?:nice|good|great)\s+day)\b/i,
    /^(?:(?:hi|hello|hey|yo|namaste|greetings|good\s*(?:morning|afternoon|evening|night))(?:\s+(?:there|kairo|assistant|bot|ai))?\s+)*(?:ok+|okay+|alright+|cool+|nice+|great+|awesome+|got\s*it|sounds\s*good|no\s*problem|np|fine+)(?:\s+(?:kairo|thanks|thank\s*you))?$/i
  ];

  const greetingPart = /\b(?:hi|hello|hey|yo|namaste|greetings|good\s*(?:morning|afternoon|evening|night))\b/gi;
  const fillerTokens = new Set(['there', 'kairo', 'assistant', 'bot', 'ai', 'and', 'so', 'too', 'today', 'buddy', 'mate', 'friend', 'please', 'pls', 'am', 'doing', 'you', 'i', "i'm", 'im', 'just', 'very', 'really']);

  for (const rx of smallTalkPatterns) {
    if (rx.test(normalized)) {
      let stripped = normalized.replace(new RegExp(rx.source, 'gi'), ' ');
      for (const extraRx of smallTalkPatterns.slice(0, 9)) {
        stripped = stripped.replace(new RegExp(extraRx.source, 'gi'), ' ');
      }
      stripped = stripped.replace(greetingPart, ' ').trim();
      const leftovers = stripped ? stripped.split(/\s+/).filter((t) => t && !fillerTokens.has(t.toLowerCase())) : [];
      if (leftovers.length === 0) {
        return 'SmallTalk';
      }
    }
  }

  // Pure Greetings (single or repeated greetings with optional recipient/fillers)
  const withoutGreetings = normalized.replace(greetingPart, ' ').trim();
  const greetingLeftovers = withoutGreetings
    ? withoutGreetings.split(/\s+/).filter((t) => t && !fillerTokens.has(t.toLowerCase()))
    : [];
  if (greetingPart.test(normalized) && greetingLeftovers.length === 0) {
    return 'Greeting';
  }

  return null;
}

function classifyPortfolioTopic(q: string): KairoIntent | null {
  if (
    /\b(certifications?|certs?|badges?|licenses?|diplomas?)\b/.test(q) ||
    (/\bcertificates?\b/.test(q) && !/\b(degree|convocation|award\w*|bba|manipal|class\s*x|school)\b/.test(q))
  ) {
    return 'Certifications';
  }

  if (/\b(projects?|npa\w*|banks?|oneplus|term papers?|dbb1206|research|4ps|swot|roa|roe|pcr|ibc|case stud\w*|analy[sz]\w+)\b/.test(q)) {
    return 'Projects';
  }

  if (/\b(events?|coordination|coordinating|leadership|organis\w*|organiz\w*|extracurricular\w*|co[- ]?curricular)\b/.test(q)) {
    return 'Coordination';
  }

  if (/\b(skills?|technical|excel|ms\s*office|word|powerpoint|competenc\w*|strengths?|strongest|tools?|computer|business\s+concepts?|management\s+concepts?)\b/.test(q)) {
    return 'Skills';
  }

  if (
    /\b(education|manipal|bba|sgpa|cgpa|gpa|score|degree|college|school|xii|12(?:th)?|10(?:th)?|class\s*x|class\s*xii|jac|cbse|marks|percentage|semesters?|study|studied|studying|coursework|duration|transcript|convocation|academic\s+(background|record|timeline))\b/.test(
      q
    ) ||
    /\b(when|join\w*|start\w*|complet\w*|pass\w*|finish\w*|award\w*)\b.*\b(course|bba|degree|manipal|college|class\s*x|class\s*xii|10(?:th)?|12(?:th)?|school)\b/.test(
      q
    )
  ) {
    return 'Education';
  }

  if (/\b(contact|email|mail|phone|mobile|call|reach|linkedin|github|portfolio|website|live\s*link|location|ranchi|hire|resume|cv|recruiter)\b/.test(q)) {
    return 'Contact';
  }

  if (/\b(languages?|hindi|english|hobbies|hobby|personal\s*interests?|free\s*time|achievements?|awards?|highlights?|who\s*(built|made|created)\s*you|what\s*can\s*you\s*do|help)\b/.test(q)) {
    return 'GeneralQuestions';
  }

  if (
    /\b(about\s*(pawan|him)|tell\s*me\s*about\s*(pawan|him)|who\s*is\s*pawan|introduce|overview|summary|background|profile|fresher|work\s*experience|experience|internships?|jobs?|target\s*roles?|roles?|career\s*interests?|opportunities|seeking|interested\s+in|employment)\b/.test(
      q
    )
  ) {
    return 'Profile';
  }

  return null;
}

export function classifyIntent(rawQuery: string, history: KairoHistoryItem[] = []): KairoIntent {
  const q = normalizeQuery(rawQuery);

  if (isPrivateIdentifierQuery(q)) {
    return 'PrivateIdGuard';
  }

  // Genuine portfolio topics take priority over small talk if a message asks about Pawan too (e.g., "Hi how are you, what are his skills?")
  const portfolioIntent = classifyPortfolioTopic(q);
  if (portfolioIntent) {
    return portfolioIntent;
  }

  // Greetings & Small Talk (before clarification and history continuation)
  const casualIntent = classifyCasualIntent(q);
  if (casualIntent) {
    return casualIntent;
  }

  // Follow-up continuation cues using immediate conversation context
  if (
    history.length > 0 &&
    /\b(more|details|elaborate|explain|findings|results|that|this|second\s*one|first\s*one|else|what\s*about)\b/.test(
      q
    )
  ) {
    const prev = getLastTopicFromHistory(history);
    if (prev) return prev;
  }

  return 'Unknown';
}

/**
 * Context-aware conversational responder using strictly verified profileData.
 */
export function buildConversationalReply(
  rawQuery: string,
  history: KairoHistoryItem[] = []
): string {
  const q = normalizeQuery(rawQuery);
  const intent = classifyIntent(rawQuery, history);

  if (intent === 'PrivateIdGuard') {
    const alsoCerts = /\b(certif\w*)\b/.test(q);
    if (alsoCerts) {
      return 'I cannot share private academic identifiers such as university roll numbers or registration numbers.\n\nRegarding certifications: no external certifications are listed in Pawan’s profile. His academic qualifications include his completed online BBA in General Management at Manipal University Jaipur (July 2023 – October 2026; 8.32 / 10 calculated cumulative SGPA), Class XII First Division (68.4%), and Class X (62.8%).';
    }
    return 'I cannot share private academic identifiers such as university roll numbers or registration numbers. Feel free to ask about Pawan’s education, skills, academic projects, or university coordination activities instead!';
  }

  if (intent === 'Greeting') {
    if (/\bgood\s*morning\b/i.test(q)) {
      return 'Good morning! 👋 Welcome. What would you like to know about Pawan?';
    }
    if (/\bgood\s*afternoon\b/i.test(q)) {
      return 'Good afternoon! 👋 Welcome. What would you like to know about Pawan?';
    }
    if (/\bgood\s*evening\b/i.test(q)) {
      return 'Good evening! 👋 Welcome. What would you like to know about Pawan?';
    }
    if (history.some((m) => m.role === 'assistant')) {
      return 'Hey again! 👋 What else would you like to know about Pawan?';
    }
    return 'Hey! 👋 Welcome. What would you like to know about Pawan?';
  }

  if (intent === 'SmallTalk') {
    if (
      /how\s*(are|r)\s*(you|u|ya)|how\s*('s|s|\s+is)\s*(it\s+going|everything|life|your\s+day|ur\s+day)|how\s*(are|r)\s*things|how\s*(you|u)\s+(doing|doin)|how\s*have\s*(you|u)\s*been|hope\s+(you|u).*(well|good|great|fine|okay)/i.test(
        q
      )
    ) {
      return "I'm doing great, thanks for asking! 😊 How can I help you today?";
    }
    if (/all\s*(is\s*)?(well|good|ok|okay)|everything\s*(is\s*)?(good|ok|okay|well)/i.test(q)) {
      return 'All good here! 😊 What can I help you explore?';
    }
    if (/what\s*('s|s|\s+is)?\s*up|wassup|wasup|\bsup\b/i.test(q)) {
      return "Not much—just ready to help you explore Pawan's portfolio! What would you like to check?";
    }
    if (/thanks|thank\s*(you|u)|thx|\bty\b/i.test(q)) {
      return "You're welcome! Happy to help.";
    }
    if (/nice\s+(?:to\s+)?(?:meet|chat|talk)/i.test(q)) {
      return 'Nice to meet you too! 😊 What would you like to explore about Pawan?';
    }
    if (/bye|good\s*bye|cya|see\s*(you|ya)|take\s+care/i.test(q)) {
      return 'Goodbye! Thanks for exploring Pawan’s portfolio.';
    }
    return 'Sounds good! Let me know anytime if you want to explore Pawan’s education, projects, skills, or contact details.';
  }

  if (intent === 'Certifications') {
    return 'No external certifications are currently listed in Pawan’s profile. His documented academic qualifications include completing the online BBA (General Management) program at Manipal University Jaipur (July 2023 – October 2026; 8.32 / 10 calculated cumulative SGPA), Class XII Arts First Division (2023, 68.4%), and Class X (2020, 62.8%).';
  }

  if (intent === 'Projects') {
    const npa = profileData.projects[0];
    const op = profileData.projects[1];
    const asksNpa = /\b(npa\w*|bank\w*|roa|roe|pcr|ibc|first\s*one)\b/.test(q);
    const asksOnePlus = /\b(oneplus|4ps|swot|marketing|dbb1206|second\s*one)\b/.test(q);
    const asksAcademicVsProf = /\b(academic|professional|client|commercial|corporate|employment|were\s+these)\b/.test(q);
    const asksBanks = /\b(which\s+banks?|banks?\s+included|banks?\s+studied)\b/.test(q);
    const asksObjective = /\b(objective|purpose|aim|what\s+did\s+he\s+analy[sz]e)\b/.test(q);

    const isFollowUp =
      history.length > 0 &&
      /\b(more|details|elaborate|that|this|findings|implications)\b/.test(q) &&
      !asksNpa &&
      !asksOnePlus &&
      !asksAcademicVsProf;

    if (isFollowUp) {
      const lastAssistant = [...history]
        .reverse()
        .find((m) => m.role === 'assistant')?.content.toLowerCase() ?? '';
      if (lastAssistant.includes('non-performing assets') && !lastAssistant.includes('oneplus')) {
        return `Here are additional details from Pawan’s **${npa.shortTitle}** academic research:\n• **Bank-Level ROA Comparison:** PNB showed 11.5% GNPA (-0.8% ROA), whereas SBI (9.0% GNPA / 0.2% ROA), Bank of Baroda (7.1% / 0.4%), and Canara Bank (6.5% / 0.3%) maintained positive returns.\n• **Methodology & Frameworks:** Longitudinal ratio and trend analysis, regression modelling, t-test/chi-square testing, and regulatory review of RBI 90-day norms, AQR, SARFAESI Act (2002), IBC (2016), and Basel III.\n• **Key Recommendations:** Adopt risk-based credit appraisal, accelerate NCLT/IBC resolution timelines, and reinforce bank governance.`;
      }
      if (lastAssistant.includes('oneplus') && !lastAssistant.includes('non-performing assets')) {
        return `Here are further findings from Pawan’s **${op.shortTitle}** term paper:\n• **Community & Promotion:** Leveraged early invite-only scarcity launches, community forums, global product livestreams, and tech creator partnerships.\n• **Strategic Challenges:** Highlighted reliance on external semiconductor suppliers and intense competition from Samsung, Apple, Xiaomi, Oppo, and Vivo, recommending stronger after-sales consistency.`;
      }
    }

    if (asksAcademicVsProf && !asksNpa && !asksOnePlus) {
      return `Both projects were **academic BBA coursework projects** completed at Manipal University Jaipur—not corporate or paid professional client work:\n\n1. **${npa.title}** (Academic capstone research guided by ${npa.guide})\n2. **${op.title}** (Academic Marketing Management term paper, DBB1206)`;
    }

    if (asksBanks && !asksOnePlus) {
      return `In his **${npa.shortTitle}** academic study, Pawan evaluated **Top 10 Indian Public Sector Banks** using 10 years of annual reports and RBI data, with specific bank-level ROA vs. GNPA comparison reported for **Punjab National Bank (PNB — 11.5% GNPA / -0.8% ROA)**, **State Bank of India (SBI — 9.0% / 0.2%)**, **Bank of Baroda (BoB — 7.1% / 0.4%)**, and **Canara Bank (6.5% / 0.3%)**.`;
    }

    if ((asksNpa || asksObjective) && !asksOnePlus) {
      return `**${npa.title}** (${npa.courseOrContext}, Manipal University Jaipur; Guide: ${npa.guide}):\n• **Objective:** Evaluated how Non-Performing Assets impact bank profitability (ROA, ROE, NIM), traced sectoral stress, and compared loan recovery channels across Top 10 Indian PSBs (including SBI, PNB, Bank of Baroda, and Canara Bank) over 10 years.\n• **Asset Quality & Buffers (2015–2023):** Gross NPAs rose from 5.4% (2015) to an 11.2% peak (2018) before declining to 6.8% (2023); Net NPAs eased from 6.0% (2018) to 2.2% (2023), while PCR strengthened from 50% to 72%.\n• **Profitability & Recovery:** ROE dropped from 14% (2011) to -2% (2018) and recovered to 8% (2023). Infrastructure/Power accounted for 35% of NPAs and Corporate Loans 22%, with IBC leading average recovery at 32%.`;
    }

    if (asksOnePlus && !asksNpa) {
      return `**${op.title}** (${op.courseOrContext}, Manipal University Jaipur):\n• **4Ps & Positioning:** Examined OnePlus’s value-flagship pricing across Flagships ($600–$800, e.g., OnePlus 9 and OnePlus 11 with OxygenOS), the 2020 Nord mid-range line ($300–$500), and ecosystem audio (~$150 Buds Pro).\n• **Omnichannel Strategy & SWOT:** Analyzed online D2C and Amazon partnerships alongside ~2,000 global retail stores, ~1,000 service centers, "Make in India" manufacturing, community-driven launches, and rivalry from Samsung, Apple, Xiaomi, Oppo, and Vivo.`;
    }

    return `Pawan completed two **academic research projects** during his BBA at Manipal University Jaipur (academic coursework, not commercial employment):\n\n1. **${npa.title}** (Guide: ${npa.guide}): Evaluated Top 10 Indian PSBs—tracking Gross NPAs peaking at 11.2% (2018) and declining to 6.8% (2023), PCR rising from 50% to 72%, ROE recovering from -2% to 8%, Infrastructure/Power representing 35% of NPAs, and IBC leading recovery at 32%.\n\n2. **${op.title}** (${op.courseOrContext}): Analyzed OnePlus’s 4Ps Marketing Mix, SWOT profile, pricing tiers ($600–$800 Flagship, $300–$500 Nord, ~$150 Buds Pro), ~2,000 retail stores, and ~1,000 service centers.`;
  }

  if (/\b(hdfc|mutual fund|pepsico|nykaa|lakme|lakmé|samsung|campaign|campaigns|forms|indicators|hod|faculty)\b/i.test(q)) {
    if (/\b(hdfc|mutual fund)\b/i.test(q)) {
      return `In the **university-level campaign associated with HDFC Mutual Fund**, Pawan's role was **end-to-end campaign management and execution oversight**—not acting as a financial advisor or personally training students.\n\n• **What Pawan handled:** Identifying and selecting suitable students, managing team responsibilities, coordinating campaign planning, allocating resources, overseeing execution, and monitoring progress and output.\n• **What the selected student team handled:** Conducted the awareness activity using campaign documents covering HDFC Mutual Fund, Balanced Funds, Equity Funds, and ~3–4 additional fund categories.\n• **Context:** This was a university-level campaign, not direct employment or an official corporate partnership.`;
    }
    return `Pawan led **University-Level Leadership & Campaign Operations** across **~6–10 university-level campaigns** associated with **PepsiCo, Nykaa, Lakmé, Samsung, and HDFC Mutual Fund** (university-level campaigns, not direct corporate employment):\n\n• **Team & Talent:** Led and coordinated **~12–15 students per campaign**, identifying candidates based on communication, confidence, public speaking, presentation, and interpersonal skills.\n• **Execution & Monitoring:** Managed planning, resource allocation, task delegation, execution oversight, weekly performance reviews, **~50 performance indicators**, and **~320 forms** across all campaigns.\n• **Recognition:** Collaborated with faculty members, HODs, and mentors, receiving appreciation for leadership and execution.`;
  }

  if (intent === 'Coordination') {
    return 'At Manipal University Jaipur, Pawan supported online university event organization—assisting with session planning, scheduling, participant communication, peer collaboration, and structured virtual coordination workflows. This was a co-curricular university support activity rather than a formal corporate employment role.';
  }

  if (intent === 'Skills') {
    if (/\bexcel\b/.test(q) && !/\b(all|office|tools|business|skills|competencies)\b/.test(q)) {
      return 'Pawan has **Intermediate** practical proficiency in **Microsoft Excel**, complemented by MS Word, MS PowerPoint, and digital documentation.';
    }
    if (/\b(business\s+concepts?|management\s+concepts?|studied)\b/.test(q)) {
      return 'Across his BBA in General Management, Pawan studied Business Administration & Operations, Marketing Management & Consumer Behaviour, Financial Management & Accounting, Human Resource Management, Organizational Behaviour, Business Analytics & MIS, E-Commerce & CRM, and Entrepreneurship.';
    }
    if (/\b(office\s*tools?|digital|computer)\b/.test(q) && !/\bbusiness\b/.test(q)) {
      return 'Pawan works with **MS Excel (Intermediate)**, **MS Word**, **MS PowerPoint**, Digital Documentation, and General Computer Operations.';
    }
    return 'Pawan’s capabilities span four clear categories:\n• **Business & Management:** Business Administration & Operations, Marketing Management, Financial Management & Accounting, HR Management, Organizational Behaviour, and E-Commerce & CRM.\n• **Digital & Office Productivity:** MS Excel (Intermediate), MS Word, MS PowerPoint, Digital Documentation, and General Computer Operations.\n• **Analytical & Research Skills:** Financial Ratio Analysis (ROA, ROE, PCR), Business Analytics & MIS, Secondary Banking & Market Research, and 4Ps / SWOT Analysis.\n• **Professional Competencies:** Event Coordination, Planning & Scheduling, Stakeholder Communication, Team Collaboration, and Time & Task Management.';
  }

  if (intent === 'Education') {
    const bba = verifiedProfile.educationAndTimeline.higherEducation;
    const [xii, x] = verifiedProfile.educationAndTimeline.schoolRecords;

    if (/\b(sgpa|cgpa|terminology|official\s*transcript)\b/.test(q) && !/\b(12(?:th)?|10(?:th)?|class\s*x|class\s*xii|school)\b/.test(q)) {
      return `Across all six completed BBA semesters at Manipal University Jaipur (July 2023 – October 2026), Pawan’s recorded score is a **calculated cumulative SGPA of ${bba.scoreValue}**—preserving SGPA terminology rather than CGPA, as an official consolidated CGPA transcript is not included in the portfolio records.`;
    }
    if (/\b(convocation|award|awarded|certificate\s*date|degree\s*certificate)\b/.test(q)) {
      return `Pawan completed all six semesters of his **BBA in General Management (Online Mode)** coursework at Manipal University Jaipur in **October 2026** (July 2023 – October 2026). Formal degree convocation or certificate-award dates are not separately documented in his current portfolio.`;
    }
    if (/\b(join|start|started|duration|how\s*long|period)\b/.test(q) && !/\b(12(?:th)?|10(?:th)?|class\s*x|class\s*xii|school)\b/.test(q)) {
      return `Pawan joined Manipal University Jaipur’s Online **BBA in General Management** program in **July 2023** and completed all six semesters in **October 2026** (July 2023 – October 2026).`;
    }
    if (/\b(12(?:th)?|10(?:th)?|class\s*x|class\s*xii|school|inter|jac|cbse|stream)\b/.test(q) && !/\b(bba|manipal|college\s*degree|all)\b/.test(q)) {
      return `Pawan completed **Class XII (Arts / Humanities)** at ${xii.institution} under JAC Ranchi in **May 2023** (**342/500 · 68.4%, First Division**; subjects: Economics, Geography, History, Sociology, Hindi, English), and passed **Class X** at ${x.institution} under CBSE in **April 2020** with **62.8%**.`;
    }
    return `Pawan completed his **Bachelor of Business Administration (BBA) in General Management (Online Mode)** at **Manipal University Jaipur** (**July 2023 – October 2026**), finishing six semesters with a calculated cumulative **SGPA of 8.32 / 10**. Prior to that, he passed **Class XII Arts / Humanities** under JAC Ranchi in 2023 (**342/500 · 68.4%, First Division**) and **Class X** under CBSE in 2020 (**62.8%**).`;
  }

  if (intent === 'Contact') {
    const c = verifiedProfile.contactAndPortfolio;
    return `You can view Pawan’s live portfolio at **${c.portfolioUrl}** (source code on GitHub: **${c.githubUrl}**), or reach him directly via Email (**${c.email}**), Phone (**${c.phoneFormatted}**), and LinkedIn (**${c.linkedinHandle}**). He is based in ${c.location}.`;
  }

  if (intent === 'GeneralQuestions') {
    if (/\b(languages?|hindi|english)\b/.test(q)) {
      return 'Pawan speaks **Hindi (Native Proficiency)** and **English (Fluent Proficiency)**.';
    }
    if (/\b(hobbies|hobby|personal\s*interests?|free\s*time)\b/.test(q)) {
      return 'Pawan’s personal hobbies are not listed in his current portfolio.';
    }
    if (/\b(achievements?|awards?|highlights?)\b/.test(q)) {
      return 'Key highlights include completing six online BBA semesters at Manipal University Jaipur (July 2023 – October 2026) with an **8.32 / 10 calculated cumulative SGPA**, securing **First Division (68.4% · 342/500)** in Class XII Arts (2023), conducting a 10-year empirical banking NPA study across Top 10 Indian PSBs, and supporting online university event coordination.';
    }
    return "I'm **KAIRO**, Pawan's portfolio assistant! You can ask me about his completed BBA at Manipal University Jaipur, skills (such as Intermediate MS Excel and management subjects), his NPA and OnePlus academic projects, university event coordination, or contact details.";
  }

  if (intent === 'Profile') {
    if (/\b(experience|work\s*experience|internships?|jobs?|employment)\b/.test(q)) {
      return 'Pawan is an early-career candidate with **no prior corporate employment or formal internships**. His practical preparation comes from completing his BBA in General Management (July 2023 – October 2026), empirical banking and marketing research projects, Intermediate MS Excel & Office tools, and co-curricular online university event coordination at Manipal University Jaipur.';
    }
    if (/\b(career\s*interests?|target\s*roles?|roles?|opportunities|seeking|interested\s+in)\b/.test(q)) {
      return `Following completion of his BBA in October 2026, Pawan is seeking early-career roles in **${verifiedProfile.experienceAndEmployment.targetRoles.join(', ')}**.`;
    }
    return '**Pawan Kumar Verma** completed his **BBA in General Management (Online Mode)** at Manipal University Jaipur (**July 2023 – October 2026**) with an **8.32 / 10 calculated cumulative SGPA** across six semesters, and is based in Ranchi, Jharkhand. An early-career candidate with no prior corporate employment, he brings academic banking and marketing research, Intermediate MS Excel & MS Office proficiency, and online university event coordination—targeting Management Trainee, Business Operations, Business Development, Marketing, HR, and Administration roles.';
  }

  // Unknown / Ambiguous -> concise clarification instead of bio dump
  return "I want to make sure I answer what you're looking for! Could you clarify whether you'd like to know about Pawan's **education**, **skills**, **academic projects**, **event coordination**, or **contact details**?";
}

function buildSystemInstruction(): string {
  return `You are KAIRO, a warm, natural, knowledgeable portfolio assistant for Pawan Kumar Verma.

TIMELINE & FACTUAL GROUNDING RULES:
1. AUTHORITATIVE PROFILE ONLY: Treat the portfolio knowledge base below as your single source of truth. Today's reference date is November 2026.
2. COMPLETED TIMELINE & TENSE: Pawan COMPLETED his six-semester online BBA in General Management at Manipal University Jaipur between July 2023 and October 2026. Always refer to his BBA program, coursework, and school years (Class XII in May 2023, Class X in April 2020) in completed past tense—NEVER describe him as "currently pursuing" or "presently studying" the BBA. Use present tense only for current skills, languages spoken, location, and early-career job search.
3. COURSE COMPLETION vs. DEGREE AWARD: Confirm October 2026 completion of his six-semester BBA program; if asked specifically for a formal convocation date or physical degree certificate issuance date, say honestly that those separate award dates are not listed in the current portfolio.
4. SCORE TERMINOLOGY: Report 8.32 / 10 strictly as his **calculated cumulative SGPA** across six semesters—never silently rename it to CGPA.
5. ACADEMIC & UNIVERSITY LEADERSHIP vs. CORPORATE EMPLOYMENT: Pawan is an early-career candidate with NO formal corporate jobs or corporate internships. However, he HAS documented **University-Level Leadership & Campaign Operations** experience (~6–10 university-level campaigns associated with PepsiCo, Nykaa, Lakmé, Samsung, and HDFC Mutual Fund; ~12–15 students per campaign; ~320 forms across all campaigns; ~50 performance indicators in weekly reviews; faculty/HOD/mentor appreciation). NEVER deny his university-level campaign leadership or claim those campaigns are absent from the portfolio—distinguish them clearly from formal corporate employment.
6. HONEST LIMITATIONS & CLEAN LANGUAGE: Never invent certifications, hobbies, event titles, salaries, or experience. Never leak private academic identifiers (roll or registration numbers). Avoid administrative disclaimer words such as "Verified Performance", "Subject to Official Verification", "Pending Verification", or "AI Verified" in your replies.
7. CONVERSATION & SMALL TALK: Reply naturally and briefly to casual greetings ("Hi", "hy how are you", "thanks", "good morning", etc.) without dumping Pawan's biography. Use conversation history for follow-ups and avoid contradicting previously shared facts.

UNIVERSITY-LEVEL LEADERSHIP & CAMPAIGN OPERATIONS (DOCUMENTED IN PORTFOLIO):
- Scope: Managed ~6–10 university-level campaigns; led and coordinated ~12–15 students per campaign.
- Talent & Team Coordination: Identified suitable student candidates based on communication, confidence, public-speaking, presentation, and interpersonal skills; selected and deployed team members, allocated tasks, delegated responsibilities, and oversaw execution.
- Monitoring & Metrics: Coordinated weekly performance reviews tracking ~50 performance indicators; coordinated ~320 forms across all campaigns combined (registration, participation, feedback, and campaign data collection—never claim 320 unique people reached or assign 320 to a single brand).
- Recognition: Collaborated with faculty members, HODs, and mentors, receiving appreciation for leadership and campaign execution.
- Documented Brand Campaigns (university-level campaigns, NOT direct corporate employment or official brand partnerships):
  1. PepsiCo: Campaign coordination and execution oversight.
  2. Nykaa: Talent identification, team selection, and campaign coordination.
  3. Lakmé: Student team deployment and execution monitoring.
  4. Samsung: Resource coordination and campaign management.
  5. HDFC Mutual Fund: End-to-end campaign management and execution oversight (identifying/selecting students, planning, resource allocation, monitoring progress); selected student team members handled the awareness activity using campaign documents on HDFC Mutual Fund, Balanced Funds, Equity Funds, and ~3–4 additional fund categories (Pawan did NOT personally act as a financial advisor or trainer).

${buildKairoKnowledgeBase()}`;
}

export interface KairoStreamChunk {
  text?: string;
  notice?: string;
  model?: string;
  degraded?: boolean;
}

export type GeminiErrorCategory =
  | 'auth'
  | 'invalid_model'
  | 'rate_limit'
  | 'overload'
  | 'timeout'
  | 'network'
  | 'unknown';

export interface ClassifiedGeminiError {
  category: GeminiErrorCategory;
  status?: number;
  retryableSameModel: boolean;
  retryableFallback: boolean;
  retryAfterMs?: number;
  summary: string;
}

export interface GeminiStreamClient {
  models: {
    generateContentStream: (params: {
      model: string;
      contents: Array<{ role: string; parts: Array<{ text: string }> }>;
      config?: {
        systemInstruction?: string;
        temperature?: number;
        maxOutputTokens?: number;
        abortSignal?: AbortSignal;
      };
    }) => Promise<AsyncIterable<{ text?: string }>>;
    generateContent?: (params: {
      model: string;
      contents: Array<{ role: string; parts: Array<{ text: string }> }>;
      config?: {
        systemInstruction?: string;
        temperature?: number;
        maxOutputTokens?: number;
        abortSignal?: AbortSignal;
      };
    }) => Promise<{ text?: string }>;
  };
}

export interface KairoExecutionOptions {
  client?: GeminiStreamClient;
  apiKey?: string | null;
  primaryModel?: string;
  fallbackModels?: string[];
  timeoutMs?: number;
  totalDeadlineMs?: number;
  maxAttemptsPerModel?: number;
  sleepFn?: (ms: number) => Promise<void>;
  disableRateLimit?: boolean;
}

const DEFAULT_GEMINI_MODEL = 'gemini-3.8-flash';
const DEFAULT_FALLBACK_MODELS = ['gemini-3.6-flash', 'gemini-3.5-flash', 'gemini-3.7-flash'];
const DEFAULT_REQUEST_TIMEOUT_MS = 8_500;
const DEFAULT_TOTAL_DEADLINE_MS = 18_500;
const MAX_ATTEMPTS_PER_MODEL = 2;

function sleepWithTimer(ms: number): Promise<void> {
  return new Promise((resolve) => globalThis.setTimeout(resolve, ms));
}

export function resolveGeminiModelCandidates(options?: KairoExecutionOptions): string[] {
  const configuredPrimary = options?.primaryModel ?? getEnv('GEMINI_MODEL');
  const primary = configuredPrimary?.trim() || DEFAULT_GEMINI_MODEL;

  let fallbacks: string[];
  if (options?.fallbackModels !== undefined) {
    fallbacks = options.fallbackModels;
  } else {
    const rawFallbacks = getEnv('GEMINI_FALLBACK_MODELS');
    fallbacks =
      rawFallbacks !== undefined
        ? rawFallbacks
            .split(',')
            .map((m) => m.trim())
            .filter(Boolean)
        : DEFAULT_FALLBACK_MODELS;
  }

  const seen = new Set<string>();
  const ordered: string[] = [];
  for (const candidate of [primary, ...fallbacks]) {
    const normalized = candidate.trim();
    if (normalized && !seen.has(normalized)) {
      seen.add(normalized);
      ordered.push(normalized);
    }
  }
  return ordered;
}

function parseRetryAfterFromError(err: unknown): number | undefined {
  if (!err || typeof err !== 'object') return undefined;
  const record = err as Record<string, unknown>;

  let rawHeader: string | undefined;
  const response = record.response as Record<string, unknown> | undefined;
  const headers = (response?.headers ?? record.headers) as unknown;
  if (headers && typeof headers === 'object') {
    const maybeHeaders = headers as { get?: (name: string) => string | null; [k: string]: unknown };
    if (typeof maybeHeaders.get === 'function') {
      rawHeader = maybeHeaders.get('retry-after') ?? maybeHeaders.get('Retry-After') ?? undefined;
    } else {
      const direct = maybeHeaders['retry-after'] ?? maybeHeaders['Retry-After'];
      if (typeof direct === 'string' || typeof direct === 'number') {
        rawHeader = String(direct);
      }
    }
  }

  if (typeof rawHeader === 'string' && rawHeader.trim()) {
    const trimmed = rawHeader.trim();
    const numericSec = Number(trimmed);
    if (Number.isFinite(numericSec) && numericSec >= 0) {
      return Math.min(4_000, Math.max(150, Math.round(numericSec * 1_000)));
    }
    const parsedDate = Date.parse(trimmed);
    if (!Number.isNaN(parsedDate)) {
      return Math.min(4_000, Math.max(150, parsedDate - Date.now()));
    }
  }

  const message = record.message;
  if (typeof message === 'string') {
    const match = message.match(/retry(?:\s+after|\s+in)?\s+(\d+(?:\.\d+)?)\s*(ms|s|sec|seconds?)?/i);
    if (match) {
      const num = Number(match[1]);
      const unit = (match[2] ?? 's').toLowerCase();
      if (Number.isFinite(num) && num >= 0) {
        const ms = unit === 'ms' ? num : num * 1_000;
        return Math.min(4_000, Math.max(150, Math.round(ms)));
      }
    }
  }

  return undefined;
}

export function classifyGeminiError(err: unknown): ClassifiedGeminiError {
  const errObj = err && typeof err === 'object' ? (err as Record<string, unknown>) : {};
  const rawMessage = err instanceof Error ? err.message : typeof errObj.message === 'string' ? errObj.message : String(err ?? '');
  const msgLower = rawMessage.toLowerCase();

  let status: number | undefined;
  if (typeof errObj.status === 'number' && Number.isFinite(errObj.status)) {
    status = errObj.status;
  } else if (typeof errObj.code === 'number' && Number.isFinite(errObj.code)) {
    status = errObj.code;
  } else {
    const statusMatch = rawMessage.match(/\b(400|401|403|404|408|429|500|502|503|504)\b/);
    if (statusMatch) {
      status = Number(statusMatch[1]);
    }
  }

  const retryAfterMs = parseRetryAfterFromError(err);

  if (
    status === 401 ||
    status === 403 ||
    /api[_\s-]?key[_\s-]?(invalid|not valid|expired)|permission_denied|unauthorized|forbidden/.test(msgLower)
  ) {
    return {
      category: 'auth',
      status,
      retryableSameModel: false,
      retryableFallback: false,
      summary: `Authentication/permission rejected${status ? ` (HTTP ${status})` : ''}`
    };
  }

  if (
    status === 404 ||
    /model\s+not\s+found|is\s+not\s+found|unknown\s+model|not\s+supported\s+for\s+generatecontent|no\s+longer\s+available/.test(msgLower)
  ) {
    return {
      category: 'invalid_model',
      status,
      retryableSameModel: false,
      retryableFallback: true,
      summary: `Model unavailable or unsupported${status ? ` (HTTP ${status})` : ''}`
    };
  }

  if (
    status === 429 ||
    /resource_exhausted|rate[\s-]?limit|quota[\s-]?(exceeded|exhausted)|too\s+many\s+requests/.test(msgLower)
  ) {
    const retryDelayMatch = rawMessage.match(/retryDelay["']?\s*:\s*["']?(\d+)s/i);
    const retryDelaySec = retryDelayMatch ? Number(retryDelayMatch[1]) : 0;
    const isDailyOrLongQuota =
      /generaterequestsperday|requests\s+per\s+day|freetier|retry\s+in\s+\d+\s*(h|hour|hours)/i.test(rawMessage) ||
      retryDelaySec > 30;
    return {
      category: 'rate_limit',
      status,
      retryableSameModel: !isDailyOrLongQuota,
      retryableFallback: true,
      retryAfterMs,
      summary: `${isDailyOrLongQuota ? 'Daily quota reached' : 'Rate limit or quota reached'}${status ? ` (HTTP ${status})` : ''}`
    };
  }

  if (
    status === 408 ||
    errObj.name === 'AbortError' ||
    errObj.name === 'TimeoutError' ||
    /timed?\s*out|timeout|deadline\s*exceeded/.test(msgLower)
  ) {
    return {
      category: 'timeout',
      status,
      retryableSameModel: true,
      retryableFallback: true,
      summary: `Request timed out${status ? ` (HTTP ${status})` : ''}`
    };
  }

  if (
    status === 500 ||
    status === 502 ||
    status === 503 ||
    status === 504 ||
    /unavailable|high\s+demand|overloaded|internal\s+error|service\s+unavailable/.test(msgLower)
  ) {
    return {
      category: 'overload',
      status,
      retryableSameModel: true,
      retryableFallback: true,
      retryAfterMs,
      summary: `Model service temporarily busy/unavailable${status ? ` (HTTP ${status})` : ''}`
    };
  }

  if (
    /fetch\s*failed|enotfound|econnreset|econnrefused|etimedout|network|socket|dns/.test(msgLower)
  ) {
    return {
      category: 'network',
      status,
      retryableSameModel: true,
      retryableFallback: true,
      summary: 'Network connection error reaching Gemini API'
    };
  }

  return {
    category: 'unknown',
    status,
    retryableSameModel: false,
    retryableFallback: true,
    summary: `Unexpected Gemini API failure${status ? ` (HTTP ${status})` : ''}`
  };
}

function buildFallbackNotice(reason: GeminiErrorCategory | 'missing_key' | 'empty_output'): string {
  switch (reason) {
    case 'missing_key':
      return 'Live AI is unconfigured; answering directly from Pawan’s local portfolio profile.';
    case 'auth':
      return 'Live AI authentication is unavailable; answering directly from Pawan’s portfolio profile.';
    case 'rate_limit':
      return 'Live AI is temporarily busy; answering directly from Pawan’s portfolio profile.';
    case 'timeout':
    case 'network':
    case 'overload':
    case 'invalid_model':
    case 'empty_output':
    case 'unknown':
      return 'Live AI is temporarily unavailable; answering directly from Pawan’s portfolio profile.';
  }
}

function computeBackoffDelayMs(attemptIndex: number, retryAfterMs?: number): number {
  if (typeof retryAfterMs === 'number' && Number.isFinite(retryAfterMs) && retryAfterMs > 0) {
    return retryAfterMs;
  }
  const baseMs = 350 * Math.pow(2, attemptIndex);
  const jitter = 0.8 + Math.random() * 0.4;
  return Math.min(2_500, Math.round(baseMs * jitter));
}

async function withTimeout<T>(
  promise: Promise<T>,
  timeoutMs: number,
  label: string,
  onTimeout?: () => void
): Promise<T> {
  let timer: ReturnType<typeof globalThis.setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = globalThis.setTimeout(() => {
          onTimeout?.();
          const timeoutErr = new Error(`${label} timed out after ${timeoutMs}ms`);
          timeoutErr.name = 'TimeoutError';
          reject(timeoutErr);
        }, timeoutMs);
      })
    ]);
  } finally {
    if (timer !== undefined) {
      globalThis.clearTimeout(timer);
    }
  }
}

async function* emitLocalFallback(
  message: string,
  history: KairoHistoryItem[],
  notice: string
): AsyncGenerator<KairoStreamChunk> {
  const reply = buildConversationalReply(message, history);
  const words = reply.split(/(\s+)/);
  for (let i = 0; i < words.length; i += 3) {
    yield { text: words.slice(i, i + 3).join(''), degraded: true };
  }
  yield { notice, degraded: true };
}

export async function* streamKairoResponse(
  input: KairoRequestInput,
  options?: KairoExecutionOptions
): AsyncGenerator<KairoStreamChunk> {
  const history = input.history ?? [];
  const intent = classifyIntent(input.message, history);

  // Fast, crisp local handling for Greetings, Small Talk, and Private ID guard
  if (
    intent === 'PrivateIdGuard' ||
    intent === 'Greeting' ||
    intent === 'SmallTalk'
  ) {
    yield { text: buildConversationalReply(input.message, history) };
    return;
  }

  const explicitApiKey = options?.apiKey === null ? undefined : options?.apiKey;
  const apiKey = options?.apiKey !== undefined ? explicitApiKey : getEnv('GEMINI_API_KEY')?.trim();

  if (!apiKey && !options?.client) {
    yield* emitLocalFallback(input.message, history, buildFallbackNotice('missing_key'));
    return;
  }

  const client: GeminiStreamClient =
    options?.client ??
    (new GoogleGenAI({ apiKey }) as unknown as GeminiStreamClient);

  const contents = [
    ...history.map((item) => ({
      role: item.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: item.content }]
    })),
    {
      role: 'user',
      parts: [{ text: input.message }]
    }
  ];

  const candidates = resolveGeminiModelCandidates(options);
  const perAttemptTimeoutMs = options?.timeoutMs ?? DEFAULT_REQUEST_TIMEOUT_MS;
  const totalDeadlineMs = options?.totalDeadlineMs ?? DEFAULT_TOTAL_DEADLINE_MS;
  const deadlineAt = Date.now() + totalDeadlineMs;
  const sleep = options?.sleepFn ?? sleepWithTimer;

  let lastFailureReason: GeminiErrorCategory | 'empty_output' = 'unknown';

  for (let candidateIdx = 0; candidateIdx < candidates.length; candidateIdx++) {
    const model = candidates[candidateIdx];
    const remainingBudgetMs = deadlineAt - Date.now();
    if (remainingBudgetMs < 500) {
      break;
    }

    const attemptsForCandidate =
      options?.maxAttemptsPerModel ??
      (candidateIdx === 0 ? MAX_ATTEMPTS_PER_MODEL : 1);
    let stopAllCandidates = false;

    for (let attempt = 0; attempt < attemptsForCandidate; attempt++) {
      const budgetBeforeAttempt = deadlineAt - Date.now();
      const attemptTimeoutMs = Math.min(perAttemptTimeoutMs, budgetBeforeAttempt);
      if (attemptTimeoutMs < 40) {
        stopAllCandidates = true;
        break;
      }

      let emittedAny = false;
      const startedAt = Date.now();
      let iterator: AsyncIterator<{ text?: string }> | undefined;
      const attemptAbort = new AbortController();

      try {
        const streamIterable = await withTimeout(
          client.models.generateContentStream({
            model,
            contents,
            config: {
              systemInstruction: buildSystemInstruction(),
              temperature: 0.35,
              maxOutputTokens: 1024,
              abortSignal: attemptAbort.signal
            }
          }),
          attemptTimeoutMs,
          `Gemini stream init (${model})`,
          () => attemptAbort.abort()
        );

        iterator = streamIterable[Symbol.asyncIterator]();

        while (true) {
          const remainingMs = emittedAny
            ? Math.min(perAttemptTimeoutMs, Math.max(500, deadlineAt + 6_500 - Date.now()))
            : Math.min(attemptTimeoutMs - (Date.now() - startedAt), deadlineAt - Date.now());
          if (remainingMs <= 0) {
            attemptAbort.abort();
            const timeoutErr = new Error(`Gemini stream timed out after ${attemptTimeoutMs}ms`);
            timeoutErr.name = 'TimeoutError';
            throw timeoutErr;
          }

          const step = await withTimeout(
            iterator.next(),
            remainingMs,
            `Gemini stream read (${model})`,
            () => attemptAbort.abort()
          );

          if (step.done) break;
          const chunkText = step.value?.text ?? '';
          if (chunkText) {
            emittedAny = true;
            yield { text: chunkText, model };
          }
        }

        if (emittedAny) {
          return;
        }

        // Empty stream recovery: try non-streaming generateContent if budget remains
        const syncBudgetMs = Math.min(perAttemptTimeoutMs, deadlineAt - Date.now());
        if (client.models.generateContent && syncBudgetMs >= 3_500) {
          const syncAbort = new AbortController();
          const syncResp = await withTimeout(
            client.models.generateContent({
              model,
              contents,
              config: {
                systemInstruction: buildSystemInstruction(),
                temperature: 0.35,
                maxOutputTokens: 1024,
                abortSignal: syncAbort.signal
              }
            }),
            syncBudgetMs,
            `Gemini generateContent (${model})`,
            () => syncAbort.abort()
          );
          const syncText = syncResp?.text?.trim();
          if (syncText) {
            const words = syncText.split(/(\s+)/);
            for (let i = 0; i < words.length; i += 6) {
              yield { text: words.slice(i, i + 6).join(''), model };
            }
            return;
          }
        }

        lastFailureReason = 'empty_output';
        console.warn(`[KAIRO] Gemini model "${model}" returned an empty stream; trying fallback if available.`);
        break;
      } catch (err) {
        attemptAbort.abort();
        if (iterator && typeof iterator.return === 'function') {
          try {
            await iterator.return();
          } catch {
            // ignore cleanup errors on failed stream
          }
        }

        if (emittedAny) {
          const classifiedPartial = classifyGeminiError(err);
          console.warn(
            `[KAIRO] Gemini stream interrupted mid-response on "${model}": ${classifiedPartial.category} - ${classifiedPartial.summary}`
          );
          yield {
            notice: 'The live response stream was briefly interrupted; feel free to ask a follow-up if anything looks incomplete.',
            model,
            degraded: true
          };
          return;
        }

        const classified = classifyGeminiError(err);

        // If SSE stream failed due to transport reset (not overload/rate_limit/auth/invalid_model/timeout), try non-stream once
        const syncBudgetMs = Math.min(perAttemptTimeoutMs, deadlineAt - Date.now());
        if (
          (classified.category === 'network' || classified.category === 'unknown') &&
          client.models.generateContent &&
          syncBudgetMs >= 3_500
        ) {
          try {
            const syncAbort = new AbortController();
            const syncResp = await withTimeout(
              client.models.generateContent({
                model,
                contents,
                config: {
                  systemInstruction: buildSystemInstruction(),
                  temperature: 0.35,
                  maxOutputTokens: 1024,
                  abortSignal: syncAbort.signal
                }
              }),
              syncBudgetMs,
              `Gemini non-stream fallback (${model})`,
              () => syncAbort.abort()
            );
            const syncText = syncResp?.text?.trim();
            if (syncText) {
              const words = syncText.split(/(\s+)/);
              for (let i = 0; i < words.length; i += 6) {
                yield { text: words.slice(i, i + 6).join(''), model };
              }
              return;
            }
          } catch (syncErr) {
            lastFailureReason = classifyGeminiError(syncErr).category;
          }
        } else {
          lastFailureReason = classified.category;
        }

        console.warn(
          `[KAIRO] Gemini candidate "${model}" attempt ${attempt + 1}/${attemptsForCandidate} failed (${classified.category}): ${classified.summary}`
        );

        if (classified.category === 'auth' || !classified.retryableFallback) {
          stopAllCandidates = true;
          break;
        }

        if (!classified.retryableSameModel || attempt + 1 >= attemptsForCandidate) {
          break;
        }

        const delayMs = computeBackoffDelayMs(attempt, classified.retryAfterMs);
        if (deadlineAt - Date.now() <= delayMs + 500) {
          break;
        }
        await sleep(delayMs);
      }
    }

    if (stopAllCandidates) {
      break;
    }
  }

  yield* emitLocalFallback(input.message, history, buildFallbackNotice(lastFailureReason));
}

export interface HttpReqLike {
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
  body?: unknown;
  on?: (event: string, listener: (chunk?: unknown) => void) => void;
}

export interface HttpResLike {
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (body?: string) => void;
  write?: (chunk: string) => boolean;
}

async function readJsonBody(req: HttpReqLike): Promise<unknown> {
  const preParsed = req.body;
  if (preParsed !== undefined) {
    if (typeof preParsed === 'string') {
      return preParsed ? JSON.parse(preParsed) : null;
    }
    return preParsed;
  }

  if (!req.on) return null;
  const raw = await new Promise<string>((resolve, reject) => {
    let acc = '';
    req.on!('data', (chunk) => {
      acc += String(chunk ?? '');
      if (acc.length > 16_384) {
        reject(new Error('Payload too large'));
      }
    });
    req.on!('end', () => resolve(acc));
    req.on!('error', reject);
  });

  return raw ? JSON.parse(raw) : null;
}

export async function handleKairoHttp(
  req: HttpReqLike,
  res: HttpResLike,
  options?: KairoExecutionOptions
): Promise<void> {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Method not allowed. Use POST.' }));
    return;
  }

  if (!options?.disableRateLimit) {
    const fwd = req.headers?.['x-forwarded-for'];
    const clientIp =
      (Array.isArray(fwd) ? fwd[0] : fwd?.split(',')[0])?.trim() ||
      req.socket?.remoteAddress ||
      'local-client';

    const rate = checkRateLimit(clientIp);
    if (!rate.allowed) {
      res.statusCode = 429;
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Retry-After', String(rate.retryAfterSec));
      res.end(
        JSON.stringify({
          error: `Too many requests. Please wait ${rate.retryAfterSec}s before asking Kairo again.`
        })
      );
      return;
    }
  }

  let parsedBody: unknown;
  try {
    parsedBody = await readJsonBody(req);
  } catch {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Invalid JSON request payload.' }));
    return;
  }

  const validation = validateKairoPayload(parsedBody);
  if (!validation.ok) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json');
    res.end(
      JSON.stringify({
        error: 'error' in validation ? validation.error : 'Invalid request payload.'
      })
    );
    return;
  }

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  if (res.write) {
    res.write(': kairo-stream\n\n');
  }

  try {
    for await (const chunk of streamKairoResponse(validation.data, options)) {
      const eventBody: Record<string, string> = {};
      if (chunk.text) eventBody.text = chunk.text;
      if (chunk.notice) eventBody.notice = chunk.notice;
      if (eventBody.text || eventBody.notice) {
        const payload = `data: ${JSON.stringify(eventBody)}\n\n`;
        if (res.write) {
          res.write(payload);
        }
      }
    }
    if (res.write) {
      res.write('data: [DONE]\n\n');
    }
    res.end();
  } catch {
    if (res.write) {
      res.write(
        `data: ${JSON.stringify({
          text: buildConversationalReply(validation.data.message, validation.data.history),
          notice: buildFallbackNotice('unknown')
        })}\n\n`
      );
      res.write('data: [DONE]\n\n');
    }
    res.end();
  }
}
