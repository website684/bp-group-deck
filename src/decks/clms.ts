import type { SlideDef } from '../lib/types'
import { icons } from './html'
import { svg, makeRail, bar, row, shot, problemSlide, plainSlide, coverRing, phoneShots, type ProblemSlide } from './story-kit'
import { type PlantCfg, rosterUI, headcountMock } from './attend-kit'
import {
  clmsSlides as baseSlides, PL as BASE_PL, gateMock, otMock, payrunMock, invoiceMock, regMock, biMock, archMock,
  vendorUI, woUI, scoreUI, hireMock, verifyUI, bulkUI, challanUI,
} from './clms-base'
import { relianceSlide, bpclSlide, complianceSlide, midnightUI } from './clms-parts'

// goBetter CLMS · the standard contract-labour deck. v4, 22 Dec 2026.
// Rewritten after the Syrma leadership call: plain copy, Reliance and BPCL as the only named proof, labour codes and
// the 100% check up front, midnight shifts, women on nights, a compliance dashboard, a status table that fits.
// `clmsShortSlides` is the cut for a 20-minute leadership call.
// Rules: brand/deck-playbook.md, knowledge/13-clms-legal-facts.md, knowledge/14-tech-security-facts.md.
// No prices, uptime or SLA figures. Never name Zepto, Amazon or Hindalco: no longer customers (7 Dec 2026).
// Client decks (syrma, skh, dtss-lms, tata-electronics) use the frozen copy in clms-base.ts.

const STEPS = ['Contractors', 'Orders', 'Hire', 'Onboard', 'Verify', 'Gate', 'Attend', 'Overtime', 'Pay', 'Comply', 'Train']
const rail = makeRail(STEPS, [3, 7, 11], false)

// 12 October 2026 is a Monday.
const PL: PlantCfg = {
  ...BASE_PL, lineA: 'Packing-3', lineB: 'Packing-1', lineC: 'Stores',
  workers: BASE_PL.workers.map((w) => ({ ...w, meta: w.meta.replace('Assembly-3', 'Packing-3') })),
  zones: BASE_PL.zones.map((z) => ({ ...z, n: z.n.replace('Assembly lines 1–4', 'Packing and loading').replace('Machining', 'Canteen and housekeeping').replace('Paint shop', 'Maintenance') })),
  week: 'Oct 12 – Oct 18, 2026',
  days: [['Mon', 'Oct 12'], ['Tue', 'Oct 13'], ['Wed', 'Oct 14'], ['Thu', 'Oct 15'], ['Fri', 'Oct 16'], ['Sat', 'Oct 17'], ['Sun', 'Oct 18']],
}

const tidy = (h: string) => h
  .replaceAll('IC approval', 'HR approval').replaceAll('WO-your-', 'WO-')
  .replaceAll('HR TL', 'HR lead').replaceAll('HR DH', 'HR head').replaceAll('User and DH informed', 'Plant informed')
  .replaceAll('DH approval', 'plant approval').replaceAll('Attendance vs TO', 'Attendance vs plan')
  // overtime register: a full quarter, so 75 hours is possible (26 Sep 2026 is a Saturday)
  .replaceAll('Q3 · cap 75 h per worker (your rule)', 'July to September · cap 75 h').replaceAll('Sat 11 Oct', 'Sat 26 Sep').replaceAll('on mobile 10 Oct', 'on mobile 25 Sep')
  // contractor numbers agree across slides: Shree has 186 workers on a licence of 230
  .replaceAll('--w:87%;--d:.3s', '--w:81%;--d:.3s').replaceAll('174 / 200', '186 / 230').replaceAll('174 workers', '186 workers')
  .replaceAll('Opening · from work order WO-2026-P1-114', 'Opening · from work order WO-2026-P1-152')
  .replaceAll('Assembly operator · semi-skilled · 120 by 20 Oct', 'Material handler · semi-skilled · 100 by 20 Oct').replaceAll('60/60', '40/40')
  .replaceAll('--w:24%;--d:.6s"></i></span><span class="v">99<', '--w:8%;--d:.6s"></i></span><span class="v">31<')
  .replaceAll('--w:24%;--d:.7s"></i></span><span class="v">99<', '--w:8%;--d:.7s"></i></span><span class="v">31<')
  .replaceAll('Bulk onboarding · Shree Manpower · WO-2026-P1-114', 'Bulk onboarding · Vijay Staffing · WO-2026-P1-160')
  .replaceAll('Assembly operator pack', 'Material handler pack')
  .replaceAll('3 · Wage checks', '3 · Attendance gaps').replaceAll('2 records below the minimum wage returned to the contractor', '2 workers with missing days sent back to the contractor')
  .replaceAll('<b>ESI gaps</b><span class="n">2</span><small>wrong IP number</small>', '<b>ESI gaps</b><span class="n">6</span><small>4 missing · 2 wrong number</small>')
  .replaceAll('Vendor notified · scorecard updated · bill held until cleared.', 'Contractor notified. You decide whether to hold the bill.')
  .replaceAll('Licence lapsed in period · flagged on the register', '10 workers over the licence')
  .replaceAll('>Gated<', '>On hold<').replaceAll('Above sanction', 'Over the agreed headcount').replaceAll('beyond the 180 sanctioned', 'beyond the 180 agreed')
  // roster: predicting absence is a pilot, and 48 hours is a limit for ordinary time, not a hard stop
  .replaceAll('150 Associates', '190 workers').replaceAll('Expected −46 on Tue. Stagger 132 leave requests, pre-book standby.', '132 leave requests for Tuesday. Book standby now.')
  .replaceAll('Refused · 48 h rule', 'Over 48 h this week').replaceAll('This shift takes Arjun to 49 h.', '4 more hours would take Arjun to 52 h.')
  .replaceAll('Monday 16 November', 'Monday 12 October').replaceAll('full attendance this month', 'full attendance in September')
  .replaceAll('2 h after shift end · approved by supervisor · paid as overtime', 'Arjun agreed, the supervisor approved · paid at twice the rate')
  // one word for one thing
  .replaceAll('Vendor master', 'Contractor register').replaceAll('CLMS / <b>Vendors</b>', 'CLMS / <b>Contractors</b>').replaceAll('64 vendors', '64 contractors')
  .replaceAll('+ Add vendor', '+ Add contractor').replaceAll('<div class="h">Vendor</div>', '<div class="h">Contractor</div>').replaceAll('uploaded by vendor', 'uploaded by contractor')
  .replaceAll('PF and ESI applicability on the component', 'PF and ESI worked out for each item')

// An empty proof number drops the box: use a client number once, not on slide after slide.
const NONE = { n: '', p: '' }
/** The smaller features inside each module, shown as a strip under the screen. Sources: knowledge/02, 03, 04, 08 and the live screens. */
const FEATURES: Record<string, string[]> = {
  'cl-contractors': ['Contractor login', 'Document approval', 'Expiry reminders', 'Nine contract types', 'Bulk upload', 'Allowed sites', 'Rate cards', 'Licence headcount'],
  'cl-orders': ['Approval steps', 'Headcount by skill', 'Position codes', 'Cost centres', 'Rate upload in Excel', 'Minimum wage check', 'Validity dates', 'Block or flag'],
  'cl-hire': ['Openings', 'QR codes', 'WhatsApp apply', 'Screening questions', 'Interviews', 'Offer letters', 'Hiring stages', 'Time to fill'],
  'cl-bulk': ['Aadhaar', 'PAN', 'UAN', 'Bank account', 'Age check', 'Duplicate check', 'e-Sign', 'Error file', 'Face enrolment', 'Rehire'],
  'cl-wa': ['No app needed', 'Phone OTP', 'Aadhaar reading', 'UAN fetch', 'Consent', 'Switch language', 'Resume later', 'Voice call for help'],
  'cl-verify': ['Aadhaar, PAN, licence, passport', 'Address', 'Past jobs and UAN', 'Education', 'Court records', 'Police check', 'Fitness certificate', 'Start in bulk', 'PDF report'],
  'cl-gate': ['Pass by contract type', 'Renewal', 'Auto-stop', 'Temporary pass', 'Visitor pass', 'Safety video', 'Test', 'PPE photo', 'Insurance check'],
  'cl-attend': ['Spoof check', 'Location limit', 'Gate devices', 'Offline punches', 'Corrections', 'Approve in bulk', 'Muster roll', 'Attendance report', 'Alerts'],
  'cl-midnight': ['Shift templates', 'Grace time', 'Half-day rule', 'Late and early marks', 'First and last punch', 'Breaks', 'Week-off work', 'Edit limit', 'Alerts'],
  'cl-roster': ['Weekly grid', 'Excel upload', 'Weekly offs', 'Leave', 'State holidays', 'Optional holidays', 'Bulk changes', 'Publish'],
  'cl-women': ['Written consent', 'Withdraw consent', 'Group size', 'State rules', 'POSH training', 'Checked before publishing'],
  'cl-app': ['Calendar', 'Leave balance', 'Apply for leave', 'Holidays', 'Corrections', 'Payslips', 'Training', 'Grievances', 'AI help'],
  'cl-ask': ['Payslip', 'Deductions', 'Payment status', 'PF number', 'Leave balance', 'Shift timing', 'Tax declaration', 'Raise a ticket'],
  'cl-ot': ['Approval before work', 'Approve on phone', 'Worker consent', 'Caps', 'Alerts', 'Pay items that count', 'Overtime register', 'No punch, no overtime'],
  'cl-wages': ['Salary templates', 'Bulk rate change', 'Arrears', 'Bonus and one-time pay', 'Upload in Excel', 'Payslips', 'Bank file', 'Final settlement', 'Month lock'],
  'cl-tax': ['PF', 'ESI', 'Professional tax', 'Labour welfare fund', 'Income tax declaration', 'Perquisites', 'Loans', 'Arrears', 'Reimbursements'],
  'cl-pf': ['Contractor upload', 'Challan reading', 'UAN match', 'ESI match', 'Short payment', 'Late deposit', 'Wage register upload', 'Upload history', 'Notices'],
  'cl-bills': ['Shifts billed', 'Shifts worked', 'Rate check', 'Headcount check', 'Service charge by vendor code', 'Bill on hold', 'Raise invoice', 'Send to SAP'],
  'cl-registers': ['Contractors', 'Workers', 'Muster roll', 'Wages', 'Overtime', 'Wage slips', 'Annual return', 'Contractor sign-off', 'Change log'],
  'cl-dash': ['By plant', 'By contractor', 'By month', 'Open the detail', 'Due dates', 'Bills on hold', 'Export'],
  'cl-score': ['Attendance', 'Attrition', 'Time to fill', 'PF and ESI record', 'Plant rating', 'Approval', 'Monthly report'],
  'cl-train': ['Short videos', 'Quizzes', 'Certificates', 'Expiry and refreshers', 'Reminders', 'AI tutor', 'Translation', 'Who is due'],
  'cl-bi': ['Filter by state, plant, shift', 'Absence', 'Headcount against plan', 'Overtime near cap', 'Contractor comparison', 'Download', 'Daily data feed'],
}
const strip = (id: string) => FEATURES[id] ? `<div class="cl-more"><span class="t">In this module</span>${FEATURES[id].map((f) => `<span class="f">${f}</span>`).join('')}</div>` : ''
const withStrip = (s: SlideDef): SlideDef => ({ ...s, html: s.html.replace('<div class="foot">', () => `${strip(s.id)}<div class="foot">`) })

const ps = (p: ProblemSlide, notes: string): SlideDef => {
  const s = problemSlide({ rail, qLabel: 'The problem', ...p, vis: tidy(p.vis) })
  return withStrip({ ...s, notes, html: s.html.replace('<div class="proof"><div class="n"></div><p></p></div>', '') })
}
const note = (s: SlideDef, notes: string): SlideDef => ({ ...s, notes })

/* ---------- opening ---------- */

const cover: SlideDef = {
  id: 'cl-cover', theme: 'darker', title: 'Cover', notes: 'Ask how many contract workers, contractors and plants they have before you move on.',
  html: `
  <style>[id^="cl-"] .tel:not(.norail) > .tel-body{grid-template-rows:minmax(0,auto) auto auto;align-content:start;row-gap:14px}.cl-more{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;gap:7px;padding:10px 14px;border-radius:12px;background:#fff;border:1px solid var(--border)}.cl-more .t{font-family:var(--mono);font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#6b7280;margin-right:6px}.cl-more .f{font-size:12.5px;font-weight:600;line-height:1;color:var(--navy);background:#eef2fe;border-radius:99px;padding:6px 11px}.dark .cl-more,.darker .cl-more{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.16)}.dark .cl-more .t,.darker .cl-more .t{color:rgba(255,255,255,.65)}.dark .cl-more .f,.darker .cl-more .f{color:#fff;background:rgba(255,255,255,.12)}[id^="cl-"] .tel .foot{opacity:1}[id^="cl-"] .tm-hc .split{display:block;grid-template-columns:none;gap:0}[id^="cl-"] .tm-hc .split i{animation:none;transform:none;margin:0;float:left;border-radius:0}#cl-modules .tel.norail{padding-top:96px}#cl-train .tm-fan{zoom:.86}#cl-bulk .ui,#cl-roster .ui{zoom:.93}[id^="cl-"] .ui-tip::after{left:auto;right:26px}</style>
  <div class="glow"></div>
  <div class="tel center" style="padding-top:0">
    <div class="tel-coverwrap">
      <div class="tel-covertext">
        <span class="kick">goBetter CLMS · contract labour management</span>
        <h1>One system for your contract workers, <em>from work order to wage slip.</em></h1>
        <p>Contractor licences, joining, gate passes, attendance, overtime, wages, PF and audits. Your HR, plant and finance teams all see the same numbers.</p>
        <div class="tel-nums" style="margin-top:24px">
          <div><div class="n">5 lakh</div><div class="l">Contract workers a month at Reliance</div></div>
          <div><div class="n">3,000<em>+</em></div><div class="l">Contractors managed for Reliance</div></div>
          <div><div class="n">20,000<em>+</em></div><div class="l">Contract workers at Bharat Petroleum</div></div>
        </div>
      </div>
      ${coverRing(['Vendors', 'Hire', 'Onboard', 'Verify', 'Attend', 'Pay', 'Comply', 'Train'], ['one', 'worker record'], false)}
    </div>
  </div>`,
}

const cred = baseSlides.find((s) => s.id === 'cmA')!
const who: SlideDef = {
  ...cred, id: 'cl-who', notes: 'Skip this if they already know BetterPlace.',
  html: cred.html
    .replace('Credentials · 1 of 2', 'Who we are')
    .replace(/<h2>[\s\S]*?<\/h2>/, '<h2>We have worked with frontline workers <em>since 2015.</em></h2>')
    .replace('Verified worker profiles', 'Worker profiles').replace('<div class="n">500K</div>', '<div class="n">5 lakh</div>').replace('500K contract workers', '5 lakh contract workers').replace('3,000+ vendors', '3,000+ contractors')
    .replace('ISO 27001 · SOC 2 · DPDPA-aligned: data processing agreement, India residency, consent in 35 languages, retention schedule', 'ISO 27001 · SOC 2 Type II · Data for India hosted in Mumbai')
    .replace('Agents that onboard, induct, roster and reconcile, inside the same record.', 'AI agents that help with onboarding, induction, rosters and reminders.'),
}

const problem = note(plainSlide('cl-problem', 'light', 'The problem',
  'The problem',
  'You are liable for workers your contractors hire. <em>The records are in five different places.</em>',
  `<div>
    <div class="tel-eq">
      ${([[icons.doc, 'Contractor licence', 'Often checked only when an inspector asks.', 'A folder in admin'],
        [icons.lock, 'Gate register', 'Paper entries, or badges that never expire.', 'At security'],
        [icons.users, 'Wage sheet', 'Days and wages as the contractor reports them.', 'At the contractor'],
        [icons.shield, 'PF challan', 'A PDF. Hard to match to hundreds of workers.', 'In email'],
        [icons.card, 'Invoice', 'Checked against the contractor’s own timesheet.', 'In finance']] as const)
        .map(([ic, h, p, w], i) => `<div class="rec" style="--d:${(0.1 + i * 0.1).toFixed(1)}s"><span class="ic">${svg(ic)}</span><h4>${h}</h4><p>${p}</p><div class="where">${w}</div></div>`).join('')}
      <span class="eqs">=</span>
      <div class="res"><b>What it costs you</b><span>Paying for shifts nobody worked. Overtime over the limit. A PF notice for money your contractor did not pay. Weeks of work before an audit.</span></div>
    </div>
    <div class="tel-band light" style="margin-top:14px"><span class="bl">Ask yourself</span><p>How many contract workers are inside your plant right now? Was last month’s PF paid for all of them?</p></div>
  </div>`), 'Ask the two questions at the bottom and wait for an answer.')

const CODES: [string, string, string, string][] = [
  ['OSH Code · contract labour', 'Licence limit and core work', 'A contractor can deploy only up to its licence, and contract labour is not allowed in core work, with some exceptions.', 'A gate pass over the licence is blocked. You mark which roles are open to contract workers.'],
  ['OSH Code · working hours', 'Daily and weekly limits', 'There is a daily limit, a weekly limit and a weekly rest day. Daily hours differ by state.', 'Past the limit, a shift can run only as overtime. You get an alert if punches cross it.'],
  ['OSH Code and Code on Wages', 'Overtime at twice the rate', 'It needs the worker’s consent and stays within a quarterly cap.', 'We take hours from punches and work out the 2× pay. Consent and caps are set up for you.'],
  ['Code on Wages', 'Minimum wage, paid on time', 'It changes by state and by skill, and gets revised.', 'We check the rate against your state’s minimum when it is entered.'],
  ['Code on Social Security', 'PF and ESI', 'If the contractor does not pay, the principal employer has to.', 'We match the challan to each worker, so you see a gap before you pay the bill.'],
  ['OSH Code · registers', 'Registers and one annual return', 'Muster roll, wages, overtime, wage slips and workers for each contractor.', 'All of them come from the same attendance and wage data.'],
]
const codes = note(plainSlide('cl-codes', 'light', 'Labour codes',
  'Labour codes · in force since 21 November 2025',
  'The new labour codes, <em>and how goBetter handles each one.</em>',
  `<div><div class="tel-codes">${CODES.map(([l, h, p, w], i) => `<div class="cd" style="--d:${(0.1 + i * 0.07).toFixed(2)}s"><span class="law">${l}</span><h4>${h}</h4><p>${p}</p><div class="we">${w}</div></div>`).join('')}</div>
  <div class="foot" style="margin-top:10px">Central rules were notified in May 2026. Until your state issues new rules, its old rules continue. We set up the rules you confirm; legal interpretation stays with you and your advisors.</div></div>`),
  'Pick two cards that matter to them. Most buyers care about PF liability and overtime.')

const c100 = complianceSlide('cl-100', 'you')
const compliance = note({ ...c100, html: c100.html
  .replace('100% compliance check · all workers, all contractors, each month', 'Compliance check · all workers, all contractors, each month')
  .replace('The roster refuses a shift that breaks the daily or weekly limit, or puts a woman on nights without consent.', 'Past the limit, a shift can run only as overtime. Women go on nights only with written consent.')
  .replace('A rate below the minimum cannot be saved.', 'Rates are checked against your state’s minimum when they are entered.')
  .replace('Before the vendor bill', 'Before you pay the contractor')
  .replace('Limits and consent rules are set for each state with your team.', 'Limits, caps and consent checks are set up for each state with your team.') }, 'Say “we check 100% of workers”. Do not say “we guarantee 100% compliance”.')

const MAP: [string, string, string, string[]][] = [
  ['Before they join', 'Contractors and orders', 'Who can send workers, how many, and at what rate.', ['Licences and insurance', 'Expiry reminders', 'Headcount limits', 'Rate cards', 'Contractor login', 'Scorecard']],
  ['Joining', 'Hiring and onboarding', 'From a name on a list to a complete worker file.', ['QR and WhatsApp apply', 'Bulk upload', 'Aadhaar, PAN, UAN, bank', 'Duplicate and age check', 'e-Sign', 'Rehire']],
  ['Joining', 'Checks and gate pass', 'Who is cleared to enter the plant.', ['Address, court, police', 'Fitness certificate', 'Safety test', 'PPE photo', 'Auto-stop on expiry', 'Visitors']],
  ['On shift', 'Attendance and roster', 'Who is here, who is missing, and who can fill in.', ['Face and location', 'Gate devices', 'Midnight shifts', 'Leave and holidays', 'Weekly offs', 'Corrections']],
  ['On shift', 'Overtime', 'Hours past the shift, with approval.', ['Approval on phone', 'Worker consent', 'Caps and alerts', 'Night shift rules', 'Overtime register']],
  ['On shift', 'Worker app and AI help', 'Workers check for themselves and ask questions.', ['Attendance and leave', 'Payslips', 'AI chatbot for pay questions', 'Training', 'Grievances', '12 languages']],
  ['Month end', 'Payroll and tax', 'Right pay and right deductions, state by state.', ['Minimum wage', 'PF, ESI, professional tax', 'Labour welfare fund', 'Income tax declaration', 'Loans and arrears', 'Final settlement']],
  ['Month end', 'PF, ESI and bills', 'What the contractor paid, before you pay them.', ['Challan reading', 'Match for each worker', 'Short and late payment', 'Bill against punches', 'Rate check', 'SAP']],
  ['All year', 'Registers and training', 'Records you can show an inspector or a customer.', ['Muster roll', 'Wage and overtime registers', 'Annual return', 'Change log', 'Safety courses', 'Certificates']],
]
const modules = note(plainSlide('cl-modules', 'light', 'What it covers',
  'Nine modules', 'What goBetter CLMS does, <em>and what is inside each module.</em>',
  `<style>.cl-map{display:grid;grid-template-columns:repeat(3,1fr);gap:11px}
  .cl-map .m{background:#fff;border:1px solid var(--border);border-top:3px solid var(--navy);border-radius:14px;padding:12px 15px 13px;animation:telpop .45s var(--ease) both;animation-delay:var(--d)}
  .cl-map .k{font-family:var(--mono);font-size:10.5px;letter-spacing:.07em;text-transform:uppercase;color:var(--navy)}
  .cl-map h4{margin:2px 0 2px;font-family:var(--disp);font-size:16.5px;color:var(--ink)}
  .cl-map p{margin:0 0 8px;font-size:13px;line-height:1.4;color:var(--text)}
  .cl-map .fs{display:flex;flex-wrap:wrap;gap:5px}.cl-map .fs span{font-size:11.5px;font-weight:600;line-height:1;color:var(--navy);background:#eef2fe;border-radius:99px;padding:5px 9px}</style>
  <div class="cl-map">${MAP.map(([k, h, p, f], i) => `<div class="m" style="--d:${(0.06 + i * 0.05).toFixed(2)}s"><div class="k">${k}</div><h4>${h}</h4><p>${p}</p><div class="fs">${f.map((x) => `<span>${x}</span>`).join('')}</div></div>`).join('')}</div>`),
  'The map of the whole product. Ask which two boxes hurt most, and spend your time there.')

/* ---------- modules ---------- */

const contractors = ps({
  id: 'cl-contractors', theme: 'light', title: 'Contractors', step: 1, demo: 'Live · contractor register',
  kick: 'Contractors', h2: 'Contractor licences and papers, <em>with a warning before they expire.</em>',
  quote: 'Licences and insurance sit in a folder. Someone finds the expiry date when an inspector asks for it.',
  changes: [
    { ic: icons.building, b: 'One list of contractors.', t: 'PAN, GST, PF and ESIC codes, licence, insurance and rates. The contractor uploads them and your team approves.' },
    { ic: icons.clock, b: 'Alerts before expiry.', t: 'Reminders go out at 60 and 30 days. If a licence lapses, new gate passes stop until it is renewed.' },
    { ic: icons.check, b: 'A second person approves.', t: 'A document counts only after your team checks it. The approval is logged.' },
  ],
  proof: { n: '3,000+', p: 'contractors at <b>Reliance</b> are managed this way.' },
  vis: vendorUI, wide: true, foot: 'Contractor register, expiry alerts and the gate-pass hold are live. Names and numbers are samples.',
}, 'Ask how many contractors they have and who tracks licence expiry today.')

const orders = ps({
  id: 'cl-orders', theme: 'light', title: 'Work orders', step: 2, demo: 'Live · work order',
  kick: 'Work orders', h2: 'Agree the headcount and rates first, <em>then let people in.</em>',
  quote: 'Contractors send whoever they have. The plant learns the real headcount when the invoice arrives.',
  changes: [
    { ic: icons.doc, b: 'Start from the work order.', t: 'Department, headcount by skill, rates and dates. It can come from your SAP purchase order.' },
    { ic: icons.shield, b: 'Stop extra headcount.', t: 'If a contractor sends more people than agreed, you can block them or only flag it, plant by plant.' },
    { ic: icons.card, b: 'Check rates as they are entered.', t: 'A rate below the state’s minimum wage is refused.' },
  ],
  proof: { n: '5 lakh', p: 'contract workers at <b>Reliance</b> are deployed against position codes and budgets.' },
  vis: woUI, wide: true, foot: 'Work orders, headcount limits and position codes are live. Names and numbers are samples.',
}, 'Ask whether work orders sit in SAP. That decides the integration.')

const scorecard = ps({
  id: 'cl-score', theme: 'dark', title: 'Contractor scorecard', step: 10, demo: 'Live · scorecard',
  kick: 'Contractor scorecard', h2: 'See which contractors to renew <em>and which ones to question.</em>',
  quote: 'Contractor reviews happen once a year, mostly from memory.',
  changes: [
    { ic: icons.chart, b: 'Scored each month.', t: 'Attendance against plan, attrition, time to fill and PF and ESI record.' },
    { ic: icons.users, b: 'Your plant teams rate them too.', t: 'Supervisors give a score and the plant head approves it.' },
    { ic: icons.doc, b: 'Use it at renewal.', t: 'You have a year of numbers in front of you when the contract comes up.' },
  ],
  proof: NONE,
  vis: scoreUI, wide: true, foot: 'Scorecard and monthly report are live. Plant ratings are set up for you. The suggested split on this screen is a pilot feature. Scores are samples.',
}, 'The suggested split at the bottom is a pilot. Say so if asked.')

const hire = ps({
  id: 'cl-hire', theme: 'light', title: 'Hiring', step: 3, demo: 'Contractor hiring',
  kick: 'Hiring', h2: 'Contractors hire on the same system, <em>so you see who is coming.</em>',
  quote: 'Contractors find people on paper and WhatsApp. HR gets a list of names the day before and types it all in again.',
  changes: [
    { ic: icons.doc, b: 'Openings from the work order.', t: 'Roles and numbers are shared with contractors.' },
    { ic: icons.search, b: 'QR codes for walk-ins.', t: 'People scan at an ITI or a gate and apply on WhatsApp in their language.' },
    { ic: icons.zap, b: 'No typing it again.', t: 'Selected people move to onboarding with their details filled in.' },
  ],
  proof: NONE,
  vis: hireMock.replace('>Live<', '>Sample data<'), flip: true, foot: 'goBetter Hire is live for store hiring. The contractor portal is set up for each client. Numbers are samples.',
}, 'Skip this if their contractors do all the hiring and they do not want to see it.')

const bulk = ps({
  id: 'cl-bulk', theme: 'light', title: 'Bulk onboarding', step: 4, demo: 'Live · bulk upload',
  kick: 'Onboarding · bulk upload', h2: 'Onboard a batch of 200 people <em>from one upload.</em>',
  quote: 'Contractors send a spreadsheet and a folder of scans. The time office types it in, and mistakes show up at payroll.',
  changes: [
    { ic: icons.layers, b: 'One file for the batch.', t: 'Identity, UAN, bank, skill, shift and documents, linked to the work order.' },
    { ic: icons.shield, b: 'Checks run on the file.', t: 'Aadhaar, PAN, UAN, bank code and age. It also catches someone who already works for another contractor.' },
    { ic: icons.zap, b: 'Only the errors go back.', t: 'The contractor fixes those rows. The rest move on to background checks and gate passes.' },
  ],
  proof: { n: '5 lakh', p: 'contract workers at <b>Reliance</b> are on this system.' },
  vis: bulkUI, wide: true, foot: 'Bulk onboarding with row checks is live. Names and numbers are samples.',
}, 'Ask how many people join on their busiest day.')

const phoneSlide = (id: string, title: string, step: number, demo: string, kick: string, h2: string, quote: string,
  changes: { ic: string; b: string; t: string }[], n: string, p: string, vis: string, foot: string, notes: string, cols = ''): SlideDef => withStrip({
  id, theme: 'dark', title, notes,
  html: `<div class="tel">${rail(step, demo)}
    <div class="tel-head"><div><span class="kick">${kick}</span><h2>${h2}</h2></div></div>
    <div class="tel-body"${cols ? ` style="grid-template-columns:${cols}"` : ''}>
      <div class="tel-say">
        <div class="blk"><div class="lbl">The problem</div><div class="tq">${quote}</div></div>
        <div class="blk"><div class="lbl">What changes</div><ul>${changes.map((c) => `<li><span class="ic">${svg(c.ic)}</span><span><b>${c.b}</b> ${c.t}</span></li>`).join('')}</ul></div>
        ${n ? `<div class="proof"><div class="n">${n}</div><p>${p}</p></div>` : ''}
      </div>
      <div class="tel-vis">${vis}</div>
      <div class="foot">${foot}</div>
    </div></div>`,
})

const whatsapp = phoneSlide('cl-wa', 'WhatsApp onboarding', 4, 'Live · WhatsApp onboarding', 'Onboarding · WhatsApp',
  'A worker can join on WhatsApp, <em>in their own language.</em>',
  'New joiners queue at the time office with photocopies. Many forms come back incomplete.',
  [{ ic: icons.zap, b: 'It starts with a message.', t: 'The worker scans a QR code or gets a link, and gives consent.' },
    { ic: icons.lang, b: 'In their language.', t: 'Hindi, Marathi, Tamil and more. They can switch at any step.' },
    { ic: icons.mic, b: 'We call if they get stuck.', t: 'An AI voice agent calls and helps them finish.' }],
  '', '',
  phoneShots([
    { src: 'assets/product/mobile/gb-wa-apply-1-en.webp', swap: 'assets/product/mobile/gb-wa-apply-1-hi.webp', badge: 'EN · हिन्दी', cap: '1 · Scan the QR, pick the role' },
    { src: 'assets/product/mobile/gb-wa-apply-2.webp', cap: '2 · Upload Aadhaar' },
    { src: 'assets/product/mobile/gb-wa-apply-3.webp', cap: '3 · Interview, then gate pass' },
  ], 158),
  'WhatsApp onboarding, Aadhaar reading, UAN fetch and the calling agent are live. Sample screens and a specimen document.',
  'The first phone switches between English and Hindi.', 'minmax(0,.3fr) minmax(0,.7fr)')

const verify = ps({
  id: 'cl-verify', theme: 'light', title: 'Background checks', step: 5, demo: 'Live · verification',
  kick: 'Background checks', h2: 'See which workers have passed <em>their background checks.</em>',
  quote: 'Checks run on a spreadsheet with an agency. It takes a few calls to find out who is cleared.',
  changes: [
    { ic: icons.shield, b: 'Checks chosen by role.', t: 'Identity, address, past jobs, court and police records, and health. A crane operator needs more than a helper.' },
    { ic: icons.chart, b: 'Green, amber or red.', t: 'You see the status for the whole batch and can download the report.' },
    { ic: icons.repeat, b: 'Rehires are quicker.', t: 'If someone comes back, their earlier checks are on file.' },
  ],
  proof: { n: '20M+', p: 'candidates verified on the platform.' },
  vis: verifyUI, wide: true, foot: 'Identity, employment, address, legal and health checks are live. Names are samples.',
}, 'Identity checks come back in minutes. Do not commit to a time for police or address checks.')

const gate = ps({
  id: 'cl-gate', theme: 'dark', title: 'Gate pass', step: 6, demo: 'Live · gate pass',
  kick: 'Gate pass and induction', h2: 'No gate pass <em>until the checks you choose are done.</em>',
  quote: 'Induction is a signature on a register, and old badges keep working.',
  changes: [
    { ic: icons.check, b: 'Five checks before a pass.', t: 'Work order, contractor licence, identity and background, insurance, and induction. We add up a contractor’s headcount across all its work orders.' },
    { ic: icons.lang, b: 'Induction with a test.', t: 'A safety video in the worker’s language, a short test and a photo in PPE.' },
    { ic: icons.clock, b: 'Passes expire on their own.', t: 'When a document behind the pass expires, the pass stops working.' },
  ],
  proof: { n: '30 days', p: 'without a punch and a pass stops working at <b>BPCL</b>.' },
  vis: gateMock, foot: 'The gate pass and the induction agent are live. You choose whether a pass can open while a background check is running. Names are samples.',
}, 'The blocked row is a contractor 10 people over its licence. Ask who adds this up today.')

const attend = ps({
  id: 'cl-attend', theme: 'light', title: 'Attendance', step: 7, demo: 'Live · headcount',
  kick: 'Attendance', h2: 'Attendance by face, phone or gate device, <em>with a live headcount.</em>',
  quote: 'The plant knows who crossed the gate. It is harder to say who reached the line, or how many are inside right now.',
  changes: [
    { ic: icons.cam, b: 'Use the devices you have.', t: 'We already work with Virdi, Gentec and Mantra, and can build for others. Field staff mark attendance on a phone, with location.' },
    { ic: icons.map, b: 'See each area.', t: 'Gate, line and canteen punches show how many people are where.' },
    { ic: icons.users, b: 'Works when the network is down.', t: 'Devices store the punches and send them later.' },
  ],
  proof: { n: 'BPCL', p: 'knows how many people are inside its refineries from these gate punches.' },
  vis: headcountMock(PL), foot: 'Face and location attendance, device integration and live headcount are live. Devices on the line are set up for each plant. Numbers are samples.',
}, 'Ask which gate devices they use. We already work with Virdi, Gentec and Mantra.')

const midnight = ps({
  id: 'cl-midnight', theme: 'light', title: 'Midnight shifts', step: 7, demo: 'Attendance rules',
  kick: 'Attendance rules', h2: 'We set up night shifts so a punch after midnight <em>counts for the right day.</em>',
  quote: 'A worker starts at 10 pm and leaves at 6 am. Many systems split that into two days and get both wrong.',
  changes: [
    { ic: icons.clock, b: 'The shift decides the date.', t: 'Late marks and hours are worked out from the shift start time.' },
    { ic: icons.check, b: 'Actual and effective hours.', t: 'You see both. You set the first-punch rule, the grace time and the breaks.' },
    { ic: icons.card, b: 'Overtime and incentive stay apart.', t: 'Each has its own rule and its own line on the payslip.' },
  ],
  proof: NONE,
  vis: midnightUI, foot: 'Shift, late-mark and overtime rules are set up for your plants. Names and times are samples.',
}, 'Walk through Meena’s row. Test it on their own shift timings before you promise it.')

const roster = ps({
  id: 'cl-roster', theme: 'dark', title: 'Roster', step: 7, demo: 'Live · roster',
  kick: 'Roster', h2: 'Find the gaps in tomorrow’s roster <em>before the shift starts.</em>',
  quote: 'Contractors make the roster in Excel. The plant sees the names after the shift starts, and fills absences over the phone.',
  changes: [
    { ic: icons.clock, b: 'Use the shifts you run today.', t: '8-hour shifts, 12-hour shifts where the state allows them with consent, and rotating weekly offs.' },
    { ic: icons.repeat, b: 'Change it on the day.', t: 'If someone is absent, it suggests a certified person who is free.' },
    { ic: icons.map, b: 'Leave and holidays are included.', t: 'State holidays, approved leave and expired certificates show up as you plan.' },
  ],
  proof: NONE,
  vis: rosterUI(PL), wide: true, foot: 'Roster, leave and holidays are live. Predicting absence and planning from your production plan are pilots. Names are samples.',
}, 'The red box shows someone who would cross 48 hours. It can still run as overtime, with consent.')

const women = ps({
  id: 'cl-women', theme: 'light', title: 'Women on night shift', step: 7, demo: 'Night shift rules',
  kick: 'Women on night shift', h2: 'A woman goes on night shift <em>only with her written consent.</em>',
  quote: 'Consent is a signed sheet at the time office. It is hard to check it against tonight’s roster.',
  changes: [
    { ic: icons.check, b: 'No consent, no night shift.', t: 'The roster will not place her without it. If she withdraws it, she is moved the same day.' },
    { ic: icons.map, b: 'Your state’s conditions.', t: 'Group size, transport and safety rules differ by state, so we set them up for each plant.' },
    { ic: icons.shield, b: 'POSH training.', t: 'See who has finished it and who is due.' },
  ],
  proof: NONE,
  vis: `<div class="tm">${bar('goBetter · Night shift · tonight, 22:00–06:00', 'Sample data')}<div class="tm-body">
    <div class="tm-stats" style="--n:3;margin:0"><div><div class="n">112</div><div class="l">Women on the roster</div></div><div><div class="n g">112</div><div class="l">Consents on file</div></div><div><div class="n r">3</div><div class="l">Moved to day shift</div></div></div>
    <div class="tm-rows" style="margin-top:10px">
      ${row('Consent check', 'Runs before the roster is published', 'Done', 'g')}
      ${row('Priya S. · consent withdrawn today', 'Moved to the A shift. Her place went to a certified standby.', 'Moved', 'y', 'warn')}
      ${row('Group size on C shift', 'Checked against the minimum you set for this state', 'Done', 'g')}
      ${row('POSH refresher', '486 of 501 complete · 15 due this week', '97%', 'g')}
    </div></div></div>`,
  foot: 'Consent, group size and roster rules are set up for each plant and state. Numbers are samples.',
}, 'Use this where women work nights. Skip it if they do not.')

const app = phoneSlide('cl-app', 'Worker app', 7, 'Live · worker app', 'Worker app',
  'Workers check attendance, leave and pay <em>on their own phone.</em>',
  'Workers queue at the time office each month to ask about days and deductions.',
  [{ ic: icons.clock, b: 'Their hours.', t: 'In and out times, half days, leave, overtime and weekly offs.' },
    { ic: icons.card, b: 'Their pay.', t: 'Earnings for the month, and payslips.' },
    { ic: icons.check, b: 'Corrections.', t: 'If a punch is missing, they ask on the phone and the manager approves.' }],
  '12', 'languages in the app. Workers can also raise a grievance and track it.',
  `<div class="tm">${bar('goBetter worker app · Ravi S. · September', 'Sample data')}<div class="tm-body">
    <div class="tm-stats" style="--n:4;margin:0"><div><div class="n">22</div><div class="l">Days present</div></div><div><div class="n">1</div><div class="l">Leave taken</div></div><div><div class="n">6 h</div><div class="l">Overtime</div></div><div><div class="n g">₹21,855</div><div class="l">Earned before deductions</div></div></div>
    <div class="tm-rows" style="margin-top:12px">
      ${row('Wed 30 Sep · in 05:56 · out 14:03', 'A shift · Packing-3', 'Present', 'g')}
      ${row('Tue 29 Sep · in 05:58 · no out punch', 'Ravi asked for a correction · with his supervisor', 'Waiting', 'y', 'warn')}
      ${row('Mon 28 Sep · overtime 2 h', 'Ravi agreed, the supervisor approved', 'Approved', 'b')}
      ${row('August payslip', 'Open or download it on the phone', 'Ready', 'g')}
    </div></div></div>`,
  'The worker app is live. This is a sample view: 22 days at ₹930, plus 6 hours of overtime at twice the rate.',
  'For grievances, say raise and track. We do not have an escalation matrix.')

const overtime = ps({
  id: 'cl-ot', theme: 'light', title: 'Overtime', step: 8, demo: 'Live · overtime register',
  kick: 'Overtime', h2: 'Overtime comes from punches <em>and needs approval.</em>',
  quote: 'Overtime is claimed on a slip and approved after it is worked. Finance has no way to check it.',
  changes: [
    { ic: icons.clock, b: 'Taken from punches.', t: 'If there is no punch, there is no overtime.' },
    { ic: icons.check, b: 'Approved on the phone.', t: 'The worker agrees and the supervisor approves, then the hours count.' },
    { ic: icons.shield, b: 'A warning near the cap.', t: 'You set the cap and what happens when someone reaches it.' },
  ],
  proof: { n: '₹465', p: 'for 2 hours of overtime, for a worker paid ₹930 for an 8-hour day. That is half a day’s pay, at twice the rate.' },
  vis: otMock, foot: 'The overtime register is live. Caps and worker consent are set up for you. Overtime hours are converted to days for payroll; hourly payroll is not supported. The 75-hour cap is an example.',
}, 'If they pay by the hour, tell them early that we do not support hourly payroll.')

const wages = ps({
  id: 'cl-wages', theme: 'light', title: 'Wages', step: 9, demo: 'Live · payroll',
  kick: 'Wages', h2: 'Payroll runs from approved attendance, <em>with the right minimum wage.</em>',
  quote: 'The contractor’s wage sheet is often the only record of what workers were paid.',
  changes: [
    { ic: icons.clock, b: 'No typing in days.', t: 'Present days, overtime and leave come from attendance.' },
    { ic: icons.shield, b: 'Minimum wage is checked early.', t: 'A rate below the minimum for that state and skill is refused when it is entered.' },
    { ic: icons.layers, b: 'PF, ESI and PT are worked out.', t: 'You set which pay items they apply to, and from which date.' },
  ],
  proof: { n: '−90%', p: 'wrong or extra wage payments at <b>Reliance</b>, as reported by them.' },
  vis: `<div class="tm">${bar('goBetter · Payroll · day rates · Plant 1', 'Sample data')}<div class="tm-body"><div class="tm-rows" style="margin-top:0">
      ${row('Semi-skilled · ₹930 a day', 'Above the state minimum in your rule set', 'Saved', 'g')}
      ${row('Forklift · ₹980 a day', 'Below the minimum in your rule set for this skill', 'Refused', 'r', 'hot')}
    </div></div></div>${payrunMock}`,
  foot: 'Payroll and the minimum-wage check are live. Numbers are samples.',
}, 'Ask who runs contractor payroll today: the contractor, or them.')

// Sample payslip: 22 days at 930 plus 6 h of overtime at twice the rate = 21,855. PF 1,800, ESI 0.75% = 164, professional tax 200, canteen 450.
const ask = ps({
  id: 'cl-ask', theme: 'dark', title: 'Pay questions', step: 9, demo: 'Live · AI help',
  kick: 'Pay questions · AI chatbot', h2: 'Workers ask why money was deducted, <em>and get an answer on the phone.</em>',
  quote: 'After payday, HR and the contractor answer the same questions all week: why is my pay less, when will it come, what is this deduction?',
  changes: [
    { ic: icons.mic, b: 'They ask in their own words.', t: 'The chatbot answers from their own payslip, attendance and payment record.' },
    { ic: icons.card, b: 'Each deduction is explained.', t: 'PF, ESI, professional tax, canteen or a loan, with the amount and the reason.' },
    { ic: icons.users, b: 'It hands over when needed.', t: 'If it cannot answer, it raises a ticket for your HR team.' },
  ],
  proof: NONE,
  vis: `<style>.cl-chat{display:flex;flex-direction:column;gap:8px}.cl-chat .q,.cl-chat .a{max-width:88%;padding:9px 13px;border-radius:14px;font-size:13px;line-height:1.45}
    .cl-chat .q{align-self:flex-end;background:#1b2d93;color:#fff;border-bottom-right-radius:4px}.cl-chat .a{align-self:flex-start;background:#eef2fe;color:#1f2937;border-bottom-left-radius:4px}
    .cl-slip{font-size:13px;color:#1f2937}.cl-slip div{display:flex;justify-content:space-between;padding:7px 2px;border-bottom:1px solid #e5e7eb}.cl-slip .t{font-weight:700}.cl-slip .n{border:0;font-family:var(--disp);font-weight:800;font-size:16px;color:#146c3e}</style>
    <div style="display:grid;grid-template-columns:1.25fr 1fr;gap:12px;align-items:start">
    <div class="tm">${bar('AI help · Ravi S.', 'Sample chat')}<div class="tm-body"><div class="cl-chat">
      <div class="q">मेरी सैलरी से ₹2,614 क्यों कटे?</div>
      <div class="a">सितंबर में ये कटौती हुई: PF ₹1,800, ESI ₹164, प्रोफेशनल टैक्स ₹200 और कैंटीन ₹450।</div>
      <div class="q">When will I get my salary?</div>
      <div class="a">₹19,241 was sent to your bank account on 7 October.</div>
      <div class="q">How do I submit my tax declaration?</div>
      <div class="a">Open Salary, then Tax declaration. I can take you there.</div>
    </div></div></div>
    <div class="tm">${bar('Payslip · September', 'Sample')}<div class="tm-body"><div class="cl-slip">
      <div class="t"><span>Earned</span><span>₹21,855</span></div><div><span>PF</span><span>−₹1,800</span></div><div><span>ESI</span><span>−₹164</span></div><div><span>Professional tax</span><span>−₹200</span></div><div><span>Canteen</span><span>−₹450</span></div><div class="n"><span>Paid</span><span>₹19,241</span></div>
    </div></div></div></div>`, wide: true,
  foot: 'The worker support agent is live. The Hindi question asks why ₹2,614 was deducted. Names and amounts are samples.',
}, 'Ask how many pay questions HR gets in the week after payday.')

const tax = ps({
  id: 'cl-tax', theme: 'light', title: 'Tax and deductions', step: 9, demo: 'Live · payroll',
  kick: 'Tax and deductions', h2: 'Tax and deductions are worked out <em>inside payroll, state by state.</em>',
  quote: 'Professional tax and labour welfare fund differ by state. Teams track them in separate sheets, and one is often missed.',
  changes: [
    { ic: icons.map, b: 'State deductions.', t: 'Professional tax and labour welfare fund follow the state where the person works.' },
    { ic: icons.doc, b: 'Income tax.', t: 'Employees submit their tax declaration. You mark which pay items are taxable and record perquisites.' },
    { ic: icons.card, b: 'Other deductions.', t: 'Canteen, loans and advances are taken from pay and shown on the payslip.' },
  ],
  proof: NONE,
  vis: `${shot('assets/product/clms/live-salary-templates.jpg', 'goBetter · Payroll inputs', 'Real screen · demo data', { h: '215px' })}
    <div class="tm" style="margin-top:12px">${bar('Where each deduction is handled', 'Payroll')}<div class="tm-body"><div class="tm-stats" style="--n:4;margin:0">
      ${([['PF and ESI', 'Matched to the challan'], ['Professional tax', 'By state'], ['Welfare fund', 'By state and month'], ['Income tax', 'Declaration and perquisites']] as const).map(([h, l]) => `<div><div class="n" style="font-size:16px">${h}</div><div class="l">${l}</div></div>`).join('')}
    </div></div></div>`, wide: true,
  foot: 'Payroll, state deductions, tax declaration, perquisites, loans and arrears are in the product. The top screen is from a demo organisation, December 2026. Rates follow the rules you confirm.',
}, 'The tabs across the top of the real screen are the proof: Arrear, IT Declaration, Loans, Perquisites. If they ask about TDS returns or Form 16, take it back to the payroll team before you commit.')

const challan = ps({
  id: 'cl-pf', theme: 'darker', title: 'PF and ESI', step: 9, demo: 'Live · challan check',
  kick: 'PF and ESI challans', h2: 'Check each worker’s PF and ESI <em>before you pay the contractor.</em>',
  quote: 'PF challans arrive as PDFs in email. Matching them to hundreds of workers by hand takes days, so it often gets skipped.',
  changes: [
    { ic: icons.doc, b: 'The system reads the challan.', t: 'The contractor uploads it. We compare what was paid for each worker with what was due.' },
    { ic: icons.warn, b: 'You see what is missing.', t: 'Short payments, missed workers, wrong UANs and late deposits show up while the bill is still with you.' },
    { ic: icons.shield, b: 'You decide on the bill.', t: 'You can hold it until the PF is right. If a contractor does not pay, the liability comes back to you.' },
  ],
  proof: { n: '−80%', p: 'contractor non-compliance at <b>Reliance</b>, as reported by them.' },
  vis: challanUI, wide: true, foot: 'Reading and matching challans is live. An AI agent that follows up on the gaps is in beta. Numbers are samples.',
}, 'The most important module slide. Ask who checks challans today, and for how many workers.')

const bills = ps({
  id: 'cl-bills', theme: 'light', title: 'Contractor bills', step: 9, demo: 'Live · bill check',
  kick: 'Contractor bills', h2: 'Pay the contractor for shifts <em>that were actually worked.</em>',
  quote: 'Bills are checked by hand once a month, against the contractor’s own timesheet.',
  changes: [
    { ic: icons.card, b: 'Bills checked against punches.', t: 'If a shift was billed and nobody punched in, it is held.' },
    { ic: icons.doc, b: 'Rates checked against the order.', t: 'You see a semi-skilled worker billed at the skilled rate.' },
    { ic: icons.plug, b: 'Finance still pays from SAP.', t: 'We send the checked numbers. Your payment process stays the same.' },
  ],
  proof: { n: 'BPCL', p: 'keeps contractors, contracts and work orders in SAP, and we read them from there.' },
  vis: invoiceMock, flip: true, foot: 'Bill checking is live. Service charges by vendor code are set up for you. Numbers are samples.',
}, 'In this sample, 171 of 4,872 shifts are held.')

const registers = ps({
  id: 'cl-registers', theme: 'light', title: 'Registers', step: 10, demo: 'Live · registers',
  kick: 'Registers and audits', h2: 'Pull a register when the auditor asks, <em>without calling the contractor.</em>',
  quote: 'Before an audit, teams spend weeks collecting registers from contractors, and the numbers do not match.',
  changes: [
    { ic: icons.doc, b: 'They come from the same data.', t: 'Workers for each contractor, muster roll, wages, overtime, wage slips and the annual return.' },
    { ic: icons.check, b: 'The contractor signs off.', t: 'They approve in the portal, and we remind those who have not.' },
    { ic: icons.eye, b: 'Changes are logged.', t: 'You can see who changed what, when, and the old value.' },
  ],
  proof: NONE,
  vis: regMock, foot: 'Registers and the change log are live. Formats follow your state’s rules, which you and your advisors confirm.',
}, 'Ask when their last audit was and how long it took to prepare.')

const PLANTS: [string, string[]][] = [
  ['Plant 1', ['g', 'g', 'g', 'y', 'g', 'g']], ['Plant 2', ['g', 'y', 'g', 'g', 'g', 'g']], ['Plant 3', ['g', 'g', 'r', 'g', 'g', 'y']],
  ['Plant 4', ['g', 'g', 'g', 'g', 'y', 'g']], ['Plant 5', ['r', 'g', 'g', 'r', 'g', 'g']], ['Plant 6', ['g', 'r', 'g', 'g', 'g', 'y']],
]
const dash = ps({
  id: 'cl-dash', theme: 'light', title: 'Compliance dashboard', step: 10, demo: 'Compliance dashboard',
  kick: 'Compliance dashboard', h2: 'See the compliance gaps at all your plants <em>on one screen.</em>',
  quote: 'Plants send a compliance sheet each month. Head office finds the gap weeks later, after the bill has been paid.',
  changes: [
    { ic: icons.chart, b: 'See which plant needs attention.', t: 'Licences, PF and ESI, minimum wage, overtime, registers and night shifts, marked done, due or gap.' },
    { ic: icons.eye, b: 'Open the detail.', t: 'Click a red cell to see the worker, the challan and the register.' },
    { ic: icons.doc, b: 'Send it to the auditor.', t: 'Export the records for a plant and a month.' },
  ],
  proof: NONE,
  vis: `<style>.cl-hm{display:grid;grid-template-columns:1.1fr repeat(6,1fr);gap:4px;margin-top:12px;font-size:12px}
    .cl-hm .h{font-family:var(--mono);font-size:10px;text-transform:uppercase;letter-spacing:.04em;color:#6b7280;padding:3px 4px}
    .cl-hm .n{color:#111827;font-weight:600;padding:7px 4px}.cl-hm .c{border-radius:6px;text-align:center;padding:7px 2px;font-weight:700}
    .cl-hm .g{background:#dcf3e5;color:#146c3e}.cl-hm .y{background:#fdf0d2;color:#8a5a00}.cl-hm .r{background:#fbe0dc;color:#a12b1f}</style>
    <div class="tm">${bar('goBetter · Compliance dashboard · all plants · September', 'Sample data')}<div class="tm-body">
    <div class="tm-stats" style="--n:4;margin:0"><div><div class="n">64</div><div class="l">Contractors</div></div><div><div class="n g">61</div><div class="l">Licences valid</div></div><div><div class="n r">38</div><div class="l">Workers short on PF or ESI</div></div><div><div class="n r">7</div><div class="l">Bills on hold</div></div></div>
    <div class="cl-hm">${['Plant', 'Licence', 'PF/ESI', 'Min wage', 'Overtime', 'Registers', 'Nights'].map((x) => `<div class="h">${x}</div>`).join('')}${PLANTS.map(([n, c]) => `<div class="n">${n}</div>${c.map((x) => `<div class="c ${x}">${x === 'g' ? '✓' : x === 'y' ? 'Due' : 'Gap'}</div>`).join('')}`).join('')}</div>
    </div></div>`, wide: true,
  foot: 'Challan matching, registers and alerts are live. We set up this all-plants view for you. Numbers are samples.',
}, 'Say that this all-plants view is set up during the project.')

const training = ps({
  id: 'cl-train', theme: 'dark', title: 'Training', step: 11, demo: 'Live · training',
  kick: 'Safety training', h2: 'Safety training on the phone, <em>with a record of who passed.</em>',
  quote: 'Refresher training is a scanned attendance sheet. It is hard to tell who is due.',
  changes: [
    { ic: icons.play, b: 'Short lessons.', t: 'Induction, safety, working at height and forklift, in the worker’s language.' },
    { ic: icons.check, b: 'A test and a certificate.', t: 'Scores and dates are saved for each worker.' },
    { ic: icons.lock, b: 'Link it to the gate pass.', t: 'If a mandatory course has lapsed, you can hold the pass.' },
  ],
  proof: { n: '35+', p: 'languages that courses can be translated into.' },
  vis: `<div class="tm-fan">
    <div class="ph"><img src="assets/product/mobile/gb-learn-1-home.webp" alt="Learner home"/><em>Courses to finish</em></div>
    <div class="ph"><img src="assets/product/mobile/gb-learn-2-lesson.webp" alt="Safety lesson with picture quiz"/><em>Lesson and quiz</em></div>
    <div class="ph"><img src="assets/product/mobile/gb-learn-3-cert.webp" alt="Certificate"/><em>Certificate</em></div>
  </div>`,
  foot: 'The learning app is live. Linking a course to the gate pass is set up for each client. Sample screens; lesson photos are AI-generated.',
}, 'If training matters to them, offer the separate learning deck.')

const analytics = ps({
  id: 'cl-bi', theme: 'dark', title: 'Dashboards', demo: 'Live · dashboards', step: 10,
  kick: 'Dashboards', h2: 'See headcount and absence <em>by plant, contractor and worker.</em>',
  quote: 'A simple question about headcount turns into a week of emails between plants and contractors.',
  changes: [
    { ic: icons.chart, b: 'What plant heads look at.', t: 'People deployed against plan, absence, who is near the overtime cap, and which site is short.' },
    { ic: icons.layers, b: 'Compare contractors.', t: 'Fill rate, no-shows and compliance for each one.' },
    { ic: icons.plug, b: 'Use your own BI tool.', t: 'We can send the same data to it each day.' },
  ],
  proof: NONE,
  vis: biMock.replace('(4)', '(6)').replace('(41)', '(64)').replace('of 41', 'of 64'), wide: true, foot: 'Dashboards are live and refresh through the day. Other views, such as attrition, are built for you during the project. Numbers are samples.',
}, 'Say “near real time”. For a live count, show the headcount screen.')

/* ---------- IT and close ---------- */

const connect = note(plainSlide('cl-connect', 'dark', 'Integrations and AI',
  'Integrations and AI agents',
  'We connect to your SAP, gate devices and payroll. <em>AI agents send reminders and answer workers.</em>',
  `<div class="tel-body" style="grid-template-columns:minmax(0,.55fr) minmax(0,.45fr);align-items:center">
    <div class="tel-vis">${archMock.replace('One record, six connections', 'What we connect to').replace('INDIA · ISO 27001 · SOC 2', 'HOSTED IN INDIA').replace('VERIFIED DAYS · OT OUT', 'DAYS · OVERTIME').replace('FACE · FINGER · PASS', 'FACE · FINGER')}</div>
    <div><div class="tel-agents" style="grid-template-columns:1fr 1fr">
      ${([['Rosters', 'Suggests who can fill a short shift.', 'Live'], ['Induction', 'Takes the worker through your safety steps and a test.', 'Live'],
        ['Worker support', 'Answers questions on pay, deductions and leave.', 'Live'], ['Reminders and calls', 'Calls no-shows and chases expiring documents.', 'Live'],
        ['PF and ESI gaps', 'Follows up on gaps in the challan.', 'Beta'], ['Verification', 'Chases missing documents.', 'Beta']] as const)
        .map(([h, p, st], i) => `<div class="ag2" style="--d:${(0.2 + i * 0.08).toFixed(2)}s"><h4>${h} <span class="st2 ${st === 'Live' ? 'live' : 'beta'}">${st}</span></h4><p>${p}</p></div>`).join('')}
    </div><div class="foot" style="margin-top:12px">We use APIs, webhooks, file exchange and SFTP. We already work with SAP, Oracle, SuccessFactors and Darwinbox, and with Virdi, Gentec and Mantra devices.</div></div>
  </div>`), 'Ask for the ERP, HRMS and device names. Anything not on the list gets scoped with their IT team.')

const security = note(plainSlide('cl-security', 'light', 'Security',
  'Security and data',
  'Your workers’ data stays in India, <em>and outside auditors test our security.</em>',
  `<style>.cl-cert{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:12px}
  .cl-cert>div{background:var(--navy);color:#fff;border-radius:14px;padding:14px 16px}.cl-cert b{display:block;font-family:var(--disp);font-size:17px}
  .cl-cert span{display:block;margin-top:4px;font-size:12.5px;line-height:1.4;color:rgba(255,255,255,.8)}</style>
  <div><div class="cl-cert"><div><b>ISO 27001:2022</b><span>Certified. No non-conformities in the 2026 audit.</span></div><div><b>SOC 2 Type II</b><span>Audited, May 2025 to April 2026. No exceptions.</span></div><div><b>Security test</b><span>Once a year, by a CERT-In empanelled auditor.</span></div><div><b>DPDP Act</b><span>Assessed by Aegisra in May 2026. Rated satisfactory.</span></div></div>
  <div class="tel-sec">
    <div class="col"><div class="lbl">How we protect the data</div>
      <div class="row"><b>Hosted in Mumbai</b><span>On AWS, across more than one data centre zone.</span></div>
      <div class="row"><b>Encrypted</b><span>When stored and when sent. Personal fields are encrypted again and masked on screen.</span></div>
      <div class="row"><b>Limited access</b><span>A contractor sees only its own workers. Plant HR sees its plant. SSO is supported.</span></div>
      <div class="row"><b>Backed up</b><span>At least every 6 hours, with a recovery drill once a year.</span></div>
    </div>
    <div class="col pack"><div class="lbl">What your IT and legal teams will ask</div>
      <div class="row"><b>Who owns the data?</b><span>You do. You are the data fiduciary and we are the processor, under a signed agreement.</span></div>
      <div class="row"><b>What about fingerprints?</b><span>Gate devices send us attendance events. We do not store their biometric templates.</span></div>
      <div class="row"><b>What do workers agree to?</b><span>A consent notice in their language. They can withdraw it.</span></div>
      <div class="row"><b>What if there is a breach?</b><span>We tell you within 48 hours of a personal data breach.</span></div>
    </div>
  </div></div>`), 'Send the security pack after the call. Do not quote an uptime figure: check the contract first.')

const STATUS: [string, string, string][] = [
  ['Contractors, work orders and licence limits', 'Used by Reliance and BPCL', 'Live'],
  ['Onboarding and background checks', 'Bulk upload, WhatsApp, checks by role', 'Live'],
  ['Hiring by contractors', 'Live for store hiring. The contractor portal is set up for you', 'Set up for you'],
  ['Gate pass and induction', 'Used by BPCL and Reliance', 'Live'],
  ['Attendance, rosters, worker app and AI help', 'Face, phone and gate devices. Chatbot for pay questions', 'Live'],
  ['Overtime', 'The register is live. Caps and consent are set up for you', 'Live · part set up'],
  ['Night shift and midnight rules', 'Set up for each state and plant', 'Set up for you'],
  ['Payroll, tax and minimum wage', 'PF, ESI, professional tax, welfare fund, tax declaration', 'Live'],
  ['PF and ESI matching', 'Reading and matching is live. The follow-up agent is in beta', 'Live · agent in beta'],
  ['Contractor bills and registers', 'Bills checked against punches and rates', 'Live'],
  ['Compliance dashboard and custom views', 'All-plants view, attrition and others', 'Set up for you'],
  ['Demand forecast and absence prediction', 'Built for pilots', 'Pilot'],
  ['Hourly payroll', 'Overtime hours are converted to days', 'Not supported'],
]
const statusSlide = note(plainSlide('cl-status', 'light', 'What is live',
  'What is ready', 'What is live today, what we set up for you, <em>and what we do not do.</em>',
  `<style>.cl-st{display:grid;grid-template-columns:1.2fr 1.4fr 190px;background:#fff;border:1px solid var(--border);border-radius:14px;overflow:hidden}
  .cl-st>div{padding:6.5px 16px;border-top:1px solid var(--border);font-size:13.5px;line-height:1.35;color:var(--text);display:flex;align-items:center}
  .cl-st>div:nth-child(-n+3){border-top:0}.cl-st b{color:var(--ink)}
  .cl-st em{font-style:normal;font-weight:600;font-size:12px;padding:4px 11px;border-radius:99px;background:#dcf3e5;color:#146c3e}
  .cl-st em.s{background:#e6ebfb;color:#1b2d93}.cl-st em.p{background:#fdf0d2;color:#8a5a00}.cl-st em.n{background:#fbe0dc;color:#a12b1f}</style>
  <div class="cl-st">${STATUS.map(([a, b, st]) => `<div><b>${a}</b></div><div>${b}</div><div><em class="${st.startsWith('Live') ? '' : st === 'Pilot' ? 'p' : st === 'Not supported' ? 'n' : 's'}">${st}</em></div>`).join('')}</div>`),
  'Buyers trust this slide. Do not skip the last two rows.')

const start = note(plainSlide('cl-start', 'darker', 'How to start',
  'How to start', 'Which plant should go first, <em>and who will own it on your side?</em>',
  `<div><div class="tel-phase4">
    ${([['3 to 4 weeks', 'Agree the rules', 'Your contractors, work orders, shifts, approvals and state rules.', 'You and us'],
      ['4 to 6 weeks', 'Connect and set up', 'SAP or ERP, gate devices and sign-in. We load your data.', 'Us, with your IT team'],
      ['6 to 8 weeks', 'Run one plant', 'Gate passes, attendance, overtime and PF checks for a full pay cycle.', 'You and us'],
      ['Your pace', 'Add the other plants', 'Same set-up, with each state’s wages, holidays and language.', 'Us']] as const)
      .map(([w, h, p, o], i) => `<div class="ph4" style="--d:${(0.15 * (i + 1)).toFixed(2)}s"><div class="w">${w}</div><h4>${h}</h4><p>${p}</p><div class="who">${o}</div></div>`).join('')}
  </div>
  <div class="tel-close" style="margin-top:16px;grid-template-columns:1.2fr .8fr">
    <div class="tel-band ghost" style="margin:0;grid-template-columns:auto 1fr"><span class="bl">What we measure</span><p>PF and ESI gaps found, billed shifts held, days to close the month, and days from joining to gate pass. If you stop after the pilot, you get your data back.</p></div>
    <div class="tel-contact"><div class="nm">Anuj Saxena</div><div class="rl">Director, Product · BetterPlace</div><a href="mailto:anuj.saxena@betterplace.co.in?subject=${encodeURIComponent('goBetter CLMS')}">anuj.saxena@betterplace.co.in</a></div>
  </div><div class="foot" style="margin-top:12px">Allow 3 to 4 months to finish the first plant. Timings are typical and we confirm yours at the start. You pay for each active worker, each month. Devices are separate.</div></div>`, { glow: true }), 'Leave with the name of the first plant and its owner.')

const fix = (s: SlideDef): SlideDef => ({ ...s, html: s.html
  .replace('vendors, with licences, work orders and challans', 'contractors, with licences, work orders and challans')
  .replace('<b>90% less payroll leakage, 80% less vendor non-compliance</b>, and rule changes that take a seventh of the time.', '<b>90% fewer wrong or extra wage payments, 80% less contractor non-compliance</b>, and rule changes 7 times faster.')
  .replace('Vendors, contracts and work orders come from SAP.', 'Contractors, contracts and work orders come from SAP.')
  .replace('*BPCL’s own published footprint, BRSR FY2024-25.', '*Refineries BPCL runs, from its BRSR FY2024-25. This is not a count of goBetter sites.') })
const reliance = note(fix(relianceSlide('cl-ril')), 'Reliance is the scale proof. Point to the row that matches their problem.')
const bpcl = note(fix(bpclSlide('cl-bpcl')), 'BPCL is the closest match for a plant with gates, devices and SAP.')

export const clmsSlides: SlideDef[] = [
  cover, reliance, bpcl, problem, codes, compliance, modules,
  contractors, orders, hire, bulk, whatsapp, verify, gate,
  attend, midnight, roster, women, app, overtime, wages, tax, ask, challan, bills, registers, dash, scorecard, training, analytics,
  connect, security, statusSlide, who, start,
]

/** For a 20-minute leadership call. */
export const clmsShortSlides: SlideDef[] = [
  cover, reliance, bpcl, codes, compliance, modules,
  bulk, gate, midnight, roster, tax, ask, challan, bills, dash,
  connect, security, statusSlide, start,
]
