import type { SlideDef } from '../lib/types'
import { icons } from './html'
import { makeRail, bar, row, problemSlide, plainSlide, coverRing } from './story-kit'

// SNABBIT · HRMS product demonstration at Snabbit's office, Tue 8 Dec 2026, 3:00 PM.
// Built from "Snabbit HRMS Requirements" (13 requirements in four groups) and the invitation's
// six asks: module coverage, available vs customisation, integrations, implementation and
// timelines, commercials, support and SLAs. Slides follow THEIR numbering (1.1 … 4.2).
// What we know (public, Dec 2026): quick-service home help in 10–15 minutes; Delhi NCR, Mumbai,
// Bengaluru, Pune, Hyderabad; 140 micromarkets (May 2026); 15,000+ experts, all women (Apr 2026,
// Series D coverage); guaranteed monthly pay plus incentives; HR postings mention off-roll staff,
// staffing partners and payroll vendors, and Darwinbox. Who is on whose rolls is NOT confirmed:
// the deck says "on your rolls or a partner's" and asks.
// Never quote press criticism (pay deductions, rest areas) back at them.
// Mocks use a fictional Mumbai demo set-up (Powai cluster); names and numbers are illustrative.
// Statuses: Live (in the product today) · Configured (set up on live parts for Snabbit).
// Prices never appear here: the commercial proposal is a separate document.

const GROUPS = ['Core HRMS', 'Vendor management', 'Compliance', 'Dashboards and controls']
const rail = makeRail(GROUPS, [], false)
const Q = 'The problem'

const n = (lines: string[]) => `<ul>${lines.map((l) => `<li>${l}</li>`).join('')}</ul>`

export const snCss = `<style>
.sn-idx { display: grid; grid-template-columns: 1.05fr .95fr; gap: 16px; }
.sn-idx .col { background: #fff; border: 1px solid var(--border); border-radius: 16px; padding: 14px 18px; }
.sn-idx .lbl { font-family: var(--mono); font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--navy); margin-bottom: 6px; }
.sn-idx .q { display: grid; grid-template-columns: 26px 1fr 54px; gap: 10px; align-items: start; padding: 8px 0; border-top: 1px solid var(--border); font-size: .84rem; line-height: 1.4; color: var(--text); animation: telpop .4s var(--ease) both; animation-delay: var(--d); }
.sn-idx .q .k { font-family: var(--disp); font-weight: 800; color: var(--navy); }
.sn-idx .q b { color: var(--ink); display: block; }
.sn-idx .q .s { font-family: var(--mono); font-size: 11px; font-weight: 700; color: var(--ink); background: var(--yellow); border-radius: 8px; text-align: center; padding: 3px 0; }
.sn-idx .ag { display: grid; grid-template-columns: 70px 1fr; gap: 10px; padding: 8px 0; border-top: 1px solid var(--border); font-size: .84rem; line-height: 1.4; color: var(--text); animation: telpop .4s var(--ease) both; animation-delay: var(--d); }
.sn-idx .ag .t { font-family: var(--mono); font-size: 11px; color: var(--navy); font-weight: 700; }
.sn-idx .ag b { color: var(--ink); }
.sn-req { display: grid; grid-template-columns: 40px .95fr 1.9fr 96px 56px; gap: 0; font-size: 11.5px; line-height: 1.3; background: #fff; border: 1px solid var(--border); border-radius: 14px; overflow: hidden; }
.sn-req > div { padding: 3px 9px; min-height: 24px; border-top: 1px solid var(--border); display: flex; align-items: center; color: var(--text); }
.sn-req .h { border-top: 0; background: var(--surface); font-family: var(--mono); font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
.sn-req .c { font-family: var(--mono); font-weight: 700; color: var(--navy); }
.sn-req .m { color: var(--ink); font-weight: 600; }
.sn-req .g { background: rgba(33,66,185,.05); font-family: var(--mono); font-size: 10px; letter-spacing: .08em; text-transform: uppercase; color: var(--navy); font-weight: 700; grid-column: 1 / -1; padding: 2px 9px; min-height: 0; }
.sn-req .st span { font-family: var(--mono); font-size: 10.5px; font-weight: 700; padding: 3px 8px; border-radius: 999px; white-space: nowrap; }
.sn-req .st .live { background: rgba(61,190,123,.18); color: #1a8f52; }
.sn-req .st .cfg { background: rgba(33,66,185,.12); color: var(--navy); }
.sn-req .st .bld { background: rgba(109,63,217,.12); color: #5b34c4; }
.sn-req .sl { font-family: var(--mono); font-size: 11px; font-weight: 700; color: var(--ink); justify-content: center; }
.sn-inc { display: grid; grid-template-columns: .9fr 1.1fr; gap: 14px; }
.sn-inc .card { background: #181F1F; color: #fff; border-radius: 16px; padding: 14px 16px; }
.sn-inc .card .who { font-size: 12px; color: rgba(255,255,255,.7); }
.sn-inc .card .who b { color: #fff; font-size: 14px; display: block; }
.sn-inc .card .amt { font-family: var(--disp); font-weight: 800; font-size: 30px; color: var(--yellow); margin: 8px 0 2px; line-height: 1; }
.sn-inc .card .sub { font-family: var(--mono); font-size: 10.5px; color: rgba(255,255,255,.65); text-transform: uppercase; letter-spacing: .06em; }
.sn-inc .card .bars { margin-top: 10px; display: flex; flex-direction: column; gap: 8px; }
.sn-inc .card .b { font-size: 11.5px; }
.sn-inc .card .b .t { display: flex; justify-content: space-between; margin-bottom: 3px; color: rgba(255,255,255,.85); }
.sn-inc .card .b .tr { height: 7px; border-radius: 4px; background: rgba(255,255,255,.12); overflow: hidden; }
.sn-inc .card .b .tr i { display: block; height: 100%; width: var(--w); background: var(--yellow); transform-origin: left; animation: telgrow .9s var(--ease) both; animation-delay: var(--d, .3s); }
.sn-inc .card .nx { margin-top: 10px; font-size: 11.5px; background: rgba(255,196,1,.14); border: 1px solid rgba(255,196,1,.35); border-radius: 10px; padding: 7px 9px; color: #fff; }
.sn-inc .card .hold { margin-top: 6px; font-size: 11px; color: rgba(255,255,255,.7); }
.sn-mc { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 12px; }
.sn-mc .s { border: 1px solid var(--border); border-radius: 12px; padding: 9px 10px; background: #fff; animation: telpop .4s var(--ease) both; animation-delay: var(--d); }
.sn-mc .s .r { font-family: var(--mono); font-size: 10px; letter-spacing: .06em; text-transform: uppercase; color: var(--muted); }
.sn-mc .s b { display: block; font-size: 12.5px; color: var(--ink); margin: 3px 0; }
.sn-mc .s small { font-size: 11px; color: var(--text); line-height: 1.35; display: block; }
.sn-mc .s.done { border-color: rgba(61,190,123,.6); background: rgba(61,190,123,.06); }
.sn-mc .s.on { border: 2px solid var(--yellow); }
.sn-mc .s.wait { background: var(--surface); }
.sn-sla { display: grid; grid-template-columns: 150px 1fr 1fr; background: #fff; border: 1px solid var(--border); border-radius: 14px; overflow: hidden; font-size: 12.5px; line-height: 1.4; }
.sn-sla > div { padding: 7px 12px; border-top: 1px solid var(--border); color: var(--text); }
.sn-sla .h { border-top: 0; background: var(--surface); font-family: var(--disp); font-weight: 700; color: var(--ink); font-size: 13px; }
.sn-sla .h.p { background: rgba(255,196,1,.25); }
.sn-sla .k { font-family: var(--mono); font-size: 10.5px; letter-spacing: .06em; text-transform: uppercase; color: var(--navy); font-weight: 700; }
.sn-two { display: grid; grid-template-columns: 1.2fr .8fr; gap: 16px; align-items: start; }
.sn-side { background: #f7f8fb; border: 1px solid var(--border); border-radius: 14px; padding: 14px 16px; }
.sn-side .lbl { font-family: var(--mono); font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--navy); margin-bottom: 6px; }
.sn-side .it { padding: 7px 0; border-top: 1px solid var(--border); font-size: .82rem; line-height: 1.42; color: var(--text); }
.sn-side .it b { color: var(--ink); display: block; }
.sn-com { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
.sn-com .x { background: #fff; border: 1px solid var(--border); border-radius: 16px; padding: 16px 18px; animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.sn-com .x .t { font-family: var(--mono); font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--navy); }
.sn-com .x h4 { margin: 6px 0; font-family: var(--disp); font-size: 1.05rem; color: var(--ink); }
.sn-com .x p { margin: 0; font-size: .84rem; line-height: 1.48; color: var(--text); }
.sn-com .x.on { border: 2px solid var(--yellow); }
.sn-hub { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 10px; }
.sn-hub > div { background: var(--surface); border-radius: 10px; padding: 8px 10px; }
.sn-hub .n { font-family: var(--disp); font-weight: 800; font-size: 19px; color: var(--navy); line-height: 1; }
.sn-hub .n.hot { color: var(--red); }
.sn-hub .l { font-family: var(--mono); font-size: 10px; letter-spacing: .05em; text-transform: uppercase; color: var(--muted); margin-top: 4px; }
.sn-lv { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-bottom: 10px; }
.sn-lv > div { border: 1px solid var(--border); border-radius: 10px; padding: 7px 9px; font-size: 11px; color: var(--text); background: #fff; }
.sn-lv b { display: block; font-size: 12px; color: var(--ink); }
.sn-lv .on { border: 2px solid var(--yellow); }
.sn-app .scr { background: #f5f6fa; }
.sn-app .hd { background: #181F1F; color: #fff; padding: 30px 14px 10px; font-size: 13px; font-weight: 700; display: flex; justify-content: space-between; align-items: center; }
.sn-app .hd small { font-size: 10.5px; font-weight: 500; opacity: .75; display: block; }
.sn-app .hd .pill { font-family: var(--mono); font-size: 10px; background: var(--yellow); color: var(--ink); border-radius: 999px; padding: 3px 8px; }
.sn-app .bd { padding: 10px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
.sn-app .map { height: 118px; border-radius: 14px; position: relative; overflow: hidden; background: linear-gradient(0deg, rgba(255,255,255,.4), rgba(255,255,255,.4)), repeating-linear-gradient(28deg, #dfe6ee 0 2px, transparent 2px 34px), repeating-linear-gradient(-62deg, #dfe6ee 0 3px, transparent 3px 46px), #eef2f6; }
.sn-app .map .fence { position: absolute; left: 50%; top: 50%; width: 112px; height: 112px; margin: -56px 0 0 -56px; border-radius: 50%; border: 2px dashed #1a8f52; background: rgba(61,190,123,.12); }
.sn-app .map .pin { position: absolute; left: 56%; top: 44%; width: 16px; height: 16px; margin: -8px; border-radius: 50%; background: #F70F79; box-shadow: 0 0 0 6px rgba(247,15,121,.25); animation: telpulse 1.6s ease-in-out infinite; }
.sn-app .map .lb { position: absolute; left: 8px; bottom: 8px; font-family: var(--mono); font-size: 10px; background: #fff; border-radius: 6px; padding: 3px 6px; color: #1a8f52; font-weight: 700; }
.sn-app .card { background: #fff; border-radius: 12px; padding: 9px 10px; font-size: 11px; line-height: 1.38; color: #333; box-shadow: 0 1px 2px rgba(0,0,0,.06); animation: telpop .4s var(--ease) both; animation-delay: var(--d, 0s); }
.sn-app .card b { color: #111; font-size: 11.5px; }
.sn-app .ok { color: #1a8f52; font-weight: 700; }
.sn-app .warn { color: #b45309; font-weight: 700; }
.sn-app .btn { text-align: center; background: #F70F79; color: #fff; font-weight: 700; font-size: 12.5px; border-radius: 12px; padding: 10px 0; margin-top: auto; }
.sn-app .btn.sec { background: #fff; color: #181F1F; border: 1px solid #ddd; }
.sn-app .tiles { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; }
.sn-app .tiles div { background: #fff; border-radius: 9px; padding: 6px 4px; text-align: center; font-size: 9.5px; color: #666; }
.sn-app .tiles b { display: block; font-family: var(--disp); font-size: 16px; color: #181F1F; }
.sn-app .day { display: grid; grid-template-columns: 1fr auto; gap: 2px 6px; background: #fff; border-radius: 10px; padding: 7px 9px; font-size: 10.5px; color: #555; }
.sn-app .day b { font-size: 11px; color: #111; }
.sn-app .chips { display: flex; gap: 5px; flex-wrap: wrap; }
.sn-app .chips span { font-size: 10.5px; border: 1px solid #ddd; background: #fff; border-radius: 999px; padding: 4px 8px; color: #333; }
.sn-app .chips span.on { border-color: #F70F79; background: #fff0f7; color: #c0085c; font-weight: 700; }
.sn-app .tl { display: flex; flex-direction: column; gap: 6px; font-size: 10.5px; color: #444; }
.sn-app .tl div { display: flex; gap: 7px; align-items: center; }
.sn-app .tl i { width: 9px; height: 9px; border-radius: 50%; background: #3dbe7b; flex: none; }
.sn-app .tl i.p { background: #d6d6d6; }
.sn-stat { display: grid; grid-template-columns: 1.1fr 1fr 1fr; gap: 12px; }
.sn-stat .tm-rows { gap: 5px; }
</style>`

/* ---------------- mocks (fictional Mumbai demo set-up · illustrative) ---------------- */

const onboardPhones = `
<div class="wa-row">
  <div class="wa" style="--d:.1s" data-cycle="4200">
    <div class="scr">
      <div class="top"><i>S</i><div>Joining assistant<small>Snabbit joining · verified</small></div></div>
      <div class="langbar"><div class="lang"><span class="cyc">English</span><span class="cyc">हिन्दी</span></div></div>
      <div class="chat">
        <div class="cycpane">
          <div class="m">Hi Rekha, welcome to Snabbit. Your training at the Andheri centre is done. Let’s finish your joining.<div class="btns"><span>Start</span></div></div>
          <div class="m">Do you agree to share your Aadhaar, PAN and bank details for verification?<div class="btns"><span>Yes, I agree</span></div></div>
          <div class="m me">Yes, I agree</div>
        </div>
        <div class="cycpane">
          <div class="m">नमस्ते रेखा, Snabbit में आपका स्वागत है। आपकी ट्रेनिंग पूरी हो गई है। चलिए जॉइनिंग पूरी करें।<div class="btns"><span>शुरू करें</span></div></div>
          <div class="m">क्या आप आधार, पैन और बैंक जानकारी जाँच के लिए साझा करने की सहमति देती हैं?<div class="btns"><span>हाँ, मैं सहमत हूँ</span></div></div>
          <div class="m me">हाँ, मैं सहमत हूँ</div>
        </div>
      </div>
    </div>
    <div class="wa-cap">1 · Consent, in her language</div>
  </div>
  <div class="wa" style="--d:.3s">
    <div class="scr">
      <div class="top"><i>S</i><div>Joining assistant<small>Snabbit joining · verified</small></div></div>
      <div class="chat">
        <div class="m" style="--d:.5s">Enter the OTP sent to the mobile linked to your Aadhaar.</div>
        <div class="m sys" style="--d:.8s">Aadhaar authenticated · name, date of birth and photo received</div>
        <div class="m me" style="--d:1.1s"><div class="img">PAN · XXXXX 4821 K</div></div>
        <div class="m sys" style="--d:1.4s">PAN valid · name matches Aadhaar</div>
        <div class="m sys" style="--d:1.8s">Bank account verified · ₹1 deposit · name match 96%</div>
      </div>
    </div>
    <div class="wa-cap">2 · Aadhaar, PAN, bank verified</div>
  </div>
  <div class="wa" style="--d:.5s">
    <div class="scr">
      <div class="top"><i>S</i><div>Joining assistant<small>Snabbit joining · verified</small></div></div>
      <div class="chat">
        <div class="m" style="--d:.7s">Your appointment letter is ready. Please read and sign.<div class="doc">Appointment_Letter_Rekha.pdf</div><div class="btns"><span>Sign</span></div></div>
        <div class="m sys" style="--d:1.1s">Signed · health cover enrolment sent · uniform size M recorded</div>
        <div class="m" style="--d:1.5s">You start Monday at the Powai hub, 8:00 AM shift. Your employee ID is SNB-MUM-20418.<div class="btns"><span>Got it</span></div></div>
      </div>
    </div>
    <div class="wa-cap">3 · Letter signed, cover enrolled, first shift</div>
  </div>
</div>`

const attendMock = `
<div class="tm">
  ${bar('goBetter Attend · Mumbai · Powai cluster · Tue 8 Dec, 10:30', 'Live')}
  <div class="tm-body">
    <div class="tm-kpis" style="margin-top:0;grid-template-columns:repeat(4,1fr)">
      <div><div class="n">412</div><div class="l">Rostered today</div></div>
      <div><div class="n">386</div><div class="l">Logged in</div></div>
      <div><div class="n">14</div><div class="l">On approved leave</div></div>
      <div><div class="n hot">12</div><div class="l">Not logged in, no leave</div></div>
    </div>
    <div class="tm-util wd">
      <div class="u"><span>Powai</span><span class="b"><i style="--w:96%"></i></span><span class="v">98 / 102</span></div>
      <div class="u"><span>Chandivali</span><span class="b"><i style="--w:95%;--d:.5s"></i></span><span class="v">71 / 75</span></div>
      <div class="u"><span>Vikhroli</span><span class="b"><i style="--w:89%;--d:.6s;--bc:#FF9518"></i></span><span class="v">58 / 65</span></div>
      <div class="u"><span>Ghatkopar</span><span class="b"><i style="--w:94%;--d:.7s"></i></span><span class="v">83 / 88</span></div>
      <div class="u"><span>Kanjurmarg</span><span class="b"><i style="--w:93%;--d:.8s"></i></span><span class="v">76 / 82</span></div>
    </div>
    <div class="tm-rows" style="margin-top:10px">
      ${row('Shift hours from the expert app', 'Login and logout come in from your app every 15 minutes · face check at the start of the shift', 'Synced', 'g')}
      ${row('Vikhroli · 7 not logged in', '3 called by the team lead · 2 on the way · 2 unreachable, flagged for day-2 follow-up', 'Follow up', 'r', 'hot')}
    </div>
  </div>
</div>`

const payMock = `
<div class="tm">
  ${bar('goBetter Payroll · November · Mumbai · 1,240 people', 'Live')}
  <div class="tm-body" data-cycle="1500">
    <div class="tm-steps">
      <div class="st cyc"><span class="dot"><span>1</span></span><div><h5>Attendance locked</h5><p>Shift hours, leave and approved corrections</p></div><span class="tm-t">1 Dec</span></div>
      <div class="st cyc"><span class="dot"><span>2</span></span><div><h5>Inputs</h5><p>Incentives for 16–30 Nov, joining bonus, recoveries</p></div><span class="tm-t">3 Dec</span></div>
      <div class="st cyc"><span class="dot"><span>3</span></span><div><h5>Computed and checked</h5><p>Guaranteed pay, minimum wage, PF, ESI, PT, LWF</p></div><span class="tm-t">4 Dec</span></div>
      <div class="st cyc"><span class="dot"><span>4</span></span><div><h5>Maker, checker, release</h5><p>Payslips on the phone, bank file out</p></div><span class="tm-t">7 Dec</span></div>
    </div>
    <div class="tm-rows" style="margin-top:10px">
      ${row('Guaranteed monthly pay · 1,108 experts', 'Fixed pay plus incentives, prorated for joiners and leavers from the attendance record', 'Checked', 'g')}
      ${row('6 experts · bank account not verified', 'Held from the bank file until HR verifies · listed for the hub HR', 'Hold', 'y', 'warn')}
      ${row('Full and final · 31 leavers', 'Notice shortfall, leave encashment and unreturned items settled in the same run', 'Ready', 'g')}
    </div>
  </div>
</div>`

const incMock = `
<div class="tm">
  ${bar('goBetter Incentives · 1–15 Dec cycle · Powai hub · as of Tue 8 Dec', 'Configured')}
  <div class="tm-body">
    <div class="sn-inc">
      <div class="card">
        <div class="who"><b>Sunita K. · Powai hub</b>What she sees in the app</div>
        <div class="amt">₹1,920</div>
        <div class="sub">Incentive earned so far · 1–15 Dec</div>
        <div class="bars">
          <div class="b"><div class="t"><span>Jobs completed</span><span>74 / 90</span></div><div class="tr"><i style="--w:82%"></i></div></div>
          <div class="b"><div class="t"><span>Average rating</span><span>4.8 / 4.6</span></div><div class="tr"><i style="--w:100%;--d:.45s"></i></div></div>
          <div class="b"><div class="t"><span>On-time arrival</span><span>96% / 92%</span></div><div class="tr"><i style="--w:100%;--d:.6s"></i></div></div>
        </div>
        <div class="nx"><b>Next:</b> 16 more jobs by 15 Dec unlocks ₹600</div>
        <div class="hold">1 job on hold · customer complaint under review</div>
      </div>
      <div class="tm-rows">
        ${row('Powai hub · 102 experts', 'Earned so far ₹1.62 lakh · 41 on track for the 90-job slab', 'On track', 'g')}
        ${row('Payout forecast · 1–15 Dec', 'Mumbai ₹21.4 lakh if the current pace holds · Finance sees it before the cycle closes', 'Forecast', 'b')}
        ${row('Rule changed · rain week', 'Ops raised the late-arrival grace to 10 min for 9–11 Dec · approved by the city head', 'Approved', 'y', 'warn')}
        ${row('Cycle close · 15 Dec', 'Locked after checker approval · file goes to payroll or a separate transfer', 'Scheduled', 'b')}
      </div>
    </div>
  </div>
</div>`

const exitMock = `
<div class="tm">
  ${bar('goBetter Separation · absconding and termination · Mumbai', 'Configured')}
  <div class="tm-body">
    <div class="sn-lv">
      <div><b>Day 2</b>No login, no leave: team lead checks she is safe, logs the call</div>
      <div><b>Day 3</b>WhatsApp and SMS reminder sent</div>
      <div class="on"><b>Day 5</b>Notice to report, by letter and email</div>
      <div><b>Day 12</b>HR confirms absconding, separation starts</div>
    </div>
    <div class="tm-rows">
      ${row('Pooja S. · Vikhroli · no login since 3 Dec', 'Day 5 · notice to report sent today · pay already earned is processed as normal', 'Day 5', 'r', 'hot')}
      ${row('Meena R. · Ghatkopar · came back on day 4', 'Leave applied after the fact · team lead approved · case closed with the reason', 'Closed', 'g')}
      ${row('Termination · Kavita D. · Chandivali', 'Reason: repeated safety violation · raised by city ops, approved by HRBP and city head · letter issued', 'Approved', 'b')}
      ${row('Full and final · 4 absconding cases', 'Open items listed with the partner or hub · settled per the appointment letter in the December run', 'Pending', 'y', 'warn')}
    </div>
  </div>
</div>`

const pipMock = `
<div class="tm">
  ${bar('goBetter Performance · PIP · Arjun M., Team Lead, Andheri hub', 'Live')}
  <div class="tm-body">
    <div class="sn-hub">
      <div><div class="n">30</div><div class="l">Day plan · from 16 Nov</div></div>
      <div><div class="n">3 / 4</div><div class="l">Weekly check-ins done</div></div>
      <div><div class="n">2 / 3</div><div class="l">Goals on track</div></div>
      <div><div class="n">16 Dec</div><div class="l">Decision due</div></div>
    </div>
    <div class="tm-rows">
      ${row('Hub rating ≥ 4.6', '4.5 now, up from 4.2 at the start · data from your app', 'Improving', 'y', 'warn')}
      ${row('Experts logged in by 8:15 AM ≥ 95%', '96% for the last two weeks', 'Met', 'g')}
      ${row('Weekly 1:1 with each new joiner', '11 of 12 done, notes attached', 'Met', 'g')}
      ${row('Outcome on 16 Dec', 'Close, extend by 15 days, or move to separation · city head and HRBP sign off', 'Pending', 'b')}
    </div>
  </div>
</div>`

const leaveMock = `
<div class="tm">
  ${bar('goBetter Leave · approvals · Powai cluster · December', 'Live')}
  <div class="tm-body">
    <div class="tm-rows">
      ${row('Anita P. · Powai · Sat 12 – Sun 13 Dec', 'Powai already has 9 of 102 off that weekend, above your 8% warning level · weekend demand peak', 'Peak date', 'r', 'hot')}
      ${row('Farzana S. · Kanjurmarg · 17 Dec · casual leave', 'Balance 4 days · hub covered · approved by the team lead from her phone', 'Approved', 'g')}
      ${row('Weekly offs · Powai · next week', 'Rotated so no day has more than 15% off · experts see their off day in the app', 'Published', 'b')}
      ${row('Lakshmi V. · Chandivali · maternity leave', '26 weeks from 4 Jan · payroll and roster updated · return date on the calendar', 'Approved', 'g')}
    </div>
    <div class="note"><b>Peak-date guard</b> The team lead sees a warning when a hub crosses your leave threshold on a busy day. The team lead still decides.</div>
  </div>
</div>`

const noticeMock = `
<div class="tm">
  ${bar('goBetter Separation · resignations and notice period · Mumbai', 'Live')}
  <div class="tm-body">
    <div class="tm-rows">
      ${row('Shabana Q. · Powai · resigned 1 Dec', 'Notice 30 days · last working day 31 Dec · team lead and HR approved · replacement hiring opened', 'In notice', 'b')}
      ${row('Divya N. · Ghatkopar · requested early release on 15 Dec', 'Notice shortfall 16 days · waiver requested by the city head · HR to decide', 'Waiver?', 'y', 'warn')}
      ${row('Rohit G. · Ops Manager, head office · 60-day notice', 'Handover plan with 4 items · laptop return booked for the last day', 'Day 22 of 60', 'b')}
      ${row('Relieving and experience letters', 'Generated after clearance and F&amp;F · sent to her phone and email', 'Auto', 'g')}
    </div>
    <div class="note"><b>One record</b> Notice days, shortfall recovery and leave encashment flow into the full and final. Nobody re-types them.</div>
  </div>
</div>`

const assetMock = `
<div class="tm">
  ${bar('goBetter Assets · issued to people · Mumbai', 'We build', true)}
  <div class="tm-body">
    <div class="sn-hub">
      <div><div class="n">186</div><div class="l">Laptops issued</div></div>
      <div><div class="n">1,240</div><div class="l">Expert kits issued</div></div>
      <div><div class="n">42</div><div class="l">Phones · team leads</div></div>
      <div><div class="n hot">9</div><div class="l">Overdue returns</div></div>
    </div>
    <div class="tm-rows">
      ${row('Rohit G. · MacBook Air SNB-LT-0412', 'Issued Mar 2025 · return booked for last day 16 Jan · IT access removed the same day', 'Return due', 'b')}
      ${row('Team lead phone SNB-PH-0137 · Arjun M.', 'Issued with SIM and MDM profile · condition checked at the 6-month audit', 'In use', 'g')}
      ${row('9 leavers · items not returned', 'Listed in exit clearance · recovery per the appointment letter · F&amp;F held until closed', 'Overdue', 'r', 'hot')}
      ${row('Joining kit · new joiners this week', 'Issued at the training centre against the employee ID · signed on the phone', '38 issued', 'g')}
    </div>
  </div>
</div>`

const vendorMock = `
<div class="tm">
  ${bar('goBetter Vendors · November documents · 3 staffing partners', 'Live')}
  <div class="tm-body">
    <div class="tm-recon"><div><div class="n">3</div><div class="l">Partners</div></div><div><div class="n g">636</div><div class="l">PF and ESI matched</div></div><div><div class="n r">4</div><div class="l">Short or missing</div></div><div><div class="n r">3</div><div class="l">Salary UTRs missing</div></div></div>
    <div class="tm-rows" style="margin-top:10px">
      ${row('Partner A · invoice and challans', 'Invoice ₹ matches attendance · PF and ESI challans read by OCR · 318 of 320 people matched', '2 short', 'y', 'warn')}
      ${row('Partner A · salary UTR file', '320 people paid on 7 Dec · 317 UTRs match the bank file · 3 missing, partner asked', '3 missing', 'r', 'hot')}
      ${row('Partner B · group medical cover', 'Policy and endorsement uploaded · 12 November joiners added · cover dates match joining dates', 'Covered', 'g')}
      ${row('Letters on each employee’s record', 'Offer, revision, experience and relieving letters, signed copies, searchable by employee ID', 'Per person', 'b')}
    </div>
  </div>
</div>`

const wageMock = `
<div class="tm">
  ${bar('goBetter Compliance · minimum-wage changes · example notice', 'Configured')}
  <div class="tm-body">
    <div class="tm-rows">
      ${row('Example · a state revises its minimum wage', 'Notified 2 Dec · effective 1 Jan · rate table updated by our compliance team after review', 'New rate', 'b')}
      ${row('Who it affects at Snabbit', '214 people in that state whose basic plus DA would fall below the new floor from 1 Jan', '214 people', 'r', 'hot')}
      ${row('What it costs', '₹3.1 lakh more a month at current headcount, shown to HR and Finance before the change', 'Impact', 'y', 'warn')}
      ${row('What happens next', 'HR approves the revised structure · revision letters generated · January payroll checks the new floor', 'Action', 'g')}
    </div>
    <div class="note"><b>The guardrail</b> Payroll will not compute a salary below the floor for the employee’s state and skill. The alert reaches HR once the notification is published and reviewed.</div>
  </div>
</div>`

const dashMock = `
<div class="tm">
  ${bar('goBetter · City head view · Mumbai · Tue 8 Dec', 'Live')}
  <div class="tm-body">
    <div class="ih-dash" style="display:grid;grid-template-columns:1.1fr .9fr;gap:14px">
      <div>
        <div class="sn-hub">
          <div><div class="n">1,240</div><div class="l">People</div></div>
          <div><div class="n">94%</div><div class="l">Logged in today</div></div>
          <div><div class="n">38</div><div class="l">Joined this week</div></div>
          <div><div class="n hot">17</div><div class="l">Absconding cases</div></div>
        </div>
        <div class="tm-util wd" style="margin-top:0">
          <div class="u"><span>Powai cluster</span><span class="b"><i style="--w:94%"></i></span><span class="v">386 / 412</span></div>
          <div class="u"><span>Andheri cluster</span><span class="b"><i style="--w:95%;--d:.5s"></i></span><span class="v">352 / 371</span></div>
          <div class="u"><span>Bandra cluster</span><span class="b"><i style="--w:91%;--d:.6s;--bc:#FF9518"></i></span><span class="v">241 / 265</span></div>
          <div class="u"><span>Thane cluster</span><span class="b"><i style="--w:94%;--d:.7s"></i></span><span class="v">180 / 192</span></div>
        </div>
      </div>
      <div class="tm-rows">
        ${row('Approvals waiting for you', '4 terminations · 2 notice waivers · 1 incentive rule change', '7', 'r', 'hot')}
        ${row('November payroll', 'Checker approved · bank file released 7 Dec', 'Done', 'g')}
        ${row('Staffing partners', '3 salary UTRs missing and 2 PF entries short at Partner A', 'Chase', 'y', 'warn')}
        ${row('PIPs open', '6 team leads · 2 decisions due this week', '6', 'b')}
        ${row('30-day attrition · Bandra', 'Highest of the four clusters · exit reasons attached', 'Watch', 'y', 'warn')}
      </div>
    </div>
  </div>
</div>`

const makerMock = `
<div class="tm">
  ${bar('goBetter Payroll · November · Mumbai · approval trail', 'Live')}
  <div class="tm-body">
    <div class="sn-mc">
      <div class="s done" style="--d:.1s"><div class="r">Maker</div><b>Payroll executive</b><small>Prepared the run · 4 Dec, 18:40</small></div>
      <div class="s done" style="--d:.2s"><div class="r">Checker</div><b>Payroll manager</b><small>Approved 6 Dec · cannot be the maker</small></div>
      <div class="s on" style="--d:.3s"><div class="r">Approver</div><b>Finance controller</b><small>Released the bank file · 7 Dec</small></div>
      <div class="s wait" style="--d:.4s"><div class="r">Locked</div><b>Period closed</b><small>Changes after this need a new approval</small></div>
    </div>
    <div class="tm-rows">
      ${row('23 people · net pay changed by more than 20% from October', 'Each listed with the reason: joiners, leavers, incentive jumps, recoveries', 'Review', 'y', 'warn')}
      ${row('Sent back once · 5 Dec', 'Checker comment: “Joining bonus missing for 4 Ghatkopar joiners” · maker fixed, re-submitted', 'Fixed', 'g')}
      ${row('Every change on the trail', 'Who changed what, before and after values, time, and the approval it went through', 'Audit', 'b')}
    </div>
  </div>
</div>`


const appHd = (t: string, sub: string, pill = '') => `<div class="hd"><div>${t}<small>${sub}</small></div>${pill ? `<span class="pill">${pill}</span>` : ''}</div>`
const mobilePhones = `
<div class="wa-row">
  <div class="wa sn-app" style="--d:.1s">
    <div class="scr">
      ${appHd('Check in', 'Rekha S. · Powai hub · 8:00–16:00', '8 Dec')}
      <div class="bd">
        <div class="map"><span class="fence"></span><span class="pin"></span><span class="lb">Inside Powai hub geofence</span></div>
        <div class="card" style="--d:.5s"><b>Location verified</b><br/>38 m from the hub centre · accuracy 9 m · stamped on the record</div>
        <div class="card" style="--d:.8s"><b>Face check</b><br/><span class="ok">Matched · live photo</span></div>
        <div class="btn">Check in · 7:58 AM</div>
      </div>
    </div>
    <div class="wa-cap">1 · Geo-tagged check-in</div>
  </div>
  <div class="wa sn-app" style="--d:.3s">
    <div class="scr">
      ${appHd('My attendance', 'December · Powai hub', '6 of 7')}
      <div class="bd">
        <div class="tiles"><div><b>6</b>Present</div><div><b>1</b>Week off</div><div><b>0</b>Late</div><div><b>1</b>Leave</div></div>
        <div class="day" style="--d:.4s"><b>Tue 8 Dec</b><span class="ok">On shift</span><span>In 7:58 AM · Powai hub</span><span>—</span></div>
        <div class="day"><b>Mon 7 Dec</b><span>8h 06m</span><span>7:56 AM – 4:02 PM</span><span class="ok">Present</span></div>
        <div class="day"><b>Sat 5 Dec</b><span>—</span><span>Casual leave · approved</span><span>Leave</span></div>
        <div class="day"><b>Thu 3 Dec</b><span>—</span><span>Check-out missing</span><span class="warn">Fix</span></div>
        <div class="card" style="--d:.9s">Regularise 3 Dec with a reason. <b>3 of 4</b> corrections left this month; your team lead approves.</div>
      </div>
    </div>
    <div class="wa-cap">2 · Her month</div>
  </div>
  <div class="wa sn-app" style="--d:.5s">
    <div class="scr">
      ${appHd('Apply leave', 'Balances as of today')}
      <div class="bd">
        <div class="chips"><span class="on">Casual · 4 left</span><span>Sick · 5 left</span><span>Earned · 9 left</span></div>
        <div class="card"><b>Thu 17 Dec</b> · 1 day<br/>Reason: child’s school event</div>
        <div class="card" style="--d:.5s"><b>Status</b>
          <div class="tl" style="margin-top:6px"><div><i></i>Applied · 8 Dec, 9:12 AM</div><div><i></i>Approved by team lead · 9:40 AM</div><div><i></i>Roster updated · hub covered</div><div><i class="p"></i>Balance after: Casual 3</div></div>
        </div>
        <div class="btn sec">Leave history</div>
      </div>
    </div>
    <div class="wa-cap">3 · Leave on the phone</div>
  </div>
</div>`

const statMock = `
<div class="sn-stat">
  <div class="tm">
    ${bar('Labour-law set-up · per state', 'Live')}
    <div class="tm-body"><div class="tm-rows">
      ${row('Minimum wage by state, zone and skill', 'Maharashtra, Karnataka, Telangana, Delhi, Haryana, UP · payroll will not compute below the floor', 'Set', 'g')}
      ${row('Working hours and overtime', 'Full and half-day thresholds, grace minutes, weekly off, overtime at twice the rate with consent', 'Set', 'g')}
      ${row('Holidays and leave by state', 'National, festival and state holidays per city; leave policy as your rules and state law require', 'Set', 'g')}
      ${row('Professional tax and LWF', 'State slabs and deduction months applied by work location', 'Set', 'g')}
      ${row('Wage definition under the Labour Codes', 'Allowances above half of pay added back to wages for PF, as your advisors confirm', 'Configured', 'b')}
    </div></div>
  </div>
  <div class="tm">
    ${bar('EPF · November · Mumbai', 'Live')}
    <div class="tm-body"><div class="tm-rows">
      ${row('UAN on every record', 'Captured and checked at joining · new members flagged for registration', '1,164 UANs', 'g')}
      ${row('Contributions computed', '12% employee and 12% employer on PF wages, with the ₹15,000 wage ceiling as you choose', 'Computed', 'g')}
      ${row('ECR file for the EPFO portal', 'Generated from the pay run · uploaded by your payroll team', 'Ready', 'g')}
      ${row('Challan paid, matched back', 'Payment details recorded against the run · gaps listed', 'Due 15 Dec', 'y', 'warn')}
    </div></div>
  </div>
  <div class="tm">
    ${bar('ESI · November · Mumbai', 'Live')}
    <div class="tm-body"><div class="tm-rows">
      ${row('Who is covered', 'Gross wages up to ₹21,000 a month · coverage held for the contribution period, Oct–Mar', '1,032 covered', 'g')}
      ${row('Contributions computed', '0.75% employee and 3.25% employer, from the same pay run', 'Computed', 'g')}
      ${row('IP numbers and new joiners', 'Registered within the joining flow · 14 November joiners pending', '14 pending', 'y', 'warn')}
      ${row('Monthly contribution file', 'Generated for the ESIC portal · registers and wage slips from the same data', 'Ready', 'g')}
    </div></div>
  </div>
</div>`

/* ---------------- slides ---------------- */

const SLIDE = { req: 5, onb: 6, att: 7, mob: 8, pay: 9, stat: 10, inc: 11, abs: 12, pip: 13, lv: 14, ntc: 15, ast: 16, ven: 17, wage: 18, dash: 19, mc: 20, demo: 21, int: 22, impl: 23, com: 24, sup: 25 }

type Req = { c: string; name: string; how: string; st: 'Live' | 'Configured' | 'We build'; s: number | string }
const REQS: { g: string; items: Req[] }[] = [
  { g: '1 · Core HRMS modules', items: [
    { c: '1.1', name: 'Employee onboarding, with Aadhaar, PAN and bank verification', how: 'Joining on WhatsApp or app; Aadhaar OTP via a licensed partner, PAN check, ₹1 bank check', st: 'Live', s: SLIDE.onb },
    { c: '1.2', name: 'Attendance tracking', how: 'Geo-tagged check-in with face on the phone, or hours from your app; live count by hub', st: 'Live', s: `${SLIDE.att}–${SLIDE.mob}` },
    { c: '1.3', name: 'Payroll management', how: 'From attendance: guaranteed pay, incentives, EPF, ESI, PT, LWF, payslips, F&amp;F', st: 'Live', s: `${SLIDE.pay}–${SLIDE.stat}` },
    { c: '1.4', name: 'Mid-month incentive tracking', how: 'Your rules on our engine; earnings so far on her phone; closed cycle feeds payroll', st: 'Configured', s: SLIDE.inc },
    { c: '1.5', name: 'Absconding and termination', how: 'Termination with approvals is live; your absconding steps are set up as rules', st: 'Configured', s: SLIDE.abs },
    { c: '1.6', name: 'Performance improvement plans', how: 'Goals from real data, weekly check-ins, a dated outcome with sign-offs', st: 'Live', s: SLIDE.pip },
    { c: '1.7', name: 'Leave tracker', how: 'Apply and approve on the phone; balances, holidays by state, weekly offs', st: 'Live', s: `${SLIDE.mob},${SLIDE.lv}` },
    { c: '1.8', name: 'Notice period tracking', how: 'Resignation, notice days, last working day, shortfall into F&amp;F', st: 'Live', s: SLIDE.ntc },
    { c: '1.9', name: 'IT asset tracking', how: 'Asset register, device tracking and lock on exit, built to your requirement', st: 'We build', s: SLIDE.ast },
  ] },
  { g: '2 · Vendor management', items: [
    { c: '2.1', name: 'Vendor documentation and records', how: 'Partner portal: invoices, challans matched per person, salary UTRs, GMC, letters', st: 'Live', s: SLIDE.ven },
  ] },
  { g: '3 · Compliance and notifications', items: [
    { c: '3.1', name: 'Notifications on government wage changes', how: 'Rates kept current; HR told who is affected and the cost, before the effective date', st: 'Configured', s: SLIDE.wage },
  ] },
  { g: '4 · Dashboards and approval controls', items: [
    { c: '4.1', name: 'Multi-level, function-wise dashboards and approvals', how: 'Views for hub, city, function and leadership; approval chains by level', st: 'Live', s: SLIDE.dash },
    { c: '4.2', name: 'Maker–checker control for payroll', how: 'Maker, checker and approver on every pay run; the maker cannot approve', st: 'Live', s: SLIDE.mc },
  ] },
]

const reqTable = `
<div class="sn-req">
  <div class="h">No.</div><div class="h">Your requirement</div><div class="h">How goBetter meets it</div><div class="h">Status</div><div class="h">Slide</div>
  ${REQS.map((g) => `<div class="g">${g.g}</div>${g.items.map((r) => `<div class="c">${r.c}</div><div class="m">${r.name}</div><div>${r.how}</div><div class="st"><span class="${r.st === 'Live' ? 'live' : r.st === 'We build' ? 'bld' : 'cfg'}">${r.st}</span></div><div class="sl">${r.s}</div>`).join('')}`).join('')}
</div>`

export const snabbitSlides: SlideDef[] = [
  {
    id: 'sn1', theme: 'darker', title: 'Cover',
    notes: n([
      '<b>Open (30 s):</b> “Thank you for having us. You sent 13 requirements and six questions. We’ll take them in your order, show each one in the product, and finish on integrations, plan, commercials and support.”',
      'Point at the ring: these are the steps in an expert’s life with Snabbit, all on one record.',
      'Do not open with company history. That is slide 3, and it is short.',
    ]),
    html: `${snCss}
    <div class="glow"></div>
    <div class="tel center" style="padding-top:0">
      <div class="tel-coverwrap">
        <div class="tel-covertext">
          <span class="kick">BetterPlace × Snabbit · HRMS demonstration · 8 December 2026</span>
          <h1>Every Snabbit expert, from Aadhaar check to relieving letter, <em>on one record.</em></h1>
          <p>Onboarding, attendance, leave, payroll with maker–checker, mid-month incentives, PIPs, notice periods, absconding, assets, staffing-partner documents and wage-change alerts. One system for HR, ops and finance, inside the expert app she already uses, or ours.</p>
          <div class="tel-nums" style="margin-top:24px">
            <div><div class="n">13</div><div class="l">Of your requirements, each shown in the product</div></div>
            <div><div class="n">15,000</div><div class="l">Zepto frontline workers on goBetter attendance</div></div>
            <div><div class="n">500K</div><div class="l">Workers a month on one record at Reliance</div></div>
          </div>
        </div>
        ${coverRing(['Join', 'Attend', 'Leave', 'Incentive', 'Pay', 'Perform', 'Assets', 'Exit'], ['one', 'expert record'], false)}
      </div>
    </div>`,
  },

  {
    ...plainSlide('sn2', 'light', 'Agenda and your questions',
      'Today · your agenda, and where each of your six questions is answered',
      'We follow your requirement document in its own order, <em>then answer your six questions one by one.</em>',
      `<div class="sn-idx">
        <div class="col">
          <div class="lbl">Your six questions</div>
          <div class="q" style="--d:.1s"><span class="k">1</span><span><b>Module-wise coverage of our requirements</b>All 13 covered: 9 live today, 3 configured, 1 built for you.</span><span class="s">${SLIDE.req}</span></div>
          <div class="q" style="--d:.15s"><span class="k">2</span><span><b>Available features versus customisation</b>One build: asset and device tracking. Everything else is live or configured.</span><span class="s">${SLIDE.req}</span></div>
          <div class="q" style="--d:.2s"><span class="k">3</span><span><b>Integrations with existing systems</b>Your expert app, Darwinbox if you keep it, bank, accounts and partners.</span><span class="s">${SLIDE.int}</span></div>
          <div class="q" style="--d:.25s"><span class="k">4</span><span><b>Implementation approach and timelines</b>Mumbai live in about 10 weeks, all five cities by about week 18.</span><span class="s">${SLIDE.impl}</span></div>
          <div class="q" style="--d:.3s"><span class="k">5</span><span><b>Commercial proposal</b>How pricing works here; the detailed proposal is a separate document.</span><span class="s">${SLIDE.com}</span></div>
          <div class="q" style="--d:.35s"><span class="k">6</span><span><b>Support and service levels</b>Response and resolution times by severity, with a 7-day option.</span><span class="s">${SLIDE.sup}</span></div>
        </div>
        <div class="col">
          <div class="lbl">The next hour</div>
          <div class="ag" style="--d:.15s"><span class="t">5 min</span><span><b>Who we are</b> and what we understand about Snabbit’s workforce.</span></div>
          <div class="ag" style="--d:.2s"><span class="t">30 min</span><span><b>Your 13 requirements</b>, in your numbering, each with the product on screen. The ▶ chip marks where we switch to the live product.</span></div>
          <div class="ag" style="--d:.25s"><span class="t">10 min</span><span><b>Live walkthrough</b>: one expert from joining to exit, then the payroll approval trail.</span></div>
          <div class="ag" style="--d:.3s"><span class="t">15 min</span><span><b>Your questions 3 to 6</b>: integrations, plan, commercials, support. Then Q&amp;A.</span></div>
          <div class="tel-band light" style="margin-top:10px"><span class="bl">About the screens</span><p>Product views use a fictional Mumbai set-up. <b>Sample data, not Snabbit figures.</b></p></div>
        </div>
      </div>`),
    notes: n([
      'This is the question index. Say: “If you’re scoring us, each of your six questions has a slide number on the left.”',
      `Confirm timing with them: if they have less than an hour, skip slides ${SLIDE.pip} and ${SLIDE.ast} and go to the demo sooner.`,
      'Invite interruptions at any requirement.',
    ]),
  },

  {
    id: 'sn3', theme: 'dark', title: 'Who we are',
    notes: n([
      '<b>Keep to 2 minutes.</b> BetterPlace has worked with frontline workforces since 2015: verification first, then onboarding, attendance, payroll and learning.',
      'The proof that matters here is Zepto: same kind of fast-moving, city-by-city frontline workforce. 15,000 workers, 967 sites, 22 cities on goBetter attendance with spoof detection.',
      'Be straight if asked “any home-services company?”: not yet; quick commerce (Zepto) and retail (Reliance) are the nearest.',
    ]),
    html: `
    <div class="tel norail">
      <div class="tel-head"><div><span class="kick">Who we are</span><h2>Running frontline workforces since 2015, <em>including quick commerce at Zepto’s speed.</em></h2></div></div>
      <div class="tel-cred">
        <div>
          <div class="tel-nums">
            <div><div class="n">25M<em>+</em></div><div class="l">Worker profiles on the platform</div></div>
            <div><div class="n">1,000<em>+</em></div><div class="l">Enterprises</div></div>
            <div><div class="n">8</div><div class="l">Markets · India, Southeast Asia, UAE, KSA</div></div>
            <div><div class="n">50M</div><div class="l">Attendance check-ins a month</div></div>
          </div>
          <div class="tel-badges"><img src="assets/compliance/iso-27001.svg" alt="ISO 27001"/><img src="assets/compliance/soc-2.svg" alt="SOC 2"/><span>ISO 27001 · SOC 2 Type II · data hosted in India (Mumbai)</span></div>
        </div>
        <div class="tel-time">
          <div class="ev" style="--d:.2s"><b>Zepto</b><span>Quick commerce. 15,000 frontline workers across 967 sites in 22 cities, geo attendance with spoof detection and a live dashboard. 40% cost saving, client-reported.</span></div>
          <div class="ev" style="--d:.3s"><b>Reliance</b><span>500,000+ workers a month across 3,000+ staffing vendors on one record: onboarding, attendance, payroll and vendor PF and ESI checks.</span></div>
          <div class="ev" style="--d:.4s"><b>Verification</b><span>20M+ candidates verified. Aadhaar, PAN and bank checks run inside the same record.</span></div>
          <div class="ev" style="--d:.5s"><b>2026</b><span>AI agents for joining, reminders and employee questions, inside the same platform.</span></div>
        </div>
      </div>
    </div>`,
  },

  {
    ...plainSlide('sn4', 'darker', 'What we understand',
      'What we understand · Snabbit’s workforce, from what you have shared publicly',
      'Thousands of experts joining every quarter across five cities. <em>HR has to keep up with ops.</em>',
      `<div class="tel-stakes">
        <div class="st" style="--d:.15s"><div class="n">15,000+</div><div class="l">Experts, with many more joining every quarter</div><p>Joining has to finish in a day, on a phone, with identity, PAN and bank checked before the first shift.</p><div class="src">Series D coverage, April 2026</div></div>
        <div class="st" style="--d:.3s"><div class="n">5 cities</div><div class="l">140 micromarkets, more cities next</div><p>Hub and city teams need their own view and their own approvals, under one set of rules from head office.</p><div class="src">Company statements, May 2026</div></div>
        <div class="st" style="--d:.45s"><div class="n">Incentives</div><div class="l">Pay that experts want to see mid-month</div><p>A guaranteed monthly amount plus incentives. Experts and ops both need to know where they stand before the cycle closes.</p><div class="src">Snabbit careers page</div></div>
        <div class="st" style="--d:.6s"><div class="n">Partners</div><div class="l">On your rolls or a staffing partner’s</div><p>Where a partner pays people, you still need the challans, UTRs and medical cover in hand, person by person.</p><div class="src">Your requirement 2.1</div></div>
      </div>`, { glow: true }),
    notes: n([
      'Pause on each card. Then ask: <b>“Which of your people sit on your rolls today, and which on a staffing partner’s?”</b> Note the answer: it shapes payroll and vendor scope.',
      'Ask: “Do you keep Darwinbox for head-office staff, or move everyone?” (A Snabbit HR job post mentions Darwinbox.)',
      'Do not mention press stories about expert pay or working conditions.',
    ]),
  },

  {
    ...plainSlide('sn5', 'light', 'Your requirements, mapped',
      'Your questions 1 and 2 · module-wise coverage, and what is live versus configured',
      'All 13 requirements are covered. <em>9 run today, 3 we configure, 1 we build for Snabbit.</em>',
      `<div>
        ${reqTable}
        <div class="foot" style="margin-top:8px"><b>Live</b>: in the product today, switched on for you. <b>Configured</b>: built from live modules during implementation (your rules, letters, approval levels, data from your app), included in the plan. <b>We build</b>: new for Snabbit, scoped and priced in the proposal.</div>
      </div>`),
    notes: n([
      'This answers questions 1 and 2 together. Read the five “Configured” rows aloud yourself.',
      '“Configured” is not unfinished software: it means we set it up to Snabbit’s rules during implementation.',
      'If they ask for something not on this list, write it down and answer in the follow-up. Do not promise on the spot.',
    ]),
  },

  {
    ...problemSlide({
      id: 'sn6', theme: 'dark', title: '1.1 Onboarding', rail, step: 1, demo: 'Live · joining on WhatsApp',
      kick: 'Requirement 1.1 · employee onboarding',
      h2: 'Aadhaar, PAN and bank verified on her phone, <em>before her first shift at the hub.</em>',
      qLabel: Q, quote: 'Joining at volume runs on photocopies and spreadsheets. A wrong bank account shows up only when salary bounces.',
      changes: [
        { ic: icons.shield, b: 'Aadhaar authentication.', t: 'OTP-based eKYC through a UIDAI-licensed partner. Name, date of birth and photo come from the source; the number is masked on screen.' },
        { ic: icons.card, b: 'PAN and bank checked.', t: 'PAN validated and name-matched; bank account verified with a ₹1 deposit and a name-match score before payroll uses it.' },
        { ic: icons.doc, b: 'Letter, cover, employee ID.', t: 'Appointment letter signed on the phone, medical cover enrolment triggered, ID issued. In Hindi, English and other languages.' },
      ],
      proof: { n: '20M+', p: 'candidates verified on BetterPlace, with identity checks returning in minutes.' },
      vis: onboardPhones, wide: true,
      foot: 'WhatsApp and app onboarding, Aadhaar authentication through a licensed partner, PAN and bank verification are live. Letter templates are set up with you. Names illustrative.',
    }),
    notes: n([
      'Let the phones animate first. Then: “Rekha consents in Hindi, authenticates Aadhaar with an OTP, PAN and bank are checked, she signs her letter. HR touches nothing unless something fails.”',
      '<b>Switch to the product:</b> show the joining flow and the employee record with the verified badges.',
      'If asked “do you store Aadhaar?”: the number is masked and encrypted; we use a licensed partner for authentication.',
    ]),
  },

  {
    ...problemSlide({
      id: 'sn7', theme: 'light', title: '1.2 Attendance', rail, step: 1, demo: 'Live · hub view',
      kick: 'Requirement 1.2 · attendance tracking',
      h2: 'Know which experts are logged in at each hub during the shift, <em>not when payroll closes the month.</em>',
      qLabel: Q, quote: 'Shift hours sit in the ops app, leave sits with HR, and someone reconciles both before payroll.',
      changes: [
        { ic: icons.plug, b: 'Hours from your expert app.', t: 'Login and logout from your app feed attendance directly, so there is no second punch. Or use our face and geo login.' },
        { ic: icons.clock, b: 'Your shift rules.', t: '8-hour and 12-hour shifts, grace minutes, half days, weekly offs, and late marks, set once for all cities.' },
        { ic: icons.check, b: 'Corrections with a reason.', t: 'A missed login is fixed from the phone with a reason, approved by the team lead, and kept on the trail.' },
      ],
      proof: { n: '967', p: 'Zepto sites on goBetter attendance with spoof detection, across 22 cities.' },
      vis: attendMock, flip: true,
      foot: 'Face and geo attendance, rosters, regularisation and live counts are live. The feed from your expert app is set up in implementation (API). Sample data, not Snabbit figures.',
    }),
    notes: n([
      'Point at Vikhroli: 7 not logged in, follow-up already running.',
      '<b>Ask:</b> “Is your expert app the source of truth for shift hours?” If yes, we read it; experts don’t punch twice.',
      'Never say “real time” for dashboards; the hub screen is live, analytics refresh on a cycle.',
    ]),
  },


  {
    ...problemSlide({
      id: 'sn7m', theme: 'dark', title: '1.2 Attendance and leave on the phone', rail, step: 1, demo: 'Live · expert app',
      kick: 'Requirement 1.2 and 1.7 · on the expert’s phone',
      h2: 'She checks in at the hub with location and face, <em>and applies for leave from the same app.</em>',
      qLabel: Q, quote: 'Attendance is marked on paper or a register at the hub. Leave is asked for on a call, and nobody can show where or when a shift began.',
      changes: [
        { ic: icons.map, b: 'Geo-tagged check-in.', t: 'Check-in works only inside the hub’s geofence. Location, time and a live face photo are stamped on the record.' },
        { ic: icons.clock, b: 'Her own month.', t: 'Days present, week offs, leave and late marks on her phone. A missed check-out is fixed with a reason, within your monthly limit.' },
        { ic: icons.check, b: 'Leave in two taps.', t: 'She sees her balances, applies, and gets the team lead’s answer on the phone. The roster updates itself.' },
      ],
      proof: { n: '50M', p: 'attendance check-ins a month run on BetterPlace across 5,000 sites.' },
      vis: mobilePhones, wide: true,
      foot: 'Geo-fenced face check-in, attendance history, regularisation and mobile leave are live in the goBetter app, which can carry your brand. Screens drawn to match the app; names illustrative.',
    }),
    notes: n([
      'Let the phones animate. “Rekha checks in at 7:58 inside the Powai geofence, with a live face check. Her month is on her phone, and leave is two taps.”',
      '<b>Switch to the app</b> if the demo phone is ready: check in, then apply a leave.',
      'If they keep their own expert app for shift hours: the same rules apply to hours we read from it; the goBetter app is then used for leave, payslips and letters.',
    ]),
  },

  {
    ...problemSlide({
      id: 'sn8', theme: 'darker', title: '1.3 Payroll', rail, step: 1, demo: 'Live · pay run',
      kick: 'Requirement 1.3 · payroll management',
      h2: 'Payroll from the attendance you already trust, <em>with statutory checks before anyone is paid.</em>',
      qLabel: Q, quote: 'Hours, incentives and recoveries come from three sheets. Every month someone is paid wrong and HR hears about it on WhatsApp.',
      changes: [
        { ic: icons.clock, b: 'Reads attendance and incentives.', t: 'Guaranteed pay, prorations for joiners and leavers, incentives and recoveries, with no retyping.' },
        { ic: icons.shield, b: 'Checks built in.', t: 'Minimum wage by state and skill, PF, ESI, professional tax and labour welfare fund, set to the rules you confirm.' },
        { ic: icons.doc, b: 'Payslips, bank file, registers.', t: 'Payslip on the expert’s phone, bank file for your bank, and statutory registers from the same data.' },
      ],
      proof: { n: '−90%', p: 'payroll leakage reported by Reliance once pay ran from verified attendance (client-reported).' },
      vis: payMock,
      foot: 'Payroll, statutory computation, payslips, bank files and full and final are live. Pay rules are configured to your structures. Sample data, not Snabbit figures.',
    }),
    notes: n([
      'Key line: “Payroll is only as good as attendance. Here they are one record.”',
      'Point at the hold row: unverified bank accounts never reach the bank file.',
      `Maker–checker has its own slide (${SLIDE.mc}); statutory detail is on the next slide.`,
      'Honest limit if asked: we measure hours, but we do not run true hourly-rate payroll. Fixed monthly pay plus incentives fits well.',
    ]),
  },


  {
    ...plainSlide('sn8s', 'light', '1.3 Statutory compliance',
      'Requirement 1.3 · statutory compliance in payroll · EPF, ESI, PT, LWF and the labour laws',
      'Set the labour-law rules once for each state. <em>EPF and ESI are worked out in every pay run.</em>',
      `<div>
        ${statMock}
        <div class="foot" style="margin-top:10px">EPF, ESI, PT and LWF computation, minimum-wage checks, statutory registers and wage slips are live. Return files follow the EPFO and ESIC portal formats; filing stays with your payroll team. Rule interpretation stays with you and your advisors. Sample data, not Snabbit figures.</div>
      </div>`, { demo: 'Live · statutory set-up' }),
    notes: n([
      'Walk left to right: rules set once per state, then EPF, then ESI.',
      'EPF: 12% + 12% on PF wages, ₹15,000 ceiling unless they contribute on full wages. ESI: gross up to ₹21,000, 0.75% + 3.25%, coverage held for the six-month contribution period.',
      'Under the Labour Codes, PF and ESI sit under the Code on Social Security. If asked about the 50% wage definition: we apply it as their advisors confirm; it is a setting.',
      'If they ask whether we file returns: we generate the files; their payroll team uploads and pays. Confirm before promising direct filing.',
    ]),
  },

  {
    ...problemSlide({
      id: 'sn9', theme: 'light', title: '1.4 Mid-month incentives', rail, step: 1, demo: 'Demo · incentive view',
      kick: 'Requirement 1.4 · mid-month incentive tracking',
      h2: 'Each expert sees what she has earned so far, <em>and what the next 16 jobs are worth.</em>',
      qLabel: Q, quote: 'Incentives are worked out after the cycle closes. Experts ask their team lead every day, and disputes land in payroll.',
      changes: [
        { ic: icons.trophy, b: 'Your rules, on our engine.', t: 'Jobs, ratings, on-time arrival, slabs and caps, set up without code. Rule changes go through approval.' },
        { ic: icons.eye, b: 'Live on her phone.', t: 'Earned so far, target progress, the next unlock and any job on hold, with the reason.' },
        { ic: icons.chart, b: 'Forecast for finance.', t: 'Payout so far and the projected cycle cost by hub and city, before the cycle closes. The closed cycle goes to payroll.' },
      ],
      proof: { n: '1', p: 'engine for every scheme, with maker–checker approval and a locked period before payout.' },
      vis: incMock, wide: true,
      foot: 'The incentive engine, employee earnings view and approvals are live. Your schemes and the job and rating feed from your app are configured in implementation. Sample data, not Snabbit figures.',
    }),
    notes: n([
      'This is likely the most interesting slide for ops. Point at the card: ₹1,920 earned, 16 jobs to the next ₹600.',
      '<b>Ask:</b> “Do you pay incentives mid-month, or only track them mid-month and pay with salary?” Both work; it changes the cycle set-up.',
      'Status is <b>Configured</b>: the engine is live, the Snabbit rules and data feed are set up with you.',
    ]),
  },

  {
    ...problemSlide({
      id: 'sn10', theme: 'light', title: '1.5 Absconding and termination', rail, step: 1, demo: 'Demo · separation',
      kick: 'Requirement 1.5 · absconding and termination management',
      h2: 'When an expert stops logging in, the steps start on day 2, <em>and every notice is on the record.</em>',
      qLabel: Q, quote: 'Absconding is noticed late, notices go out inconsistently, and the full and final waits on someone remembering the kit.',
      changes: [
        { ic: icons.warn, b: 'Your steps, run automatically.', t: 'No login and no leave starts the clock: a safety check by the team lead first, then a reminder, a notice to report and HR confirmation, on the days you set.' },
        { ic: icons.check, b: 'Termination with approvals.', t: 'Reason codes, the approval chain you choose (ops, HRBP, city head) and the letter generated from your template.' },
        { ic: icons.card, b: 'Into full and final.', t: 'Earned pay, open items and the settlement handled in the next run, under your policy.' },
      ],
      proof: { n: 'Day 2', p: 'is when the first follow-up starts, instead of at month-end attendance review.' },
      vis: exitMock, flip: true,
      foot: 'Separation, termination with approvals and letters are live. Your absconding timeline and notices are configured as rules. Names illustrative. Policy and legal wording stay with you.',
    }),
    notes: n([
      'Point at the four-day strip: it is their policy, not ours. They set the days.',
      'Meena’s row matters: if she returns, the case closes with a reason. The system never terminates by itself; HR confirms.',
      '<b>Ask:</b> “What is your current absconding rule, in days?”',
    ]),
  },

  {
    ...problemSlide({
      id: 'sn11', theme: 'light', title: '1.6 PIP', rail, step: 1, demo: 'Live · performance',
      kick: 'Requirement 1.6 · performance improvement plan (PIP) management',
      h2: 'A PIP with clear goals, weekly check-ins and a dated decision, <em>written down from day one.</em>',
      qLabel: Q, quote: 'PIPs live in emails. Goals change midway, check-ins are skipped, and the outcome is hard to defend later.',
      changes: [
        { ic: icons.doc, b: 'Goals from real data.', t: 'Ratings, login discipline or hub targets come from your app and attendance, not from memory.' },
        { ic: icons.repeat, b: 'Weekly check-ins.', t: 'Manager notes and the employee’s acknowledgement each week, with reminders when one is missed.' },
        { ic: icons.check, b: 'A dated outcome.', t: 'Close, extend, or move to separation, signed off by the levels you choose. It links straight to 1.5 if needed.' },
      ],
      proof: { n: '30', p: 'days, 60 or 90: the plan length, goals and sign-off levels are yours to set per role.' },
      vis: pipMock,
      foot: 'Improvement plans are live: goals, weekly check-ins, acknowledgement on the app, outcome and sign-offs. Plan length and sign-off levels follow your policy. Names illustrative.',
    }),
    notes: n([
      'Keep this short unless they lean in.',
      'Line: “The goal values come from data, so a PIP is about numbers both sides can see.”',
    ]),
  },

  {
    ...problemSlide({
      id: 'sn12', theme: 'dark', title: '1.7 Leave', rail, step: 1, demo: 'Live · leave',
      kick: 'Requirement 1.7 · leave tracker management',
      h2: 'Leave, weekly offs and holidays on one calendar, <em>with a warning before a busy weekend goes short.</em>',
      qLabel: Q, quote: 'Leave is asked for on WhatsApp. On Saturday morning the hub finds out who is off.',
      changes: [
        { ic: icons.check, b: 'Apply and approve on the phone.', t: 'Casual, sick, earned and maternity leave, with balances the expert can see. Team leads approve from their phone.' },
        { ic: icons.map, b: 'Holidays by state, weekly offs by rota.', t: 'Each city gets its own holiday list; weekly offs rotate so no day is overloaded.' },
        { ic: icons.warn, b: 'Peak-day warning.', t: 'When a hub crosses your threshold on a busy day, the approver sees it first. The approver still decides.' },
      ],
      proof: { n: '1', p: 'calendar for roster, leave and payroll, so approved leave is never rostered and always paid right.' },
      vis: leaveMock, flip: true,
      foot: 'Leave policies, holidays, weekly offs and approvals are live. The peak-day threshold is set from your demand calendar. Names illustrative.',
    }),
    notes: n([
      'Read the red row: weekend leave above the 8% warning level at Powai.',
      'The tool warns; the team lead decides. Never say it blocks leave.',
    ]),
  },

  {
    ...problemSlide({
      id: 'sn13', theme: 'light', title: '1.8 Notice period', rail, step: 1, demo: 'Live · resignations',
      kick: 'Requirement 1.8 · notice period tracking',
      h2: 'Every resignation has a last working day, a handover and a settlement, <em>tracked to the date.</em>',
      qLabel: Q, quote: 'Notice periods are tracked in a sheet. Shortfalls and leave encashment are worked out by hand at full and final.',
      changes: [
        { ic: icons.user, b: 'Resign from the app.', t: 'The employee resigns; the manager and HR approve; the last working day is set by your notice rule for that role.' },
        { ic: icons.clock, b: 'Shortfall and waivers.', t: 'Early exits show the shortfall; a waiver goes to the approver you name; the result flows to full and final.' },
        { ic: icons.doc, b: 'Letters at the end.', t: 'Relieving and experience letters generated after clearance, and kept on the record.' },
      ],
      proof: { n: '0', p: 'retyping between resignation, clearance and full and final. One record carries the dates.' },
      vis: noticeMock,
      foot: 'Resignation, approvals, notice period and full and final are live. Notice rules by role and letter templates are set up with you. Names illustrative.',
    }),
    notes: n([
      'Point at the waiver row: the city head asks, HR decides.',
      'Mention head-office staff (Rohit, 60-day notice): the same flow works for corporate roles.',
    ]),
  },

  {
    ...problemSlide({
      id: 'sn14', theme: 'light', title: '1.9 IT assets', rail, step: 1, demo: 'We build · asset tracking',
      kick: 'Requirement 1.9 · IT asset tracking',
      h2: 'Every laptop, phone and kit is issued against a person, <em>and returned before the last day closes.</em>',
      qLabel: Q, quote: 'Assets are tracked by IT in a sheet that HR never sees. Items are still out when the full and final has already been paid.',
      changes: [
        { ic: icons.layers, b: 'Issued against the employee ID.', t: 'Laptops, team-lead phones and expert kits, with serial number, date and condition, signed on the phone.' },
        { ic: icons.repeat, b: 'Returns in exit clearance.', t: 'Open items show up on resignation, absconding or termination, and IT removes access on the last day.' },
        { ic: icons.lock, b: 'Device tracking.', t: 'Phones and laptops check in, show by hub, and lock when someone leaves. Unreturned items go to full and final.' },
      ],
      proof: { n: '1', p: 'list of who holds what, for HR, IT and finance, instead of three sheets.' },
      vis: assetMock, flip: true,
      foot: 'Exit clearance is live. Asset and device tracking is built for Snabbit to this requirement, in the implementation plan and scoped in the proposal. Sample data, not Snabbit figures.',
    }),
    notes: n([
      'Say plainly: we build this for Snabbit. Register on the employee record, device tracking (last check-in, location by hub, lock on exit) and returns in exit clearance. Procurement, warranty and depreciation stay in their IT tool. Show it in the prototype: /studio/snabbit#/assets/register.',
    ]),
  },

  {
    ...problemSlide({
      id: 'sn15', theme: 'darker', title: '2.1 Vendor documentation', rail, step: 2, demo: 'Live · partner portal',
      kick: 'Requirement 2.1 · vendor documentation and records',
      h2: 'A challan upload proves nothing until it is matched, <em>person by person, every month.</em>',
      qLabel: Q, quote: 'Partners send invoices, challans and payment proofs by email. Nobody checks that every person was actually paid and covered.',
      changes: [
        { ic: icons.doc, b: 'One portal per partner.', t: 'Invoices, PF and ESI challans, salary UTRs, group medical cover, and offer, experience, relieving and revision letters, each with a due date.' },
        { ic: icons.search, b: 'Matched to each person.', t: 'Challans are read by OCR and matched to each person; UTRs to the salary file; medical cover to joining dates.' },
        { ic: icons.warn, b: 'Gaps flagged to you.', t: 'Short PF, a missing UTR or a joiner without cover is flagged with evidence. You decide whether to hold the invoice.' },
      ],
      proof: { n: '−80%', p: 'vendor non-compliance reported by Reliance across 3,000+ vendors (client-reported).' },
      vis: vendorMock,
      foot: 'Partner portal, document management with expiry alerts, challan OCR and matching are live. UTR and medical-cover checks are configured on the same portal. Partner names withheld; sample data.',
    }),
    notes: n([
      'Key line: “If a partner short-pays PF, the liability can come back to you. We show it in the same month.”',
      'Point at the UTR row: 3 people with no salary proof. That is what requirement 2.1 is really about.',
      'If they say all experts are on their own rolls: the same portal stores letters and documents per employee; skip the partner part.',
    ]),
  },

  {
    ...problemSlide({
      id: 'sn16', theme: 'light', title: '3.1 Wage-change notifications', rail, step: 3, demo: 'Demo · minimum-wage check',
      kick: 'Requirement 3.1 · government notifications on wage changes',
      h2: 'When a state changes the minimum wage, HR hears it first, <em>with the names and the cost.</em>',
      qLabel: Q, quote: 'Rate revisions are found on a government site or from a consultant, after the effective date. Payroll catches up a month late.',
      changes: [
        { ic: icons.globe, b: 'Rates kept current.', t: 'Our compliance team tracks minimum-wage and dearness-allowance revisions for the states you operate in and updates the rate tables.' },
        { ic: icons.users, b: 'Who is affected.', t: 'Everyone whose pay would fall below the new floor, by state, city and role, before the effective date.' },
        { ic: icons.chart, b: 'What it costs.', t: 'The monthly cost of the change for HR and finance, then revision letters and the next payroll check the new floor.' },
      ],
      proof: { n: '6', p: 'states behind your five cities today (Delhi NCR alone spans three), with new ones added as you open cities.' },
      vis: wageMock, flip: true,
      foot: 'Minimum-wage tables and the payroll floor check are live. The alert with affected people and cost is configured for Snabbit. The notice shown is an example. Interpretation stays with you and your advisors.',
    }),
    notes: n([
      'The notice on screen is an example, not a real notification. Say so if asked.',
      'Line: “Payroll won’t compute below the floor. The alert gives you time to decide before it matters.”',
      'If asked about the Social Security Code’s aggregator contribution: we track it, but do not claim a date or rate on the slide.',
    ]),
  },

  {
    ...problemSlide({
      id: 'sn17', theme: 'dark', title: '4.1 Dashboards and approvals', rail, step: 4, demo: 'Live · city head view',
      kick: 'Requirement 4.1 · multi-level and function-wise dashboards',
      h2: 'Hub, city, function and leadership each see their own numbers, <em>and the approvals waiting for them.</em>',
      qLabel: Q, quote: 'Each team builds its own report. Leadership gets numbers that don’t match, and approvals wait in inboxes.',
      changes: [
        { ic: icons.layers, b: 'One view per level.', t: 'Team lead, hub, city, region, head office. Each sees only their part, rolled up from the same record.' },
        { ic: icons.users, b: 'One view per function.', t: 'Ops sees attendance and absconding, HR sees joining and exits, payroll sees the run, finance sees cost and partners.' },
        { ic: icons.check, b: 'Approvals by level.', t: 'Leave, terminations, waivers, incentive rule changes and payroll, each with the chain you define and a time limit.' },
      ],
      proof: { n: '5', p: 'levels by default, team lead to head office, each seeing only its own part.' },
      vis: dashMock, wide: true,
      foot: 'Role-based dashboards, embedded analytics and multi-level approvals are live. Live counts sit on operational screens; analytics refresh on a short cycle. Sample data, not Snabbit figures.',
    }),
    notes: n([
      'This is the climax: the earlier slides show up here. Read two items: 7 approvals waiting, Partner A missing UTRs.',
      '<b>Then switch to the live walkthrough.</b>',
    ]),
  },

  {
    ...problemSlide({
      id: 'sn18', theme: 'darker', title: '4.2 Maker–checker', rail, step: 4, demo: 'Live · approval trail',
      kick: 'Requirement 4.2 · maker–checker control for payroll',
      h2: 'The person who prepares payroll cannot approve it, <em>and every change after approval is on the trail.</em>',
      qLabel: Q, quote: 'One person prepares and releases the salary file. When something goes wrong, nobody can say who changed what.',
      changes: [
        { ic: icons.users, b: 'Separate roles.', t: 'Maker prepares, checker reviews, approver releases the bank file. The system stops anyone acting in two roles on one run.' },
        { ic: icons.chart, b: 'Checker sees the variance.', t: 'Net pay changes beyond your threshold are listed with reasons, so the review is about the exceptions.' },
        { ic: icons.lock, b: 'Locked after approval.', t: 'A closed period needs a fresh approval to change. Before and after values, who and when, kept for audit.' },
      ],
      proof: { n: '3', p: 'levels by default; add a city-level checker or a finance sign-off above a set amount.' },
      vis: makerMock, wide: true,
      foot: 'Role-based payroll approval, period lock and audit trail are live. Role names, variance thresholds and levels are set to your policy. Sample data.',
    }),
    notes: n([
      'Point at the “sent back once” row: the checker caught 4 missing joining bonuses. That is maker–checker working.',
      `If asked: the same approval pattern applies to incentive cycles (slide ${SLIDE.inc}).`,
    ]),
  },

  {
    ...plainSlide('sn19', 'darker', 'Live walkthrough',
      'Live walkthrough · one expert, joining to exit, then the payroll trail',
      'Now the same flow in the product. <em>One expert, start to finish, in ten minutes.</em>',
      `<div class="ih-demo" style="display:grid;grid-template-columns:.9fr 1.1fr;gap:22px;align-items:start">
        <div class="go" style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:18px;padding:22px 24px">
          <div style="font-family:var(--mono);font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.6)">In the product</div>
          <p style="margin:10px 0 0;font-size:.9rem;line-height:1.55;color:rgba(255,255,255,.85)">goBetter, logged in as a Snabbit HR admin on a demo organisation set up as Mumbai, with hubs, shifts, pay structures and two staffing partners.</p>
          <p style="margin:10px 0 0;font-size:.9rem;line-height:1.55;color:rgba(255,255,255,.85)">Sample data, not Snabbit figures. We will set up your own sandbox with your rules after today.</p>
          <p style="margin:14px 0 0;font-size:.86rem;line-height:1.5;color:rgba(255,255,255,.75)">Snabbit prototype, including asset tracking:</p><div style="font-family:var(--mono);font-size:13px;color:var(--yellow);margin-top:4px">betterplace.co.in/studio/snabbit</div><a href="https://www.betterplace.co.in/studio/snabbit" target="_blank" rel="noopener" style="display:inline-block;margin-top:10px;font-family:var(--disp);font-weight:700;font-size:.86rem;color:var(--ink);background:var(--yellow);border-radius:10px;padding:8px 14px;text-decoration:none">Open the prototype →</a>
        </div>
        <ol class="sn-steps" style="margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px">
          ${[
            ['Join', 'Rekha joins on her phone: Aadhaar OTP, PAN, bank, signed letter (1.1).'],
            ['Attend and leave', 'Her shift hours at Powai, a missed login fixed, a leave request approved (1.2, 1.7).'],
            ['Incentive', 'Her earnings so far this cycle and the next slab (1.4).'],
            ['Payroll', 'The November run: maker submits, checker sends back, approver releases (1.3, 4.2).'],
            ['Partners', 'A partner’s challan matched per person, a missing UTR flagged (2.1).'],
            ['Exit', 'A resignation with notice, asset return and full and final; then an absconding case (1.8, 1.9, 1.5).'],
          ].map(([b, t], i) => `<li style="--d:${(0.1 + i * 0.08).toFixed(2)}s;display:grid;grid-template-columns:30px 1fr;gap:10px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:10px 14px;font-size:.86rem;line-height:1.45;color:rgba(255,255,255,.85);animation:telpop .45s var(--ease) both;animation-delay:var(--d)"><span style="font-family:var(--disp);font-weight:800;color:var(--yellow);font-size:1.15rem">${i + 1}</span><span><b style="color:#fff">${b}.</b> ${t}</span></li>`).join('')}
        </ol>
      </div>`),
    notes: n([
      '<b>10 minutes.</b> Follow the six steps; do not explore beyond them.',
      'Before the meeting: check the demo org is logged in, the Mumbai hubs and two partners exist, and no other client’s name appears anywhere on screen.',
      'If a screen is not set up in the demo org (PIP, assets), show it on the slide instead and say it is configured in implementation.',
    ]),
  },

  {
    ...plainSlide('sn20', 'light', 'Integrations',
      'Your question 3 · integration with your existing systems',
      'Your expert app stays the source of jobs and hours. <em>goBetter becomes the source of people and pay.</em>',
      `<div class="sn-two">
        <div class="tm">
          ${bar('Who owns what · Snabbit systems and goBetter', 'Integration map')}
          <div class="tm-body tm-arch">
            <div class="tm-sor" style="margin-top:0">
              <div class="h">Data</div><div class="h">System of record</div><div class="h">Flows to</div><div class="h">How</div>
              <div>Jobs, ratings, logged-in hours</div><div><b>Your expert app</b></div><div>goBetter attendance and incentives</div><div>API, every 15 minutes</div>
              <div>Employee master, letters, leave, exits</div><div><b>goBetter</b></div><div>Your expert app (who is active, where)</div><div>API or webhook</div>
              <div>Head-office staff, if you keep Darwinbox</div><div><b>Darwinbox</b></div><div>goBetter for a single headcount view</div><div>Existing connector</div>
              <div>Salary and incentive payouts</div><div><b>goBetter</b></div><div>Your bank</div><div>Bank file or host-to-host</div>
              <div>Payroll cost and partner invoices</div><div><b>Your accounts system</b></div><div>Receives journal entries from goBetter</div><div>File or API, monthly</div>
              <div>Aadhaar, PAN, bank checks</div><div><b>Licensed partners</b></div><div>goBetter verification</div><div>Built in</div>
              <div>Sign-in for staff</div><div><b>Your identity provider</b></div><div>goBetter web and app</div><div>SAML SSO</div>
            </div>
          </div>
        </div>
        <div class="sn-side">
          <div class="lbl">How we connect</div>
          <div class="it"><b>REST APIs and webhooks</b>Through our API gateway, authenticated and rate-limited, over TLS 1.2+.</div>
          <div class="it"><b>Files and SFTP</b>For bank files, accounts journals and bulk loads.</div>
          <div class="it"><b>Live connectors</b>SAP, Oracle, SAP SuccessFactors, Darwinbox; Azure AD and any SAML 2.0 sign-in.</div>
          <div class="it"><b>Anything else</b>Our integration team builds it in implementation, scoped by person-days in the proposal.</div>
        </div>
      </div>`),
    notes: n([
      '<b>Ask:</b> “Which bank do you pay salaries through, and which accounts system do you use?” Write both down.',
      'The expert-app feed is the one integration that matters most. Offer a short call with their tech team this week.',
      'Darwinbox: only if they keep it for head office. Do not assume.',
    ]),
  },

  {
    ...plainSlide('sn21', 'darker', 'Implementation',
      'Your question 4 · implementation approach and estimated timelines',
      'Mumbai live in about ten weeks, with one payroll run in parallel. <em>All five cities by about week 18.</em>',
      `<div>
        <div class="tel-phase4">
          <div class="ph4" style="--d:.15s"><div class="w">Weeks 1 to 2</div><h4>Design</h4><p>Your policies, pay structures, incentive schemes, absconding and PIP rules, approval levels, letters, partner list.</p><div class="who">Joint</div></div>
          <div class="ph4" style="--d:.3s"><div class="w">Weeks 3 to 6</div><h4>Set up and connect</h4><p>Data loaded, rules configured, expert-app and bank integrations built, asset tracking built, partners onboarded.</p><div class="who">BetterPlace</div></div>
          <div class="ph4" style="--d:.45s"><div class="w">Weeks 7 to 10</div><h4>Test and go live in Mumbai</h4><p>Your team tests with real cases, one payroll in parallel with today’s process, then Mumbai cuts over.</p><div class="who">Joint</div></div>
          <div class="ph4" style="--d:.6s"><div class="w">Weeks 11 to 18</div><h4>Other cities</h4><p>Delhi NCR and Pune, then Bengaluru and Hyderabad, each after one parallel payroll, with hypercare.</p><div class="who">Staged</div></div>
        </div>
        <div class="sn-two" style="margin-top:14px">
          <div class="sn-side" style="background:#fff">
            <div class="lbl">Who does what</div>
            <div class="it"><b>BetterPlace</b>A project manager, a solution consultant, a payroll specialist and an integration engineer, named at kick-off.</div>
            <div class="it"><b>Snabbit</b>An HR owner, a payroll owner, a tech contact for your expert app, and a city ops lead for Mumbai.</div>
          </div>
          <div class="sn-side">
            <div class="lbl">How we keep it safe</div>
            <div class="it"><b>Parallel payroll</b>No city goes live on payroll before one month matches your current output.</div>
            <div class="it"><b>New cities later</b>Kolkata, Chennai or any new city is added by configuration, in weeks.</div>
          </div>
        </div>
        <div class="foot" style="margin-top:8px">Timelines are indicative and confirmed at kick-off, once the integration scope and data readiness are known.</div>
      </div>`),
    notes: n([
      'Say: “Indicative, confirmed at kick-off.” Do not commit to a date in the room.',
      'If they want everything in one go: possible, but we recommend Mumbai first because payroll parallel run is the safety net.',
    ]),
  },

  {
    ...plainSlide('sn22', 'light', 'Commercials',
      'Your question 5 · how the commercial proposal is built',
      'One price per active employee per month, <em>with implementation and support shown as their own lines.</em>',
      `<div>
        <div class="sn-com">
          <div class="x on" style="--d:.1s"><div class="t">Recurring</div><h4>Per active employee, per month</h4><p>Covers all 13 requirements in this deck. You pay for people active in the month, so seasonal and churned headcount is not billed.</p></div>
          <div class="x" style="--d:.2s"><div class="t">One time</div><h4>Implementation</h4><p>Design, set-up of your rules, data migration, partner onboarding and the parallel payroll run.</p></div>
          <div class="x" style="--d:.3s"><div class="t">As scoped</div><h4>Integrations and build</h4><p>Your expert app, bank and accounts connections, and the asset-tracking build, priced in the proposal.</p></div>
          <div class="x" style="--d:.4s"><div class="t">Optional</div><h4>Premium support</h4><p>24/7 cover with faster response times; recommended while cities go live.</p></div>
        </div>
        <div class="tel-band light" style="margin-top:14px"><span class="bl">The detailed proposal</span><p>Rates, options for a monthly or annual commitment, and terms come in a <b>separate commercial proposal</b>, shared with your team after this session. It uses the same scope as slide ${SLIDE.req}.</p></div>
      </div>`),
    notes: n([
      'No numbers in the room unless Anuj has approved them. If pressed: “It’s per active employee per month; the proposal comes this week.”',
      '<b>Ask</b> for the number they want priced: active experts plus head-office staff, and growth expected over 12 months.',
    ]),
  },

  {
    ...plainSlide('sn23', 'light', 'Support and SLAs',
      'Your question 6 · post-implementation support and service levels',
      'Your experts work seven days a week. <em>Premium cover matches that; standard cover is included.</em>',
      `<div class="sn-two">
        <div class="sn-sla">
          <div class="h"></div><div class="h">Standard · included</div><div class="h p">Premium · add-on</div>
          <div class="k">Hours</div><div>6:30 AM–9 PM IST, Monday to Saturday, by email</div><div>24/7, by phone, email, chat and WhatsApp</div>
          <div class="k">First response</div><div>Critical and high under 4 hours; others under 24 hours</div><div>Critical and high under 30 minutes; others under 2 hours</div>
          <div class="k">Resolution</div><div>Critical 8 hours · high 48 hours · medium 2 weeks or the next release</div><div>Critical 4 hours · high 8 hours · medium 5 days</div>
          <div class="k">Extras</div><div>Help centre and training</div><div>Named engineer, ticket reviews, live dashboard</div>
          <div class="k">Uptime</div><div colspan="2" style="grid-column: span 2">99.5%, as written in the agreement</div>
        </div>
        <div class="sn-side">
          <div class="lbl">Severity, in plain words</div>
          <div class="it"><b>Critical</b>Platform down, or payroll or attendance blocked for everyone.</div>
          <div class="it"><b>High</b>A major feature unusable with no workaround.</div>
          <div class="it"><b>Security and data</b>ISO 27001 and SOC 2 Type II. Hosted on AWS in Mumbai. Encrypted in transit and at rest. You are the data fiduciary under the DPDP Act; we process under a data processing agreement.</div>
          <div class="it"><b>Continuity</b>Failover across zones; backups every 6 hours; disaster recovery within 6 hours.</div>
        </div>
      </div>`),
    notes: n([
      'Recommend Premium at least through go-live and hypercare, because experts work Sundays and Standard does not.',
      'Security pack (policies, VAPT summary, DPA, sub-processor list) is available under NDA; offer it.',
    ]),
  },

  {
    ...plainSlide('sn24', 'darker', 'Next steps',
      'Next steps · from today to a Mumbai go-live',
      'Three things this week, <em>and Mumbai can be running on goBetter by March.</em>',
      `<div>
        <div class="tel-close" style="grid-template-columns:1.2fr .8fr">
          <div class="asks">
            <div class="ask" style="--d:.2s"><span class="n">1</span><div><h4>A sandbox with your rules</h4><p>Share one city’s policies and an anonymised month of attendance and incentives. We set up a sandbox your team can try.</p></div></div>
            <div class="ask" style="--d:.3s"><span class="n">2</span><div><h4>A call with your tech team</h4><p>An hour on the expert-app feed, bank and accounts, to fix the integration scope.</p></div></div>
            <div class="ask" style="--d:.4s"><span class="n">3</span><div><h4>The commercial proposal</h4><p>Tell us the headcount to price and any must-have from today. The proposal follows within the week.</p></div></div>
          </div>
          <div class="tel-contact"><div class="nm">Anuj Saxena</div><div class="rl">Director, Product · BetterPlace</div><a href="mailto:anuj.saxena@betterplace.co.in?subject=${encodeURIComponent('Snabbit · goBetter HRMS next steps')}">anuj.saxena@betterplace.co.in</a><p>Security pack, data processing agreement and reference calls available on request.</p></div>
        </div>
      </div>`, { glow: true }),
    notes: n([
      'Close by asking for the three things. Write down what they say.',
      'March assumes kick-off before the end of December (week 10 lands in early March). If they push the start, move the date, not the plan.',
      'End: “I’ll send this deck link today.”',
    ]),
  },
]
