import { plainSlide, bar, row } from './story-kit'

// Slides and screens shared by the standard CLMS deck (clms.ts) and client cuts (syrma-review.ts).
// Client facts: collateral/jsl-client-references/references.html. Results are client-reported.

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
export const caseSlide = (id: string, title: string, kick: string, h2: string, nums: [string, string][], did: [string, string][], band: string, foot: string) =>
  plainSlide(id, 'light', title, kick, h2, `${caseCss}<div><div class="syr-case">
    <div class="nums">${nums.map(([n, l]) => `<div class="num"><b>${n}</b><span>${l}</span></div>`).join('')}</div>
    <div class="did">${did.map(([h, t]) => `<div class="d"><h4>${h}</h4><p>${t}</p></div>`).join('')}</div></div>
    <div class="tel-band light" style="margin-top:12px"><span class="bl">Results</span><p>${band}</p></div>
    <div class="foot" style="margin-top:8px">${foot}</div></div>`)

export const relianceSlide = (id: string) => caseSlide(id, 'Reliance', 'Who uses it · Reliance Retail, Jio and oil-to-chemicals',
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
export const bpclSlide = (id: string) => caseSlide(id, 'Bharat Petroleum', 'Who uses it · Bharat Petroleum refineries and plants',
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

export const midnightUI = `<div class="tm">
  ${bar('goBetter · Attendance · C shift 22:00–06:00 · Monday 16 November', 'Sample data')}
  <div class="tm-body"><div class="tm-rows" style="margin-top:0">
    ${row('Ravi S. · in 21:56 Mon · out 06:04 Tue', 'Counted on Monday · effective 7 h 30 min after a 30 min break', 'Present', 'g')}
    ${row('Meena K. · in 00:12 Tue · out 06:03 Tue', 'Counted on Monday · late by 2 h 12 min from the 22:00 start', 'Late', 'y', 'warn')}
    ${row('Arjun P. · in 21:58 Mon · out 08:00 Tue', '2 h after shift end · approved by supervisor · paid as overtime', 'Overtime 2 h', 'b')}
    ${row('Arjun P. · full attendance this month', 'Paid under the attendance incentive head, not as overtime', 'Incentive', 'g')}
    ${row('Suresh V. · in 22:03 Mon · no out punch', 'Correction asked on the phone · waiting for the supervisor', 'Correction', 'y')}
  </div></div></div>`
const CHECKS: [string, string, string][] = [
  ['Before the gate pass', 'Contractor licence and headcount', 'If the contractor is over its licence or the licence has lapsed, the pass is not issued.'],
  ['Before the shift', 'Hours, weekly off and night consent', 'The roster refuses a shift that breaks the daily or weekly limit, or puts a woman on nights without consent.'],
  ['Before overtime', 'Consent, approval and the quarterly cap', 'Supervisors get a warning near the cap. Overtime is paid at twice the rate.'],
  ['Before wages', 'Minimum wage by state and skill', 'A rate below the minimum cannot be saved.'],
  ['Before the vendor bill', 'PF and ESI for each worker', 'Challans are matched to workers. You can hold the bill until the gap is closed.'],
  ['Before an audit', 'Registers and the annual return', 'Muster roll, wage, overtime and contractor registers come from the same data.'],
]
export const complianceSlide = (id: string, who: string) => plainSlide(id, 'darker', '100% compliance check',
  '100% compliance check · all workers, all contractors, each month',
  'We check 100% of your contract workers, <em>not a sample.</em>',
  `<style>
  .syr-chk{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
  .syr-chk .c{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.14);border-left:3px solid var(--yellow);border-radius:14px;padding:16px 18px}
  .syr-chk .w{font-family:var(--mono);font-size:11px;letter-spacing:.07em;text-transform:uppercase;color:var(--yellow)}
  .syr-chk h4{margin:6px 0;font-family:var(--disp);font-size:17px;color:#fff}
  .syr-chk p{margin:0;font-size:13.5px;line-height:1.5;color:rgba(255,255,255,.82)}</style>
  <div><div class="syr-chk">${CHECKS.map(([w, h, t]) => `<div class="c"><div class="w">${w}</div><h4>${h}</h4><p>${t}</p></div>`).join('')}</div>
  <div class="tel-band ghost" style="margin-top:14px"><span class="bl">Why it matters</span><p>If a contractor does not pay wages, PF or ESI, the liability comes to ${who} as the principal employer. These checks show you the gap while you can still act on it.</p></div>
  <div class="foot" style="margin-top:8px">Limits and consent rules are set for each state with your team. Legal interpretation stays with you and your advisors.</div></div>`, { glow: true })
