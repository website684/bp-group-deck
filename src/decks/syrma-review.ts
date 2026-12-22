import type { SlideDef } from '../lib/types'
import { plainSlide } from './story-kit'
import { syrmaSlides } from './syrma'

// Syrma SGS · leadership review (22 Dec 2026). A 20-minute cut of the full `syrma` deck:
// their numbers, all modules on one slide, five capabilities worth seeing, three IT slides, next step.
// Slides are reused from syrma.ts with plainer headlines, so facts stay in one place.

const take = (id: string, notes: string, h2?: string, edit: (h: string) => string = (h) => h): SlideDef => {
  const s = syrmaSlides.find((x) => x.id === id)
  if (!s) throw new Error(`syrma slide ${id} missing`)
  let html = edit(s.html)
  if (h2) html = html.replace(/<h2>[\s\S]*?<\/h2>/, `<h2>${h2}</h2>`)
  return { ...s, id: `syr-${id}`, html, notes }
}

const MODULES: [string, string, string, string][] = [
  ['Before they join', 'Contractors and work orders', 'Licences, insurance and headcount limits for each contractor.', 'A gate pass is blocked when a contractor is over its licence.'],
  ['Joining', 'Onboarding and verification', 'Aadhaar, bank, UAN and background checks, on WhatsApp in the worker’s language.', 'About 45 minutes from documents to certificate.'],
  ['Joining', 'Gate pass and induction', 'A pass is issued after verification, induction and a short test.', 'It expires when the documents behind it expire.'],
  ['On shift', 'Attendance and roster', 'Face, mobile or gate devices, with your shift and weekly-off rules.', 'Short shifts get filled from people who are certified and free.'],
  ['On shift', 'Overtime', 'Calculated from punches, approved by the supervisor, paid at twice the rate.', 'You see who is close to the limit before they cross it.'],
  ['On shift', 'Worker app', 'Attendance, leave, payslips and questions on the worker’s own phone.', 'Fewer queues at the time office.'],
  ['Month end', 'Wages and minimum wage', 'Pay runs from approved attendance, with each state’s minimum wage.', 'A rate below the minimum is refused when it is entered.'],
  ['Month end', 'PF, ESI and contractor bills', 'Challans are read and matched to workers, and bills to attendance.', 'You see a short payment before you release the bill.'],
  ['All year', 'Registers and training', 'Statutory registers from the same data, and courses with tests.', 'Audit records are ready when a customer asks.'],
]

const modules = plainSlide('syr-mod', 'light', 'What goBetter covers',
  'goBetter CLMS · the whole product on one page',
  'From the contractor’s licence to the customer audit, <em>in one system.</em>',
  `<div>
    <div class="tel-codes">
      ${MODULES.map(([k, h, p, w], i) => `<div class="cd" style="--d:${(0.08 + i * 0.05).toFixed(2)}s"><span class="law">${k}</span><h4>${h}</h4><p>${p}</p><div class="we">${w}</div></div>`).join('')}
    </div>
    <div class="foot" style="margin-top:10px">All nine run at clients today. Rules, approval chains and course-to-gate-pass links are configured for each plant.</div>
  </div>`)
modules.notes = '2 min. Do not read all nine. Ask which two hurt most at their plants, and spend the time there.'

export const syrmaReviewSlides: SlideDef[] = [
  take('sy1', '1 min. Who is in the room, and what they want from the 20 minutes.', undefined, (h) => h
    .replace(/<span class="kick">[\s\S]*?<\/span>/, '<span class="kick">goBetter CLMS · Syrma SGS leadership review · December 2026</span>')
    .replace(/<h1>[\s\S]*?<\/h1>/, '<h1>One system for your contract workforce, <em>across all 14 plants.</em></h1>')
    .replace(/<\/h1>\s*<p>[\s\S]*?<\/p>/, '</h1><p>Contractors, joining, attendance, overtime, wages, PF and customer audits in one place. We will cover what it does, how it fits your IT, and where to start.</p>')),
  take('sy2', '2 min. Their own published numbers. Ask whether the plan for next year adds more contract workers.',
    'About 8,250 contract workers run your lines. <em>That is a quarter more than last year.</em>', (h) => h
      .replace('Auditors and customers will ask why. The answer has to be per worker, per contractor, per month.', 'A worker-by-worker match shows who should be covered, and who is.')),
  take('cmB', '1 min. Reliance for scale, BPCL for gates. Then move on.', 'Reliance runs 500,000 contract workers a month <em>on this platform.</em>'),
  modules,
  take('sy4', '2 min. Tie it to Ranjangaon and Naidupeta.', 'Staff a new plant in weeks, <em>with verified and ESD-certified people.</em>'),
  take('cm11', '1.5 min.', 'The system builds the roster <em>and fills the gaps before the shift starts.</em>'),
  take('sy5', '1.5 min. 48% of their workforce are women, so this one matters to them.', 'Women on night shift: <em>consent, cabs and POSH training in one place.</em>'),
  take('cm15', '2 min. This is the money slide. Their own rule is proof before payment.', 'Check each worker’s PF and ESI <em>before you pay the contractor.</em>'),
  take('sy9', '2 min. Pause here. This is what leadership would open on a Monday.', 'See the compliance gaps at all 14 plants <em>on one screen.</em>'),
  take('sy6', '1 min. Ask which customer audit is next.', 'When a customer audits you, <em>the worker records are ready.</em>'),
  take('syt-cloud', '1 min. India data stays in Mumbai.'),
  take('syt-security', '1 min. The full security pack goes to their IT team after the call.'),
  take('syt-integrations', '1 min. Ask which ERP, HRMS and gate devices each plant uses.'),
  take('sy7', '2 min. Close on two decisions: which plant goes first, and who owns it on their side.', 'Start with one plant. <em>Then bring the new plants on.</em>'),
]
