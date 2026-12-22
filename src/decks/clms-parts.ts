import { plainSlide, bar, row } from './story-kit'

// Slides and screens shared by the standard CLMS deck (clms.ts) and client cuts (syrma-review.ts).

// Source for the three slides below: collateral/skh-credentials/BetterPlace-Credentials-SKH-v2.pdf (its vendor, store and
// plant numbers are the latest). Reliance stays at 5 lakh a month (user, 22 Dec 2026). Zepto and Hindalco are left out: former customers.
const credCss = `<style>
.crd{display:grid;gap:12px}
.crd-lg{position:absolute;right:66px;top:92px;background:#fff;border:1px solid var(--border);border-radius:14px;height:72px;min-width:72px;padding:6px 10px;display:grid;place-items:center}.crd-lg img{max-height:58px;max-width:120px;display:block}
.crd .nums{display:grid;grid-template-columns:1.35fr 1fr 1fr 1fr;gap:12px}
.crd .num{background:#fff;border:1px solid var(--border);border-radius:14px;padding:12px 16px}
.crd .num b{display:block;font-family:var(--disp);font-size:27px;line-height:1.1;color:var(--ink)}
.crd .num span{font-size:13px;line-height:1.4;color:var(--text)}
.crd .num.hot{background:linear-gradient(120deg,#0c1442,#1b2d93)}.crd .num.hot b{color:var(--yellow);font-size:32px}.crd .num.hot span{color:rgba(255,255,255,.88)}
.crd .did{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}
.crd .d{background:#fff;border:1px solid var(--border);border-top:3px solid var(--navy);border-radius:12px;padding:11px 13px}
.crd .d h4{margin:0 0 4px;font-family:var(--disp);font-size:14.5px;line-height:1.25;color:var(--ink)}
.crd .d p{margin:0;font-size:12.5px;line-height:1.42;color:var(--text)}
.crd .res{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.crd .res div{background:#0c1442;border-radius:14px;padding:11px 18px;display:flex;align-items:center;gap:12px;color:#fff;font-size:13.5px;line-height:1.35}
.crd .res b{font-family:var(--disp);font-size:25px;color:var(--yellow);white-space:nowrap}
.crd .bp{display:grid;grid-template-columns:1fr 1.15fr;gap:14px}
.crd .live{background:linear-gradient(150deg,#0a0f30,#1b2d93);border-radius:16px;padding:16px 20px;color:#fff}
.crd .live .k{font-family:var(--mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#7ee2a8}
.crd .live .big{font-family:var(--disp);font-weight:800;font-size:46px;line-height:1.1;margin:4px 0 10px}
.crd .live .tri{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px}
.crd .live .tri div{background:rgba(255,255,255,.08);border-radius:10px;padding:8px 11px;font-size:12px}.crd .live .tri b{display:block;font-family:var(--disp);font-size:17px}
.crd .live .br{display:grid;grid-template-columns:104px 1fr 48px;gap:10px;align-items:center;font-size:12.5px;margin-top:7px}
.crd .live .br i{display:block;height:7px;border-radius:9px;background:rgba(255,255,255,.14);overflow:hidden}.crd .live .br i u{display:block;height:100%;background:var(--yellow)}
.crd .live .br span:last-child{text-align:right;font-weight:600}
.crd .cl{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.crd .c{background:#fff;border:1px solid var(--border);border-radius:16px;padding:18px 20px}
.crd .c .im{height:56px;display:flex;align-items:center;margin-bottom:10px}.crd .c .im img{max-height:52px;max-width:170px}
.crd .c .k{font-family:var(--mono);font-size:10.5px;letter-spacing:.07em;text-transform:uppercase;color:#6b7280}
.crd .c h4{margin:3px 0 4px;font-family:var(--disp);font-size:20px;color:var(--ink)}.crd .c p{margin:0;font-size:13.5px;line-height:1.45;color:var(--text)}
.slide > .tel.norail:has(.crd){padding-top:96px}
</style>`
const cards = (l: [string, string][]) => l.map(([h, t]) => `<div class="d"><h4>${h}</h4><p>${t}</p></div>`).join('')

export const relianceSlide = (id: string) => plainSlide(id, 'light', 'Reliance', 'Who uses it · Reliance Retail, Jio and oil-to-chemicals',
  'Reliance manages 5 lakh contract workers a month <em>on goBetter.</em>',
  `<div class="crd">${credCss}<div class="crd-lg"><img src="assets/logo/c-reliance.jpg" alt="Reliance"/></div>
    <div class="nums"><div class="num hot"><b>5,00,000+</b><span>contract workers active each month, on one system</span></div><div class="num"><b>4,000+</b><span>vendors, with licences, work orders and challans</span></div><div class="num"><b>20,000+</b><span>retail stores and Jio sites</span></div><div class="num"><b>40+</b><span>Reliance manufacturing facilities*</span></div></div>
    <div class="did">${cards([
      ['Gate passes', 'Issued only after licence, work order, verification and induction are done.'],
      ['Devices at the gate', 'Face and biometric devices. They work offline and send the punches later.'],
      ['Attendance to payroll', 'Punches go into shifts, overtime and the wage sheet. Nobody types them again.'],
      ['100% of records checked', 'All vendors are checked each month, not only before an audit.'],
      ['PF and ESI checks', 'Challans are matched to each worker’s wage.'],
      ['Inactive workers', 'They are parked, not deleted. If they return, their record is still there.'],
      ['Absconding', 'No-shows are flagged, access is stopped and settlement starts.'],
      ['Audit reports', 'Muster roll, wage, overtime and contractor registers in one click.'],
      ['No ghost workers', 'Duplicates and people who did not work are caught before the pay run.'],
      ['Rules without code', 'Wage, overtime and compliance rules are changed in settings.'],
    ])}</div>
    <div class="res"><div><b>−90%</b>wrong or extra wage payments</div><div><b>−80%</b>vendor non-compliance</div><div><b>7×</b>faster to change a rule</div></div>
    <div class="foot">Results are reported by the client, against their own prior year. *Reliance’s own footprint. goBetter covers the sites in its contract-labour programme.</div></div>`)

export const bpclSlide = (id: string) => plainSlide(id, 'light', 'Bharat Petroleum', 'Who uses it · Bharat Petroleum refineries and plants',
  'BPCL knows who is inside its refineries <em>at any moment.</em>',
  `<div class="crd">${credCss}<div class="crd-lg"><img src="assets/logo/c-Bharat_Petroleum.png" alt="Bharat Petroleum"/></div><div class="bp">
    <div style="display:grid;gap:12px;align-content:start"><div class="live"><div class="k">● Live count · sample screen</div><div class="big">21,321</div>
      <div class="tri"><div><b>17,604</b>contract workers</div><div><b>3,212</b>own employees</div><div><b>505</b>visitors</div></div>
      ${([['Main gate', 9552], ['Process units', 7408], ['Tank farm', 3573], ['Jetty', 788]] as const).map(([n, v]) => `<div class="br"><span>${n}</span><i><u style="width:${Math.round(v / 95.52)}%"></u></i><span>${v.toLocaleString('en-IN')}</span></div>`).join('')}</div>
      <div class="nums" style="grid-template-columns:repeat(3,1fr)"><div class="num"><b>20,000+</b><span>contract workers on goBetter</span></div><div class="num"><b>3</b><span>refineries: Mumbai, Kochi, Bina*</span></div><div class="num"><b>54</b><span>LPG plants and about 80 depots*</span></div></div></div>
    <div style="display:grid;gap:12px;align-content:start"><div class="did" style="grid-template-columns:1fr 1fr">${cards([
      ['Live count', 'Contract workers, own employees and visitors, for each gate and unit.'],
      ['Gate passes', 'Issued, renewed and closed in the system. A pass stops after 30 days without a punch.'],
      ['SAP is the master', 'Vendors, contracts and work orders come from SAP. No double entry.'],
      ['Devices at the gate', 'Biometric entry tied to a valid pass. Works offline too.'],
      ['Licences and insurance', 'Checked for each contract before anyone is deployed.'],
      ['Visitors', 'Same gate, same count as the workforce.'],
    ])}</div>
    <div class="res" style="grid-template-columns:1fr"><div style="padding:15px 18px"><b>100% checked</b>Licence limit, insurance and a valid pass are checked for each contract worker before entry.</div></div></div></div>
    <div class="foot">The live count is a sample screen. *BPCL’s own footprint, BRSR FY2024-25. This is not a count of goBetter sites.</div></div>`)

const CLIENTS: [string, string, string, string, string][] = [
  ['c-jll.png', 'JLL', 'Real estate and facilities', '20,000 workers', 'Contract workforce on the platform.'],
  ['c-bigbasket.png', 'BigBasket', 'Grocery e-commerce', '40,000 workers', 'Contract workforce on the platform.'],
  ['c-dubai-holding.svg', 'Dubai Holding', 'Real estate and hospitality', '15,000 workers', 'Ejadah’s frontline workforce on the platform.'],
  ['c-titan.png', 'Titan', 'Retail · Tata Group', 'Contract workforce', 'Plus an incentive programme for retail staff.'],
  ['c-yokohama.png', 'Yokohama', 'Tyre manufacturing', 'Plant workforce', 'Frontline workforce on the platform.'],
  ['c-meesho.svg', 'Meesho', 'Social commerce', '1.5 lakh people', 'Learning on the phone, with 85% completion.'],
]
export const clientsSlide = (id: string) => plainSlide(id, 'light', 'More clients', 'Who uses it · more clients',
  'Factories, facilities and retail <em>use it too.</em>',
  `${credCss}<div class="crd"><div class="cl">${CLIENTS.map(([img, n, k, h, t]) => `<div class="c"><div class="im"><img src="assets/logo/${img}" alt="${n}"/></div><div class="k">${n} · ${k}</div><h4>${h}</h4><p>${t}</p></div>`).join('')}</div>
    <div class="foot">Outcomes are reported by the client.</div></div>`)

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
