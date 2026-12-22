// Decks built for a named client. Listed on the #/clients page (seller view only, never in a
// client share link). Add a row here whenever a new client deck is registered.
// colour = the client accent used in the share link (?for=…&c=…).

export interface ClientDeck { id: string; client: string; colour: string; topic: string; when: string; note: string }

export const clientDecks: ClientDeck[] = [
  { id: 'edelweiss', client: 'Edelweiss Life', colour: '0C4EA2', topic: 'LMS + AI sales coach', when: 'Dec 2026', note: 'Sales training team (Manpreet, Kajol, Niketan), demo 3 Dec. Their Dec/Feb feature list with statuses, Hindi reel made for them, AI coach on their products, one-zone 30-day start. Press N for talk tracks.' },
  { id: 'ejadah-v2', client: 'Ejadah (Dubai Holding)', colour: 'B7BE4E', topic: 'Leadership review', when: 'Dec 2026', note: 'Dubai Holding leadership review (4 Dec meeting, Pravin presents): the live project, open challenges, risks, support and requests, then Ejadah hiring data, Hire, Skilling before arrival and the group map. Blank slots are filled from Javeed and Vishal data.' },
  { id: 'ejadah', client: 'Ejadah (Dubai Holding)', colour: 'B7BE4E', topic: 'Hire + LMS cross-sell', when: 'Dec 2026', note: 'Existing goBetter TnA client (Idama, Arkan, Onit). Built on Rahul’s exec deck and its comments: Hire before selection, India BGV, Skilling focus with their March 2024 brief met, deployment gate, AI, Dubai Holding waves. Press N for presenter cues.' },
  { id: 'snabbit', client: 'Snabbit', colour: 'F70F79', topic: 'HRMS', when: 'Dec 2026', note: 'Office demo (8 Dec): their 13 HRMS requirements in their order, statuses, integrations, 18-week plan, pricing shape (no prices), support SLAs. Press N for presenter cues.' },
  { id: 'itc-hotels', client: 'ITC Hotels', colour: 'D2AC67', topic: 'HRMS', when: 'Nov 2026', note: 'One-property demo (25 Nov): full associate journey for hotel staff, break-shift rosters, food-safety training, payroll, GM dashboard, Royal Orchid proof; clickable prototype at /studio/itchotels. Press N for presenter cues.' },
  { id: 'syrma-review', client: 'Syrma SGS', colour: '0B3D91', topic: 'CLMS', when: 'Dec 2026', note: 'Leadership call (22 Dec), 28 slides: their eight asks from 16 Nov with status, Reliance and BPCL, labour codes, 100% compliance check, modules one by one, three IT slides, South then North rollout. Press N for presenter cues.' },
  { id: 'syrma', client: 'Syrma SGS', colour: '0B3D91', topic: 'CLMS', when: 'Nov 2026', note: 'EMS, 14 plants, ~8,250 contract workers, 48% women: scale-up for new plants, women on shift, customer audits; plus 8 technology slides for the IT review (cloud, security, DPDP, continuity, integrations, architecture, support).' },
  { id: 'smc-lms', client: 'SMC India (SIS Group)', colour: 'F39200', topic: 'LMS', when: 'Nov 2026', note: 'iLearnSMC demo (26 Nov): their L&D concept note met point by point; re-cut of the DTSS deck for 30,000 staff, 6 regions, 4 sectors.' },
  { id: 'dtss-lms', client: 'DTSS (SIS Group)', colour: 'F39200', topic: 'LMS', when: 'Nov 2026', note: 'Final leadership call: their nine asks answered, AI reels built for DTSS, trainer site sessions, certification, nudges and customer training reports.' },
  { id: 'ril-incentive-os', client: 'Reliance Retail', colour: '0A2D6E', topic: 'Incentives', when: 'Nov 2026', note: 'Leadership deck for the new SPOC: Excel chain today, four verticals on one engine, 100% pilot match for March and April, controls, system fit, 8-week go-live.' },
  { id: 'skh', client: 'SKH', colour: 'C8102E', topic: 'CLMS', when: 'Oct 2026', note: 'Second meeting with the CHRO: their numbers, his five questions answered, 12-hour overtime at 2×, worker voice, references and commercials.' },
  { id: 'bpcl-ai', client: 'Bharat Petroleum', colour: '0B4EA2', topic: 'AI Labs', when: 'Oct 2026', note: 'IOWMS processes, eight agents mapped to them, three agents in action, how to start, then AI Labs capabilities.' },
  { id: 'hyundai', client: 'Hyundai Motor India', colour: '002C5F', topic: 'CLMS', when: 'Nov 2026', note: 'Evaluation panel deck in their agenda order (overview, 13 feature areas, demo, Q&A), plus clickable prototype at /studio/hyundai: vendors and work orders, float pool, access and integrations.' },
  { id: 'hyundai-brief', client: 'Hyundai Motor India', colour: '002C5F', topic: 'CLMS', when: 'Nov 2026', note: 'Read-through leave-behind after the 23 Nov panel: 21 slides plus appendix.' },
  { id: 'tata-electronics', client: 'Tata Electronics', colour: '1B3F8B', topic: 'CLMS', when: 'Oct 2026', note: 'Working session: roster, absence, payroll, attrition, vendors, compliance and hire, with Tamil onboarding.' },
  { id: 'ril-content', client: 'Reliance O2C', colour: '0A2D6E', topic: 'Skilling', when: '2026', note: 'Skilling content and commercials: 250 trades, five formats, per-minute rate card.' },
  { id: 'jll-capgemini', client: 'JLL × Capgemini', colour: 'E30613', topic: 'Attendance', when: '2026', note: 'Response to the six requirement items: workflow, reports, network backup, timeline, hardware, liability.' },
  { id: 'jll', client: 'JLL India', colour: 'E30613', topic: 'CLMS', when: '2026', note: 'Sign in and out, attendance, induction, permits and safe work method on CLMS and HCM.' },
  { id: 'pwc-clms', client: 'PwC India', colour: 'D04A02', topic: 'CLMS', when: '2026', note: 'Joint proposal: AI-driven contract-labour deployment optimisation and time-office automation.' },
  { id: 'sael', client: 'SAEL', colour: '1F7A3A', topic: 'CLMS', when: '2026', note: 'Work orders, licensed strength, PF/ESI reconciliation, gate passes, attendance and overtime.' },
]

// Short form: ?for=<deck id without hyphens>, expanded on load by lib/shortlinks.ts.
export const clientDeckUrl = (d: ClientDeck) =>
  `${window.location.origin}${window.location.pathname}?for=${d.id.toLowerCase().replace(/[^a-z0-9]/g, '')}`
