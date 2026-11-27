export interface CaseStudy {
  id: string;
  tag: string;
  title: string;
  problem: string;
  architectureDecision: string;
  outcome: string;
  techStack: string[];
  demoUrl: string;
  githubUrl: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'fos-idempotent-transfer',
    tag: 'Payment State Machine & Ledger',
    title: 'fos — Idempotent Wallet Transfer & Timeout Recovery Engine',
    problem:
      'When mobile networks drop mid-transfer, standard frontends show a false red "Failed" screen—causing anxious users to tap Pay again and trigger catastrophic duplicate debits.',
    architectureDecision:
      'Built a deterministic useReducer state machine featuring a "CHECKING" timeout state, client-generated UUID idempotency keys locked via useRef, server-side PENDING balance holds, and integer minor-unit (kobo) math.',
    outcome:
      'Eliminates double-debits during offline drops and guarantees zero floating-point rounding drift across client and server ledgers.',
    techStack: ['Next.js App Router', 'TypeScript', 'useReducer', 'REST API', 'Tailwind CSS'],
    demoUrl: 'https://lnkd.in/p/ezxkjdgw', 
    githubUrl: 'https://github.com/mav2008/FinLink/commit/f0a8abb00b8577f2dfac2694b76670bb30d835e0',     
  },
  {
    id: 'direct-debit-shield',
    tag: 'Recurring Mandate Protection',
    title: 'Direct-Debit Double-Pay & Overdraft Shield',
    problem:
      'Users who manually pay recurring bills through another bank or empty an account before billing day still get hit with duplicate scheduled pulls and predatory forced-overdraft penalty fees.',
architectureDecision:
  'Designed an explicit mandate state model with a single-cycle "Paid Externally" lock, a reversible "Pause" switch, and a "Hard Decline on Low Balance" guard so recurring debit engines cannot pull funds without user consent.',
outcome:
  'Prevents duplicate charges when bills are settled via rival banks and blocks forced overdrafts and penalty fees on low-balance accounts.',
    techStack: ['Next.js', 'TypeScript', 'Immutable State Updates', 'Tailwind CSS'],
    demoUrl: 'https://lnkd.in/p/eNR2uT_r', // Replace with your 2nd LinkedIn post URL
    githubUrl: 'https://github.com/mav2008/FinLink/commit/f0a8abb00b8577f2dfac2694b76670bb30d835e0',     // Replace with your GitHub repo URL
  },
];