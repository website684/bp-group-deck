import type { SlideDef } from '../lib/types'
import { icons } from './html'
import { plainSlide, problemSlide, bar, row } from './story-kit'
import { syrmaSlides } from './syrma'
import { PLAIN } from './syrma-review-copy'

// Syrma SGS · leadership review (22 Dec 2026). A 20 to 25-minute cut of the full `syrma` deck:
// their numbers, all modules on one slide, five capabilities worth seeing, three IT slides, next step.
// Rebuilt the same day around the 16 Nov 2026 meeting notes: their 8 asks, 10,000 workers, South then North.
// Slides are reused from syrma.ts with plainer headlines, so facts stay in one place.

const take = (id: string, notes: string, h2?: string, edit: (h: string) => string = (h) => h): SlideDef => {
  const s = syrmaSlides.find((x) => x.id === id)
  if (!s) throw new Error(`syrma slide ${id} missing`)
  let html = (PLAIN[id] || []).reduce((h, [a, b]) => h.replaceAll(a, b), edit(s.html))
  if (h2) html = html.replace(/<h2>[\s\S]*?<\/h2>/, `<h2>${h2}</h2>`)
  return { ...s, id: `syr-${id}`, html, notes }
}

// Zepto, Amazon and Hindalco are no longer customers (user, 7 Dec 2026): never name them here.
const proof = (n: string, p: string) => (h: string) => h
  .replace(/<div class="proof"><div class="n">[\s\S]*?<\/div><p>[\s\S]*?<\/p><\/div>/, `<div class="proof"><div class="n">${n}</div><p>${p}</p></div>`)

const caseCss = `<style>
.syr-case{display:grid;grid-template-columns:330px 1fr;gap:16px}
.syr-case .nums{display:grid;gap:10px}
.syr-case .num{background:var(--navy);border-radius:14px;padding:14px 18px;color:#fff}
.syr-case .num b{display:block;font-family:var(--disp);font-size:32px;line-height:1.1;color:var(--yellow)}
.syr-case .num span{font-size:13px;line-height:1.4;color:rgba(255,255,255,.85)}
.syr-case .did{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.syr-case .d{background:#fff;border:1px solid var(--border);border-radius:14px;padding:14px 16px}
.syr-case .d h4{margin:0 0 5px;font-family:var(--disp);font-size:15.5px;color:var(--ink)}
.syr-case .d p{margin:0;font-size:13.5px;line-height:1.45;color:var(--text)}</style>`
const caseSlide = (id: string, title: string, kick: string, h2: string, nums: [string, string][], did: [string, string][], band: string, foot: string) =>
  plainSlide(id, 'light', title, kick, h2, `${caseCss}<div><div class="syr-case">
    <div class="nums">${nums.map(([n, l]) => `<div class="num"><b>${n}</b><span>${l}</span></div>`).join('')}</div>
    <div class="did">${did.map(([h, t]) => `<div class="d"><h4>${h}</h4><p>${t}</p></div>`).join('')}</div></div>
    <div class="tel-band light" style="margin-top:12px"><span class="bl">Results</span><p>${band}</p></div>
    <div class="foot" style="margin-top:8px">${foot}</div></div>`)

const reliance = caseSlide('syr-ril', 'Reliance', 'Who uses it · Reliance Retail, Jio and oil-to-chemicals',
  'Reliance manages 5 lakh contract workers a month <em>on goBetter.</em>',
  [['5,00,000+', 'contract workers active each month'], ['3,000+', 'vendors, with licences, work orders and challans'], ['4,000+', 'plants, stores and Jio locations']],
  [['Gate passes', 'Issued only after licence, work order, verification and induction are done.'],
   ['Face devices at the gate', 'They keep working offline and send the punches later.'],
   ['Attendance to payroll', 'Punches go into shifts, overtime and the wage sheet. Nobody types them again.'],
   ['PF and ESI checks', 'Challans are matched to each worker’s wage.'],
   ['Absconding', 'No-shows are flagged after a set number of days, access is stopped and settlement starts.'],
   ['Audit reports', 'Muster roll, wage, overtime and contractor registers for a site and period.']],
  '<b>90% less payroll leakage, 80% less vendor non-compliance</b>, and rule changes that take a seventh of the time.',
  'Results are reported by the client.')
reliance.notes = '1.5 min. Point to absconding and PF checks: both were on Syrma’s list.'
const bpcl = caseSlide('syr-bpcl', 'Bharat Petroleum', 'Who uses it · Bharat Petroleum refineries and plants',
  'BPCL knows who is inside its refineries <em>at any moment.</em>',
  [['20,000+', 'contract workers managed on goBetter'], ['3', 'BPCL refineries: Mumbai, Kochi and Bina*'], ['30 days', 'without a punch and the gate pass stops working']],
  [['Live count', 'Contract workers, own employees and visitors, for each gate and unit.'],
   ['Gate passes', 'Issued, renewed and closed in the system.'],
   ['SAP is the master', 'Vendors, contracts and work orders come from SAP. No double entry.'],
   ['Devices at the gate', 'Biometric entry tied to a valid pass. Works offline too.'],
   ['Licences and insurance', 'Checked for each contract before anyone is deployed.'],
   ['Visitors', 'Same gate, same count as the workforce.']],
  'Safety, security and audit teams <b>all read the same count</b> of people on site.',
  '*BPCL’s own published footprint, BRSR FY2024-25.')
bpcl.notes = '1.5 min. A manufacturing-style site with gates, devices and SAP, so closest to Syrma.'

const MODULES: [string, string, string, string][] = [
  ['Before they join', 'Contractors and work orders', 'Licences, insurance and headcount limits for each contractor.', 'A gate pass is blocked when a contractor is over its licence.'],
  ['Joining', 'Onboarding and verification', 'Aadhaar, bank, UAN and background checks, on WhatsApp in the worker’s language.', 'Documents, checks and consent are done on the phone.'],
  ['Joining', 'Gate pass and induction', 'A pass is issued after verification, induction and a short test.', 'It stops working when a document expires.'],
  ['On shift', 'Attendance and roster', 'Face, mobile or gate devices, with your shift and weekly-off rules.', 'Short shifts get filled from people who are certified and free.'],
  ['On shift', 'Overtime', 'Calculated from punches, approved by the supervisor, paid at twice the rate.', 'You see who is close to the limit before they cross it.'],
  ['On shift', 'Worker app', 'Attendance, leave, payslips and questions on the worker’s own phone.', 'Fewer queues at the time office.'],
  ['Month end', 'Wages and minimum wage', 'Pay runs from approved attendance, with each state’s minimum wage.', 'A rate below the minimum is refused when it is entered.'],
  ['Month end', 'PF, ESI and contractor bills', 'Challans are read and matched to workers, and bills to attendance.', 'You see a short payment before you release the bill.'],
  ['All year', 'Registers and training', 'Statutory registers from the same data, and courses with tests.', 'You can pull the records when a customer audits you.'],
]

const modules = plainSlide('syr-mod', 'light', 'What goBetter covers',
  'The nine modules',
  'What goBetter does, <em>from hiring to month end.</em>',
  `<div>
    <div class="tel-codes">
      ${MODULES.map(([k, h, p, w], i) => `<div class="cd" style="--d:${(0.08 + i * 0.05).toFixed(2)}s"><span class="law">${k}</span><h4>${h}</h4><p>${p}</p><div class="we">${w}</div></div>`).join('')}
    </div>
    <div class="foot" style="margin-top:10px">All nine run at clients today. Rules, approval chains and course-to-gate-pass links are configured for each plant.</div>
  </div>`)
modules.notes = '2 min. Do not read all nine. Ask which two hurt most at their plants, and spend the time there.'


const ASKS: [string, string, string, string][] = [
  ['Onboarding', '300–400 joiners a day, temporary and permanent IDs, one employee file', 'Bulk upload and WhatsApp onboarding. ID series set up your way.', 'Live'],
  ['Compliance', 'Absconding, duplicate workers, contractor compliance', 'Duplicates caught on UAN and identity. Absconding steps follow your rule.', 'Live · absconding configured'],
  ['Attendance', 'First punch, actual and effective hours, corrections, flexible shifts', 'You choose how hours are counted. Workers ask for corrections on the phone.', 'Live · your rules'],
  ['Midnight shifts', 'A punch after midnight counts for the shift it belongs to', 'Late marks are worked out from the shift start, not the calendar date.', 'Live · your rules'],
  ['Overtime', 'Flexible overtime, kept apart from attendance incentives', 'Two separate pay heads. We will design the delivery staff flow with you.', 'Configured'],
  ['Dashboards', 'Interactive, with attrition and drill-down', 'Standard dashboards from day one. We build the custom views you ask for.', 'Live · custom views built'],
  ['Payroll and vendor bills', 'Payroll as a service, several service charges for one vendor', 'Charges set by vendor code and tied to attendance. Payroll service is in our proposal.', 'Configured'],
  ['Your BI tool', 'Workforce data in your internal BI tool', 'Sent by API or scheduled file. We need the tool name and the fields.', 'Configured'],
]
const asks = plainSlide('syr-asks', 'light', 'What you asked for',
  'From our meeting in Chennai · 16 November',
  'You gave us eight requirements. <em>Here is where we stand on each.</em>',
  `<style>
  .syr-asks{display:grid;grid-template-columns:150px 1.15fr 1.35fr 190px;background:#fff;border:1px solid var(--border);border-radius:14px;overflow:hidden}
  .syr-asks>div{padding:9px 14px;border-top:1px solid var(--border);font-size:13px;line-height:1.4;color:var(--text);display:flex;align-items:center}
  .syr-asks>.h{border-top:0;background:#f4f6fd;font-family:var(--mono);font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:#6b7280}
  .syr-asks b{color:var(--ink);font-size:13.5px}
  .syr-asks em{font-style:normal;font-weight:600;font-size:11.5px;padding:4px 10px;border-radius:99px;background:#dcf3e5;color:#146c3e}
  .syr-asks em.c{background:#e6ebfb;color:#1b2d93}</style>
  <div class="syr-asks"><div class="h">Area</div><div class="h">You asked for</div><div class="h">What goBetter does</div><div class="h">Status</div>
  ${ASKS.map(([a, q, w, st]) => `<div><b>${a}</b></div><div>${q}</div><div>${w}</div><div><em class="${st.startsWith('Live') ? '' : 'c'}">${st}</em></div>`).join('')}</div>
  <div class="foot" style="margin-top:10px">Live: running at clients today. Configured: set up to your rules during the project.</div>`)
asks.notes = '3 min. Ask if anything has changed since 16 November. Get the BI tool name and the delivery staff overtime rule.'

const midnightUI = `<div class="tm">
  ${bar('goBetter · Attendance · C shift 22:00–06:00 · Monday 16 November', 'Sample data')}
  <div class="tm-body"><div class="tm-rows" style="margin-top:0">
    ${row('Ravi S. · in 21:56 Mon · out 06:04 Tue', 'Counted on Monday · effective 7 h 30 min after a 30 min break', 'Present', 'g')}
    ${row('Meena K. · in 00:12 Tue · out 06:03 Tue', 'Counted on Monday · late by 2 h 12 min from the 22:00 start', 'Late', 'y', 'warn')}
    ${row('Arjun P. · in 21:58 Mon · out 08:00 Tue', '2 h after shift end · approved by supervisor · paid as overtime', 'Overtime 2 h', 'b')}
    ${row('Arjun P. · full attendance this month', 'Paid under the attendance incentive head, not as overtime', 'Incentive', 'g')}
    ${row('Suresh V. · in 22:03 Mon · no out punch', 'Correction asked on the phone · waiting for the supervisor', 'Correction', 'y')}
  </div></div></div>`
const midnight = problemSlide({
  id: 'syr-mid', theme: 'light', title: 'Midnight shifts and overtime', demo: 'Attendance rules',
  kick: 'Attendance rules · midnight shifts, effective hours, overtime',
  h2: 'A punch after midnight <em>still counts for last night’s shift.</em>',
  qLabel: 'The problem', quote: 'A worker starts at 10 pm and leaves at 6 am. Many systems split that into two days and mark both of them wrong.',
  changes: [
    { ic: icons.clock, b: 'The shift decides the date.', t: 'Late marks and hours are worked out from the shift start time.' },
    { ic: icons.check, b: 'Actual and effective hours.', t: 'Both are shown. You set the first-punch rule, the grace time and the breaks.' },
    { ic: icons.card, b: 'Overtime and incentive stay apart.', t: 'Each has its own rule, approval and pay head, so the payslip is clear.' },
  ],
  proof: { n: '5 lakh', p: 'contract workers at <b>Reliance</b> have their shifts and overtime on this system each month.' },
  vis: midnightUI,
  foot: 'Shift, late-mark and overtime rules are configured for your plants. Names and times are samples.',
})
midnight.notes = '2 min. They raised this themselves on 16 November. Walk through Meena’s row.'

const plan = plainSlide('syr-plan', 'darker', 'Rollout',
  'Rollout · 10,000 workers in two phases',
  'South plants first with about 5,000 workers, <em>then the North.</em>',
  `<div><div class="tel-phase4">
    <div class="ph4" style="--d:.15s"><div class="w">Before we start</div><h4>Agree the rules</h4><p>Shift, overtime, absconding and vendor charge rules, the BI fields, and who does what between PeopleStrong and us.</p><div class="who">Syrma · PeopleStrong · BetterPlace</div></div>
    <div class="ph4" style="--d:.3s"><div class="w">Phase 1 · about 5,000</div><h4>South India plants</h4><p>We start with one plant for a full pay cycle, check the pay against your current process, then add the rest.</p><div class="who">BetterPlace</div></div>
    <div class="ph4" style="--d:.45s"><div class="w">Phase 2 · about 5,000</div><h4>North India plants</h4><p>Same set-up, with each state’s minimum wage, holidays and language changed.</p><div class="who">BetterPlace</div></div>
    <div class="ph4" style="--d:.6s"><div class="w">After go-live</div><h4>New plants</h4><p>A new site uses the rules you already have, so its first contractor can start on the system.</p><div class="who">Your schedule</div></div>
  </div>
  <div class="tel-close" style="margin-top:16px;grid-template-columns:1.2fr .8fr">
    <div class="tel-band ghost" style="margin:0;grid-template-columns:auto 1fr"><span class="bl">Two decisions for today</span><p>Which South plant goes first, and who will own it on your side? Dates and prices come in the proposal for 10,000 workers.</p></div>
    <div class="tel-contact"><div class="nm">Anuj Saxena</div><div class="rl">Director, Product · BetterPlace</div><a href="mailto:anuj.saxena@betterplace.co.in?subject=${encodeURIComponent('Syrma SGS · goBetter CLMS')}">anuj.saxena@betterplace.co.in</a></div>
  </div></div>`, { glow: true })
plan.notes = '2 min. Leave with the first plant and an owner’s name.'

const CHECKS: [string, string, string][] = [
  ['Before the gate pass', 'Contractor licence and headcount', 'If the contractor is over its licence or the licence has lapsed, the pass is not issued.'],
  ['Before the shift', 'Hours, weekly off and night consent', 'The roster refuses a shift that breaks the daily or weekly limit, or puts a woman on nights without consent.'],
  ['Before overtime', 'Consent, approval and the quarterly cap', 'Supervisors get a warning near the cap. Overtime is paid at twice the rate.'],
  ['Before wages', 'Minimum wage by state and skill', 'A rate below the minimum cannot be saved.'],
  ['Before the vendor bill', 'PF and ESI for each worker', 'Challans are matched to workers. You can hold the bill until the gap is closed.'],
  ['Before an audit', 'Registers and the annual return', 'Muster roll, wage, overtime and contractor registers come from the same data.'],
]
const compliance = plainSlide('syr-100', 'darker', '100% compliance check',
  '100% compliance check · all workers, all contractors, each month',
  'We check 100% of your contract workers, <em>not a sample.</em>',
  `<style>
  .syr-chk{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
  .syr-chk .c{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.14);border-left:3px solid var(--yellow);border-radius:14px;padding:16px 18px}
  .syr-chk .w{font-family:var(--mono);font-size:11px;letter-spacing:.07em;text-transform:uppercase;color:var(--yellow)}
  .syr-chk h4{margin:6px 0;font-family:var(--disp);font-size:17px;color:#fff}
  .syr-chk p{margin:0;font-size:13.5px;line-height:1.5;color:rgba(255,255,255,.82)}</style>
  <div><div class="syr-chk">${CHECKS.map(([w, h, t]) => `<div class="c"><div class="w">${w}</div><h4>${h}</h4><p>${t}</p></div>`).join('')}</div>
  <div class="tel-band ghost" style="margin-top:14px"><span class="bl">Why it matters</span><p>If a contractor does not pay wages, PF or ESI, the liability comes to Syrma as the principal employer. These checks show you the gap while you can still act on it.</p></div>
  <div class="foot" style="margin-top:8px">Limits and consent rules are set for each state with your team. Legal interpretation stays with you and your advisors.</div></div>`, { glow: true })
compliance.notes = '2 min. The key slide on compliance. Say “we check 100%”, not “we guarantee 100% compliance”.'

export const syrmaReviewSlides: SlideDef[] = [
  take('sy1', '1 min. Who is in the room, and what they want from the 20 minutes.', undefined, (h) => h
    .replace(/<span class="kick">[\s\S]*?<\/span>/, '<span class="kick">goBetter CLMS · Syrma SGS leadership review · December 2026</span>')
    .replace('45 min', '20,000+').replace('Average joiner onboarding on WhatsApp', 'Contract workers managed at Bharat Petroleum')
    .replace(/<h1>[\s\S]*?<\/h1>/, '<h1>One system for your contract workforce, <em>across all 14 plants.</em></h1>')
    .replace(/<\/h1>\s*<p>[\s\S]*?<\/p>/, '</h1><p>Contractors, joining, attendance, overtime, wages, PF and customer audits in one place. We will cover what it does, how it fits your IT, and where to start.</p>')),
  asks,
  reliance,
  bpcl,
  take('sy2', '1 min. Their own published numbers. Ask how many more workers the new plants will add.',
    'About 8,250 contract workers run your lines. <em>That is a quarter more than last year.</em>'),
  take('cmD', '2 min. The four Labour Codes have been in force since 21 November 2025. Pick two cards, not all six.',
    'The new labour codes, <em>and how goBetter handles each one.</em>'),
  compliance,
  modules,
  take('cm4', '1 min.', 'Contractor licences and papers, <em>with a warning before they expire.</em>'),
  take('cm6d', '1.5 min. Tie it to their 300 to 400 joiners a day.', 'Onboard 300 to 400 people a day <em>from one upload.</em>'),
  take('cm7', '1 min.', 'A worker can join on WhatsApp, <em>in their own language.</em>', proof('35', 'languages, so a worker in Chennai and one in Manesar can each use their own.')),
  take('cm9', '1 min.', 'No gate pass <em>until the checks are done.</em>'),
  take('cm10', '1 min.', 'Attendance by face, phone or gate device, <em>with a live headcount.</em>', proof('BPCL', 'knows how many people are inside its refineries from these gate punches.')),
  midnight,
  take('cm11', '1.5 min.', 'Find the gaps in tomorrow’s roster <em>before the shift starts.</em>'),
  take('cm13', '1 min.', 'Overtime comes from punches <em>and needs approval.</em>'),
  take('sy5', '1.5 min. 48% of their workforce are women, so this one matters to them.', 'A woman goes on night shift <em>only with her written consent.</em>'),
  take('cm12', '1 min.', 'Workers check attendance, leave and pay <em>on their own phone.</em>'),
  take('cm14', '1 min.', 'Payroll runs from approved attendance, <em>with the right minimum wage.</em>'),
  take('cm15', '2 min. This is the most important slide. Their own rule is to pay contractors after PF proof.', 'Check each worker’s PF and ESI <em>before you pay the contractor.</em>'),
  take('cm16', '1.5 min. One vendor can carry several service charges, by vendor code.', 'Pay the contractor for shifts <em>that were actually worked.</em>'),
  take('sy9', '2 min. Pause here. This is what leadership would open on a Monday.', 'See the compliance gaps at all 14 plants <em>on one screen.</em>'),
  take('cm18', '1.5 min. They asked for attrition too: we add it as a custom view.', 'Headcount, absence and contractor gaps, <em>down to one worker.</em>'),
  take('syt-cloud', '1 min. India data stays in Mumbai.', undefined, (h) => h
    .replace(/<div class=&quot;rrow&quot;><span>(UAE|Singapore)[\s\S]*?<\/div>/g, '')),
  take('syt-security', '1 min. The full security pack goes to their IT team after the call.'),
  take('syt-integrations', '1 min. Ask which ERP, HRMS and gate devices each plant uses.'),
  plan,
]
