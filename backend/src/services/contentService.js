/**
 * Deterministic demo content for community, family, startup and quiz features.
 * Every item is explicitly marked simulated/demo. No real addresses or contacts.
 */

export const RELOCATION_GUIDES = {
  Pune: {
    city: 'Pune',
    tagline: 'Education, defence heritage and a growing IT corridor',
    overview:
      'Pune blends established defence institutions with a fast-growing IT, automotive and manufacturing base. Veterans commonly explore Hinjawadi, Kharadi, Baner and Kalyani Nagar for work and family life.',
    costOfLiving: '₹35,000 – ₹65,000 / month for a family of four (illustrative)',
    neighbourhoods: ['Hinjawadi', 'Kharadi', 'Baner', 'Kalyani Nagar'],
    commute: 'Hinjawadi and Kharadi have long peak-hour commutes; many employers offer hybrid schedules.',
    schools: 'Several CBSE, ICSE and international schools operate across the western and eastern corridors. Confirm admissions and fee structures directly.',
    community: [
      'Monthly veteran meet-ups in the Baner–Aundh area (demo calendar).',
      'Spouse networking circle for remote-work professionals (demo).',
      'Weekend family walks at Empress Garden and Taljai Hills.',
    ],
    resources: [
      { title: 'Veteran Relocation Checklist', type: 'Checklist', note: 'Rent agreement, school records, local transport and medical onboarding.' },
      { title: 'Pune Commute & Housing Primer', type: 'Guide', note: 'Compare rent bands across four corridors before signing a lease.' },
      { title: 'Family Settling-in Circle', type: 'Community', note: 'Peer-led orientation sessions, first Saturday of each month (demo).' },
    ],
    isSimulated: true,
  },
  Bengaluru: {
    city: 'Bengaluru',
    tagline: 'Tech-first careers with a large veteran professional network',
    overview:
      'Bengaluru offers deep demand for technology, product, operations and supply-chain talent. Whitefield, Sarjapur Road, Electronic City and North Bengaluru are common family bases.',
    costOfLiving: '₹45,000 – ₹85,000 / month for a family of four (illustrative)',
    neighbourhoods: ['Whitefield', 'Sarjapur Road', 'Electronic City', 'Hebbal'],
    commute: 'Plan around traffic and metro access. Many teams work hybrid or have shuttle services.',
    schools: 'A dense network of CBSE, ICSE, IB and state-board schools exists; start applications early.',
    community: [
      'Veteran founders’ breakfast in Indiranagar (demo).',
      'Spouse upskilling circle focused on cloud and data roles (demo).',
      'Weekend cycling group for families in Cubbon Park.',
    ],
    resources: [
      { title: 'Tech Corridor Housing Guide', type: 'Guide', note: 'Rent, deposit norms and commute trade-offs across four corridors.' },
      { title: 'Spouse Remote-Work Toolkit', type: 'Toolkit', note: 'Home-office setup, internet redundancy and interview spaces.' },
      { title: 'Veteran Founders Office Hours', type: 'Community', note: 'Monthly peer review for early-stage veteran-led startups (demo).' },
    ],
    isSimulated: true,
  },
  'Delhi NCR': {
    city: 'Delhi NCR',
    tagline: 'Policy, consulting, manufacturing and aerospace opportunities',
    overview:
      'Delhi NCR spans Delhi, Gurugram, Noida and Faridabad. Veterans pursue consulting, public policy, defence manufacturing, aerospace and corporate operations roles.',
    costOfLiving: '₹40,000 – ₹80,000 / month for a family of four (illustrative)',
    neighbourhoods: ['Gurugram Sector 56', 'Noida Sector 137', 'Dwarka', 'Vasant Kunj'],
    commute: 'Metro access is a major advantage; keep school and office corridors aligned.',
    schools: 'Delhi and NCR have a wide choice of CBSE, ICSE and IB schools with varied admission cycles.',
    community: [
      'Veteran policy and public-sector circle in Central Delhi (demo).',
      'NCR spouse career lab for flexible and remote roles (demo).',
      'Family heritage walks in Lutyens’ Delhi (demo).',
    ],
    resources: [
      { title: 'NCR Commute & School Planner', type: 'Guide', note: 'Match housing, school and office corridors before relocating.' },
      { title: 'Defence Manufacturing Career Map', type: 'Guide', note: 'Role families in aerospace, quality and programme management.' },
      { title: 'NCR Veteran Community Meet', type: 'Community', note: 'Quarterly networking evening in Gurugram (demo).' },
    ],
    isSimulated: true,
  },
};

export const SPOUSE_OPPORTUNITIES = [
  {
    id: 'spo-1',
    title: 'Remote Customer Experience Associate',
    company: 'Demo employer — Northstar Services',
    category: 'Remote',
    workMode: 'Remote',
    skills: ['Communication', 'CRM', 'Problem Solving'],
    experience: '0–2 years',
    note: 'Simulated listing for demo purposes. Not an active vacancy.',
  },
  {
    id: 'spo-2',
    title: 'Flexible Instructional Designer',
    company: 'Demo employer — LearnBridge',
    category: 'Flexible',
    workMode: 'Hybrid · 20 hrs/week',
    skills: ['Curriculum Design', 'Storyboarding', 'LMS'],
    experience: '2+ years',
    note: 'Simulated listing for demo purposes. Not an active vacancy.',
  },
  {
    id: 'spo-3',
    title: 'Part-time Data Analyst',
    company: 'Demo employer — Civic Insights',
    category: 'Part-time',
    workMode: 'Remote · 4 days/week',
    skills: ['Excel', 'SQL', 'Data Visualisation'],
    experience: '1–3 years',
    note: 'Simulated listing for demo purposes. Not an active vacancy.',
  },
  {
    id: 'spo-4',
    title: 'Freelance Content Strategist',
    company: 'Demo employer — StoryWorks',
    category: 'Freelance',
    workMode: 'Remote · Project-based',
    skills: ['Writing', 'SEO', 'Research'],
    experience: 'Any',
    note: 'Simulated listing for demo purposes. Not an active vacancy.',
  },
  {
    id: 'spo-5',
    title: 'Finance & Accounts Associate',
    company: 'Demo employer — Ledgerwise',
    category: 'Flexible',
    workMode: 'Hybrid · Pune',
    skills: ['Accounting', 'Tally', 'Reconciliation'],
    experience: '1–4 years',
    note: 'Simulated listing for demo purposes. Not an active vacancy.',
  },
  {
    id: 'spo-6',
    title: 'Virtual Assistant — Veteran Family Support',
    company: 'Demo employer — Arambh Community',
    category: 'Remote',
    workMode: 'Remote · 25 hrs/week',
    skills: ['Coordination', 'Calendar Management', 'Empathy'],
    experience: '0–2 years',
    note: 'Simulated listing for demo purposes. Not an active vacancy.',
  },
];

export const STARTUP_RESOURCES = {
  disclaimer:
    'Illustrative entrepreneurship guidance only. Scheme names, eligibility and benefits change frequently. Verify every detail on the official government portal before applying. Arambh does not guarantee loans, approvals or benefits.',
  steps: [
    {
      title: 'Validate the problem and customer',
      detail: 'Interview 10–15 potential customers, define the problem precisely and document willingness to pay before building.',
    },
    {
      title: 'Choose a legal structure',
      detail: 'Compare sole proprietorship, partnership, LLP and private limited company with a chartered accountant.',
    },
    {
      title: 'Register the business',
      detail: 'Udyam (MSME) registration is free on the official Udyam portal. GST registration depends on turnover and category.',
    },
    {
      title: 'Protect and document',
      detail: 'Use founder agreements, IP assignments, basic bookkeeping and written vendor contracts from day one.',
    },
    {
      title: 'Find the right support',
      detail: 'Explore incubators, district industry centres and veteran entrepreneurship cells. Verify schemes on official portals.',
    },
  ],
  schemes: [
    {
      name: 'Udyam Registration (MSME)',
      type: 'Registration',
      summary: 'Free online registration that creates an MSME identity used for several scheme applications.',
      caution: 'Registration is not a loan approval or benefit guarantee. Use the official Udyam portal.',
    },
    {
      name: 'CGTMSE Credit Guarantee',
      type: 'Credit guarantee',
      summary: 'A credit-guarantee framework intended to help eligible micro and small enterprises access collateral-free loans through member lenders.',
      caution: 'Eligibility and lender participation vary. Confirm current rules with the official CGTMSE portal and your bank.',
    },
    {
      name: 'PMEGP',
      type: 'Subsidy-linked credit',
      summary: 'Prime Minister’s Employment Generation Programme supports eligible new micro-enterprises through participating agencies and banks.',
      caution: 'Project viability, category and agency approval determine outcomes. This is not a guaranteed subsidy.',
    },
    {
      name: 'Stand-Up India',
      type: 'Loan framework',
      summary: 'A framework for eligible SC/ST and women entrepreneurs seeking greenfield enterprise loans through scheduled banks.',
      caution: 'Subject to bank appraisal and current scheme guidelines. Verify eligibility officially.',
    },
    {
      name: 'Mudra Loans',
      type: 'Micro-credit',
      summary: 'Micro-enterprise loan categories offered by banks and NBFCs under the Pradhan Mantri MUDRA Yojana framework.',
      caution: 'Loan amounts, categories and interest rates are set by lenders. No approval is guaranteed.',
    },
  ],
  vendorGuidance: [
    'Prepare a one-page capability statement: what you deliver, proof, capacity and compliance documents.',
    'Register on official procurement portals and keep GST, PAN, Udyam and bank details current.',
    'Maintain a simple vendor dossier: past performance, references, safety records and insurance.',
    'Read tender eligibility and payment terms carefully; never pay anyone to “guarantee” a contract.',
  ],
  planningResources: [
    'Lean Canvas template for a one-page business model.',
    '12-month cash-flow planner with conservative, base and upside cases.',
    'Vendor onboarding checklist for MSMEs.',
    'Pitch deck outline for veteran-led startups.',
  ],
  isSimulated: true,
};

export const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    category: 'Professional Communication',
    scenario:
      'A senior stakeholder asks for an update in a meeting where two other teams are present. The project is behind schedule because of a dependency outside your control.',
    question: 'What is the most effective response?',
    options: [
      { id: 'A', text: 'Explain that the other team failed and that your team did everything correctly.' },
      { id: 'B', text: 'Give the current status, name the dependency, quantify the impact and propose a recovery plan.' },
      { id: 'C', text: 'Say the project is on track to avoid escalating tension.' },
      { id: 'D', text: 'Ask the stakeholder to speak to the other team directly.' },
    ],
    correctOption: 'B',
    rationale: 'Corporate updates work best when they are factual, blame-free and paired with an actionable recovery plan.',
  },
  {
    id: 'q2',
    category: 'Conflict Resolution',
    scenario:
      'Two experienced colleagues disagree on the technical approach. The debate is slowing the team down and both are now speaking over each other.',
    question: 'What should you do first?',
    options: [
      { id: 'A', text: 'Pick the more senior colleague’s approach to end the debate quickly.' },
      { id: 'B', text: 'Pause the discussion, restate both positions neutrally, and agree on decision criteria.' },
      { id: 'C', text: 'Escalate to the manager immediately without further discussion.' },
      { id: 'D', text: 'Let them resolve it privately, even if the deadline slips.' },
    ],
    correctOption: 'B',
    rationale: 'Separating positions from criteria makes the trade-off explicit and preserves collaboration.',
  },
  {
    id: 'q3',
    category: 'Team Collaboration',
    scenario:
      'You join a cross-functional team where most members have never worked with a military veteran. They seem unsure how to interpret your direct style.',
    question: 'What is the best first move?',
    options: [
      { id: 'A', text: 'Continue as usual; they should adapt to your style.' },
      { id: 'B', text: 'Ask for a short working-preferences conversation and explain your intent to collaborate, not command.' },
      { id: 'C', text: 'Avoid speaking in meetings until people get to know you.' },
      { id: 'D', text: 'Send a long email explaining military culture.' },
    ],
    correctOption: 'B',
    rationale: 'Making intent explicit and inviting reciprocal preferences builds trust faster than assuming either side must adapt alone.',
  },
  {
    id: 'q4',
    category: 'Workplace Adaptability',
    scenario:
      'Your new company changes priorities mid-quarter. The plan you spent three weeks building is no longer the top priority.',
    question: 'What is the most professional response?',
    options: [
      { id: 'A', text: 'Keep executing the original plan because it was already approved.' },
      { id: 'B', text: 'Ask for the business rationale, identify what can be reused, and re-plan transparently.' },
      { id: 'C', text: 'Stop all work until the leadership provides a perfect new plan.' },
      { id: 'D', text: 'Complain to your team about the lack of discipline.' },
    ],
    correctOption: 'B',
    rationale: 'Adaptability means preserving value, understanding the why, and re-baselining with stakeholders.',
  },
  {
    id: 'q5',
    category: 'Leadership Decisions',
    scenario:
      'A high-performing team member makes a serious process error. They own the mistake and propose a fix.',
    question: 'What is the best leadership response?',
    options: [
      { id: 'A', text: 'Publicly reprimand them so the team understands accountability.' },
      { id: 'B', text: 'Ignore it because they are a high performer.' },
      { id: 'C', text: 'Address the impact privately, agree on the corrective action, and fix the system that allowed the error.' },
      { id: 'D', text: 'Remove them from the project immediately.' },
    ],
    correctOption: 'C',
    rationale: 'Accountability plus system improvement is more effective than blame or exception-making.',
  },
  {
    id: 'q6',
    category: 'Corporate Collaboration',
    scenario:
      'You need input from a colleague in another department who is not responding to your messages. The deadline is approaching.',
    question: 'What should you try next?',
    options: [
      { id: 'A', text: 'Escalate to their manager without trying another channel.' },
      { id: 'B', text: 'Send a clear message with context, the specific ask, the deadline and a short call option, then escalate if still blocked.' },
      { id: 'C', text: 'Do their part yourself without telling anyone.' },
      { id: 'D', text: 'Wait until they reply, even if the deadline passes.' },
    ],
    correctOption: 'B',
    rationale: 'A specific, time-bound request is easier to act on. Escalation is appropriate after a reasonable attempt.',
  },
];

export const DEFAULT_ROADMAP_TASKS = [
  {
    phase: 'DAY_30',
    title: 'Complete your Arambh profile',
    description: 'Add your transition goals, target roles and preferred locations.',
    category: 'PROFILE',
  },
  {
    phase: 'DAY_30',
    title: 'Run a redaction review',
    description: 'Scan your public summary and resume for sensitive or operationally specific language.',
    category: 'PROFILE',
  },
  {
    phase: 'DAY_30',
    title: 'Set your family sharing preferences',
    description: 'Decide what, if anything, you want to share with your family dashboard. Everything is off by default.',
    category: 'PROFILE',
  },
  {
    phase: 'DAY_60',
    title: 'Pick one certification and validate ROI',
    description: 'Use the certification ROI calculator to compare cost, time and expected salary impact.',
    category: 'UPSKILLING',
  },
  {
    phase: 'DAY_60',
    title: 'Connect with one mentor',
    description: 'Request a conversation with a mentor in your target industry.',
    category: 'NETWORKING',
  },
  {
    phase: 'DAY_60',
    title: 'Refresh your LinkedIn headline and About',
    description: 'Use the LinkedIn optimizer, review the output and publish only what you approve.',
    category: 'PROFILE',
  },
  {
    phase: 'DAY_90',
    title: 'Apply to five veteran-friendly roles',
    description: 'Tailor your resume for each role and track applications from your dashboard.',
    category: 'APPLICATION',
  },
  {
    phase: 'DAY_90',
    title: 'Complete three mock interviews',
    description: 'Practise civilian interview language and review the tone feedback.',
    category: 'APPLICATION',
  },
  {
    phase: 'DAY_90',
    title: 'Review offers and negotiate thoughtfully',
    description: 'Compare total compensation, benefits and growth — not just base salary.',
    category: 'APPLICATION',
  },
];

export const INTERVIEW_QUESTIONS = [
  'Tell me about yourself and why you are transitioning into this role.',
  'Describe a time you delivered a critical outcome with limited resources.',
  'Tell me about a conflict you resolved within a team.',
  'How do you prioritise when multiple stakeholders want different things?',
  'Describe a time you received difficult feedback. What changed?',
  'Why do you want to work in a civilian corporate environment?',
  'Tell me about a time you led a team through significant change.',
  'What is a strength from your military experience that will help you here?',
];

export const getCityGuide = (city) => {
  const normalized = Object.keys(RELOCATION_GUIDES).find(
    (key) => key.toLowerCase() === String(city || '').toLowerCase()
  );
  return normalized ? RELOCATION_GUIDES[normalized] : null;
};

export const getQuizForClient = () =>
  QUIZ_QUESTIONS.map(({ correctOption, rationale, ...question }) => question);

export const gradeQuiz = (answers) => {
  const answerMap = new Map(answers.map((a) => [a.questionId, a.selectedOption]));
  let correctCount = 0;
  const review = QUIZ_QUESTIONS.map((question) => {
    const selected = answerMap.get(question.id) || null;
    const isCorrect = selected === question.correctOption;
    if (isCorrect) correctCount += 1;
    return {
      questionId: question.id,
      category: question.category,
      selected,
      correctOption: question.correctOption,
      isCorrect,
      rationale: question.rationale,
    };
  });
  const total = QUIZ_QUESTIONS.length;
  const score = Math.round((correctCount / total) * 100);
  let advice;
  if (score >= 80) {
    advice =
      'Strong corporate readiness. You balance accountability with collaboration and stakeholder awareness.';
  } else if (score >= 60) {
    advice =
      'Good foundation. Revisit the questions you missed and practise framing decisions around impact, options and alignment.';
  } else {
    advice =
      'Keep practising. Focus on collaborative communication, blame-free updates and decision criteria before escalation.';
  }
  return { score, correctCount, total, review, advice };
};
