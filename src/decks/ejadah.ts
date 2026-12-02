import type { SlideDef } from '../lib/types'
import { icons } from './html'
import { svg, makeRail, bar, row, problemSlide, plainSlide, coverRing } from './story-kit'
import { ihCss } from './itc-hotels'

// EJADAH · cross-sell deck (Dec 2026). Built on Rahul Roshan's "Ejadah × goBetter · scaling across
// Dubai Holding" exec deck (V2) and its review comments: Idama added, Shabaka replaced by Onit,
// Informatica removed (it only carries data to Oracle Fusion), BGV for India-sourced hires added,
// AI and Hire (ATS) slides added, skilling is the focus area.
// What is live at Ejadah comes from that deck (reviewed by the account team). Public facts from
// ejadah.com (Our Scale, Services, About, checked 2 Dec 2026). Product mocks use Ejadah's trades and
// sites with illustrative names and numbers; every slide footer says what is live and what is not.
// Presenter cues on every slide (press N).

const STEPS = ['Request', 'Source', 'Screen', 'Verify', 'Offer &amp; visa', 'Onboard', 'Train', 'Deploy', 'Attend']
const rail = makeRail(STEPS, [4, 7, 8])
const Q = 'The problem'
const n = (lines: string[]) => `<ul>${lines.map((l) => `<li>${l}</li>`).join('')}</ul>`
const OL = '#B7BE4E'

const css = `${ihCss}<style>
.ej-ent { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.ej-ent .e { background: #fff; border: 1px solid var(--border); border-radius: 16px; padding: 16px 18px; animation: telpop .45s var(--ease) both; animation-delay: var(--d); position: relative; }
.ej-ent .e .st { position: absolute; top: 14px; right: 14px; font-family: var(--mono); font-size: 10px; letter-spacing: .08em; text-transform: uppercase; padding: 3px 8px; border-radius: 999px; background: rgba(61,190,123,.18); color: #1a8f52; }
.ej-ent .e h4 { margin: 0; font-family: var(--disp); font-size: 1.25rem; color: var(--ink); }
.ej-ent .e .k { font-family: var(--mono); font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); margin-top: 2px; }
.ej-ent .e .n { font-family: var(--disp); font-weight: 800; font-size: 1.7rem; color: var(--navy); margin-top: 10px; line-height: 1; }
.ej-ent .e p { margin: 6px 0 0; font-size: .82rem; line-height: 1.45; color: var(--text); }
.ej-lv { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0; margin-top: 14px; }
.ej-lv .l { position: relative; padding: 14px 16px 14px 22px; background: var(--surface); border-right: 3px solid #fff; animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.ej-lv .l:first-child { border-radius: 14px 0 0 14px; } .ej-lv .l:last-child { border-radius: 0 14px 14px 0; border-right: 0; }
.ej-lv .l i { font-style: normal; font-family: var(--mono); font-size: 10.5px; color: var(--navy); font-weight: 700; letter-spacing: .1em; }
.ej-lv .l h5 { margin: 3px 0 3px; font-family: var(--disp); font-size: 1rem; color: var(--ink); }
.ej-lv .l p { margin: 0; font-size: .78rem; line-height: 1.4; color: var(--text); }
.ej-int { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 12px; }
.ej-int .x { display: grid; grid-template-columns: 40px 1fr; gap: 12px; align-items: center; background: #fff; border: 1px solid var(--border); border-radius: 14px; padding: 12px 14px; }
.ej-int .x .ic { width: 40px; height: 40px; border-radius: 10px; background: var(--navy); color: var(--yellow); display: grid; place-items: center; }
.ej-int .x .ic svg { width: 18px; height: 18px; stroke: currentColor; fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.ej-int .x b { display: block; font-family: var(--disp); font-size: .95rem; color: var(--ink); }
.ej-int .x span { font-size: .8rem; color: var(--text); }
.ej-mods { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.ej-mods .m { background: #fff; border: 1px solid var(--border); border-radius: 14px; padding: 14px 16px; animation: telpop .45s var(--ease) both; animation-delay: var(--d); display: flex; flex-direction: column; }
.ej-mods .m .t { display: flex; align-items: center; gap: 10px; }
.ej-mods .m .t .ic { width: 30px; height: 30px; border-radius: 8px; background: var(--surface); color: var(--navy); display: grid; place-items: center; flex: none; }
.ej-mods .m .t .ic svg { width: 15px; height: 15px; stroke: currentColor; fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.ej-mods .m h4 { margin: 0; font-family: var(--disp); font-size: 1rem; color: var(--ink); }
.ej-mods .m ul { margin: 8px 0 0; padding-left: 16px; font-size: .8rem; line-height: 1.5; color: var(--text); flex: 1; }
.ej-mods .m .ap { margin-top: 8px; font-family: var(--mono); font-size: 10.5px; color: var(--navy); background: var(--surface); border-radius: 8px; padding: 5px 8px; }
.ej-jr { display: grid; grid-template-columns: repeat(9, 1fr); gap: 8px; position: relative; padding-top: 26px; }
.ej-jr::before { content: ""; position: absolute; left: 3%; right: 3%; top: 10px; height: 2px; background: linear-gradient(90deg, var(--navy), var(--teal)); }
.ej-jr .s { border-radius: 14px; padding: 16px 12px 12px; position: relative; animation: telpop .5s var(--ease) both; animation-delay: var(--d); min-height: 232px; display: flex; flex-direction: column; background: #fff; border: 1px solid var(--border); }
.ej-jr .s::before { content: attr(data-n); position: absolute; top: -26px; left: 50%; transform: translateX(-50%); width: 24px; height: 24px; border-radius: 50%; background: var(--navy); color: #fff; font-family: var(--mono); font-size: 11px; font-weight: 700; display: grid; place-items: center; box-shadow: 0 0 0 4px #fff; }
.ej-jr .s.add { border: 2px solid var(--yellow); background: #fffbea; }
.ej-jr .s.add::before { background: var(--yellow); color: var(--ink); }
.ej-jr .s .ph { font-family: var(--mono); font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
.ej-jr .s h4 { margin: 5px 0 0; font-family: var(--disp); font-size: .98rem; color: var(--ink); line-height: 1.2; }
.ej-jr .s p { margin: 8px 0 0; font-size: .76rem; line-height: 1.4; color: var(--text); flex: 1; }
.ej-jr .s .c { margin-top: 8px; font-family: var(--mono); font-size: 10px; letter-spacing: .06em; text-transform: uppercase; padding: 4px 6px; border-radius: 6px; text-align: center; }
.ej-jr .s .c.live { background: rgba(61,190,123,.18); color: #1a8f52; }
.ej-jr .s .c.add { background: var(--yellow); color: var(--ink); font-weight: 700; }
.ej-cred { display: grid; grid-template-columns: .9fr 1.1fr; gap: 22px; align-items: start; }
.ej-proof { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.ej-proof .p { background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.13); border-radius: 14px; padding: 14px 16px; animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.ej-proof .p .w { font-family: var(--mono); font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; color: var(--yellow); }
.ej-proof .p h4 { margin: 6px 0 4px; font-family: var(--disp); font-size: 1rem; color: #fff; }
.ej-proof .p p { margin: 0; font-size: .8rem; line-height: 1.45; color: rgba(255,255,255,.75); }
.ej-proof .p .n { font-family: var(--disp); font-weight: 800; font-size: 1.5rem; color: #fff; line-height: 1; margin-top: 8px; }
.ej-gap { background: rgba(255,196,1,.1); border: 1px dashed rgba(255,196,1,.55); border-radius: 14px; padding: 12px 16px; margin-top: 12px; font-size: .82rem; line-height: 1.5; color: rgba(255,255,255,.85); }
.ej-gap b { color: var(--yellow); }
.ej-ph { width: 214px; flex: none; border-radius: 32px; background: #0b1030; padding: 8px; box-shadow: 0 40px 80px -24px rgba(0,0,0,.55); animation: telpop .6s var(--ease) both; animation-delay: var(--d, 0s); }
.ej-ph .scr { height: 372px; border-radius: 25px; overflow: hidden; background: #f4f6fb; display: flex; flex-direction: column; }
.ej-ph .hd { background: ${OL}; color: #1d2108; padding: 26px 14px 12px; }
.ej-ph .hd small { display: block; font-family: var(--mono); font-size: 10px; letter-spacing: .1em; text-transform: uppercase; opacity: .75; }
.ej-ph .hd b { display: block; font-family: var(--disp); font-size: 15px; margin-top: 2px; }
.ej-ph .hd .lg { display: inline-flex; margin-top: 8px; border-radius: 999px; background: rgba(255,255,255,.5); font-size: 10.5px; font-weight: 700; overflow: hidden; }
.ej-ph .hd .lg span { padding: 3px 8px; } .ej-ph .hd .lg span.on { background: #1d2108; color: #fff; }
.ej-ph .bd { padding: 10px; display: flex; flex-direction: column; gap: 7px; flex: 1; overflow: hidden; }
.ej-ph .cd { background: #fff; border-radius: 12px; padding: 9px 10px; box-shadow: 0 1px 2px rgba(0,0,0,.06); font-size: 11px; color: #1f2937; line-height: 1.35; animation: telpop .4s var(--ease) both; animation-delay: var(--d, 0s); }
.ej-ph .cd b { display: block; font-size: 11.5px; }
.ej-ph .cd small { color: #6b7280; font-size: 10px; }
.ej-ph .cd.must { border-left: 3px solid #d0271d; }
.ej-ph .cd.ok { border-left: 3px solid #3dbe7b; }
.ej-ph .bar { height: 6px; border-radius: 4px; background: #e5e7eb; margin-top: 6px; overflow: hidden; } .ej-ph .bar i { display: block; height: 100%; width: var(--w); background: ${OL}; animation: telgrow .9s var(--ease) both; animation-delay: .4s; transform-origin: left; }
.ej-ph .vid { height: 92px; border-radius: 12px; background: linear-gradient(160deg, #7a4b12, #e0a12a 60%, #ffd36b); position: relative; display: flex; align-items: flex-end; padding: 8px 10px; color: #fff; font-size: 11px; font-weight: 700; }
.ej-ph .vid::before { content: "▶"; position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); width: 34px; height: 34px; border-radius: 50%; background: rgba(0,0,0,.35); display: grid; place-items: center; font-size: 13px; }
.ej-ph .opt { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.ej-ph .opt span { border-radius: 10px; background: #fff; border: 2px solid #e5e7eb; height: 56px; display: grid; place-items: center; font-size: 10.5px; text-align: center; padding: 4px; color: #374151; line-height: 1.25; }
.ej-ph .opt span.y { border-color: #3dbe7b; background: #ecfbf3; } .ej-ph .opt span.x { border-color: #d0271d; background: #fdeeee; }
.ej-ph .cert { border-radius: 12px; background: linear-gradient(160deg, #1B2D93, #0b1437); color: #fff; padding: 14px 12px; text-align: center; }
.ej-ph .cert .s { font-size: 22px; color: var(--yellow); } .ej-ph .cert b { display: block; font-size: 13px; margin-top: 4px; } .ej-ph .cert small { color: #c9d0ee; font-size: 10px; }
.ej-row { display: flex; gap: 22px; justify-content: center; align-items: flex-start; }
.ej-cap { text-align: center; margin-top: 10px; font-family: var(--mono); font-size: 11px; letter-spacing: .05em; color: rgba(255,255,255,.62); }
.ej-gate { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
.ej-gate .g { border-radius: 14px; padding: 14px 16px; background: #fff; border: 1px solid var(--border); animation: telpop .45s var(--ease) both; animation-delay: var(--d); position: relative; }
.ej-gate .g .w { font-family: var(--mono); font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; color: var(--navy); }
.ej-gate .g h4 { margin: 4px 0 4px; font-family: var(--disp); font-size: 1rem; color: var(--ink); }
.ej-gate .g p { margin: 0; font-size: .8rem; color: var(--text); line-height: 1.42; }
.ej-gate .g.go { background: var(--navy); border-color: var(--navy); } .ej-gate .g.go h4 { color: var(--yellow); } .ej-gate .g.go p, .ej-gate .g.go .w { color: rgba(255,255,255,.85); }
.ej-vs { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 14px; }
.ej-vs .c { border-radius: 14px; padding: 14px 18px; }
.ej-vs .c.no { background: #fdf1f0; border: 1px solid #f3c9c5; } .ej-vs .c.yes { background: #eefaf3; border: 1px solid #bfe8cf; }
.ej-vs .c h5 { margin: 0 0 6px; font-family: var(--mono); font-size: 11px; letter-spacing: .1em; text-transform: uppercase; }
.ej-vs .c.no h5 { color: var(--red); } .ej-vs .c.yes h5 { color: #1a8f52; }
.ej-vs .c li { font-size: .82rem; line-height: 1.5; color: var(--ink); list-style: none; padding-left: 20px; position: relative; }
.ej-vs .c ul { margin: 0; padding: 0; }
.ej-vs .c.no li::before { content: "✕"; position: absolute; left: 0; color: var(--red); font-weight: 700; }
.ej-vs .c.yes li::before { content: "✓"; position: absolute; left: 0; color: #1a8f52; font-weight: 700; }
.ej-tr { display: grid; grid-template-columns: 1.2fr .8fr 1fr 1fr; gap: 0 10px; font-size: 11.5px; align-items: center; }
.ej-tr .h { font-family: var(--mono); font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); padding-bottom: 6px; border-bottom: 1px solid var(--border); }
.ej-tr > span { padding: 7px 0; border-bottom: 1px solid var(--border); color: var(--ink); animation: telpop .35s var(--ease) both; animation-delay: var(--d, 0s); }
.ej-tr .pill { font-family: var(--mono); font-size: 10px; font-weight: 700; padding: 3px 7px; border-radius: 999px; justify-self: start; display: inline-block; }
.ej-tr .pill.g { background: rgba(61,190,123,.18); color: #1a8f52; } .ej-tr .pill.b { background: rgba(33,66,185,.12); color: var(--navy); } .ej-tr .pill.y { background: rgba(255,196,1,.3); color: #7a5f00; }
.ej-studio { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-bottom: 12px; }
.ej-studio .s { background: var(--surface); border-radius: 10px; padding: 8px 9px; font-size: 11px; color: var(--ink); line-height: 1.3; animation: telpop .4s var(--ease) both; animation-delay: var(--d); }
.ej-studio .s i { font-style: normal; display: block; font-family: var(--mono); font-size: 10px; color: var(--navy); letter-spacing: .08em; text-transform: uppercase; margin-bottom: 2px; }
.ej-waves { display: grid; grid-template-columns: .9fr 1fr 1fr 1fr; gap: 10px; }
.ej-waves .w { border-radius: 16px; padding: 16px 18px; background: #fff; border: 1px solid var(--border); animation: telpop .45s var(--ease) both; animation-delay: var(--d); display: flex; flex-direction: column; }
.ej-waves .w.now { background: var(--navy); border-color: var(--navy); }
.ej-waves .w .k { font-family: var(--mono); font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; color: var(--navy); }
.ej-waves .w.now .k { color: var(--yellow); }
.ej-waves .w h4 { margin: 4px 0 2px; font-family: var(--disp); font-size: 1.05rem; color: var(--ink); } .ej-waves .w.now h4 { color: #fff; }
.ej-waves .w .co { font-size: .8rem; color: var(--muted); margin-bottom: 8px; } .ej-waves .w.now .co { color: rgba(255,255,255,.7); }
.ej-waves .w ul { margin: 0; padding-left: 16px; font-size: .8rem; line-height: 1.5; color: var(--text); flex: 1; } .ej-waves .w.now ul { color: rgba(255,255,255,.85); }
.ej-reuse { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; margin-top: 12px; }
.ej-reuse span { background: var(--surface); border-radius: 10px; padding: 9px 10px; font-size: .78rem; color: var(--ink); line-height: 1.3; text-align: center; }
.ej-ai { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.ej-ai .x { background: #fff; border: 1px solid var(--border); border-radius: 14px; padding: 14px 16px; animation: telpop .45s var(--ease) both; animation-delay: var(--d); display: flex; flex-direction: column; }
.ej-ai .x h4 { margin: 0 0 4px; font-family: var(--disp); font-size: 1rem; color: var(--ink); display: flex; justify-content: space-between; gap: 8px; align-items: center; }
.ej-ai .x p { margin: 0; font-size: .8rem; line-height: 1.45; color: var(--text); flex: 1; }
.ej-ai .x .f { margin-top: 8px; font-size: .76rem; color: var(--navy); background: var(--surface); border-radius: 8px; padding: 6px 8px; line-height: 1.35; }
.ej-ai .st { font-family: var(--mono); font-size: 10px; letter-spacing: .06em; text-transform: uppercase; padding: 3px 7px; border-radius: 999px; white-space: nowrap; }
.ej-ai .st.live { background: rgba(61,190,123,.18); color: #1a8f52; } .ej-ai .st.pilot { background: rgba(255,196,1,.3); color: #7a5f00; } .ej-ai .st.next { background: var(--surface); color: var(--muted); }
.ej-req.tel-status .h { color: var(--muted); border-bottom-color: var(--border); }
.ej-req.tel-status .r > * { border-bottom-color: var(--border); padding: 7px 0; }
.ej-req.tel-status .r b { color: var(--ink); font-size: .88rem; } .ej-req.tel-status .r span { color: var(--text); font-size: .8rem; } .ej-req.tel-status .r i { color: var(--navy); }
.ej-req.tel-status .r em { font-size: 10.5px; padding: 4px 8px; } .ej-req.tel-status .r em.live { background: rgba(61,190,123,.18); color: #1a8f52; } .ej-req.tel-status .r em.cfg { background: rgba(33,66,185,.1); color: var(--navy); } .ej-req.tel-status .r em.pilot { background: rgba(255,196,1,.3); color: #7a5f00; }
#ej15 .foot, #ej10a .foot { max-width: 340px; line-height: 1.35; }
#ej10a .ej-req.tel-status .r > * { padding: 6px 0; }
#ej18 .tel-close .asks { gap: 7px; } #ej18 .tel-phase4 .ph4 { padding-top: 12px; padding-bottom: 12px; } #ej18 .tel-phase4 .ph4 h4 { margin-bottom: 2px; }
#ej15 .tel-body { margin-top: 22px; align-items: start; } #ej15 .tel-vis { align-self: start; }
#ej18 .tel-phase4 .ph4 p { font-size: .78rem; } #ej18 .tel-close .ask { padding: 9px 13px; } #ej18 .tel-close .ask p { font-size: .76rem; } #ej18 .tel-contact { padding: 16px 20px; } #ej18 .tel-contact p { margin-top: 8px; }
.ej-logo { height: 22px; width: auto; opacity: .95; }
</style>`

/* ---------------- mocks (illustrative names, Ejadah trades and sites) ---------------- */

const hireMock = `
<div class="tm">
  ${bar('goBetter Hire · openings from approved RRFs · Idama and Arkan', 'Available')}
  <div class="tm-body">
    <div class="ih-fun">
      <div class="f"><span>Applied</span><span class="b"><i style="--w:100%"></i></span><span class="v">412</span></div>
      <div class="f"><span>Screened</span><span class="b"><i style="--w:52%;--d:.4s"></i></span><span class="v">214</span></div>
      <div class="f"><span>Interview / trade test</span><span class="b"><i style="--w:27%;--d:.5s"></i></span><span class="v">111</span></div>
      <div class="f"><span>Selected</span><span class="b"><i style="--w:15%;--d:.6s;--bc:#FF9518"></i></span><span class="v">62</span></div>
      <div class="f"><span>Into onboarding</span><span class="b"><i style="--w:12%;--d:.7s;--bc:#3dbe7b"></i></span><span class="v">48</span></div>
    </div>
    <div class="tm-rows">
      ${row('RRF-2291 · Cleaner · Idama · 40 required, 22 fulfilled', 'Opening from the approved RRF · 3 agencies submitting · position, grade and salary locked from the RRF', '18 to go', 'b')}
      ${row('Agency 7 · 64 submitted this month', '41 interviewed · 19 selected · 3 flagged by the group no-rehire check on entry', '30% selected', 'y')}
      ${row('Walk-in · Camp 2, Al Quoz · Saturday', '312 self-registered by QR · 118 interviewed · every rejected candidate kept with a reason', '27 selected', 'b')}
      ${row('Selected · 6 candidates · Cleaner', 'Sent to the recruitment journey you run today: conditional offer, clearance, visa, ticket', 'Handed over', 'g')}
    </div>
  </div>
</div>`

const waApply = `
<div class="wa-row">
  <div class="wa" style="--d:.1s" data-cycle="4200">
    <div class="scr">
      <div class="top"><i>E</i><div>Ejadah Careers<small>Walk-in · Camp 2, Al Quoz</small></div></div>
      <div class="lang"><span class="cyc">EN</span><span class="cyc">हिन्दी</span></div>
      <div class="chat">
        <div class="cycpane">
          <div class="m">Welcome to Ejadah careers. Which role are you here for today?<div class="btns"><span>Security Guard · Arkan</span><span>Cleaner · Idama</span><span>Multi-technician</span></div></div>
          <div class="m me">Security Guard · Arkan</div>
          <div class="m">Have you held a SIRA licence before?<div class="btns"><span>Yes, with a previous employer</span><span>No, security experience only</span></div></div>
        </div>
        <div class="cycpane">
          <div class="m">एजादा करियर में आपका स्वागत है। आज आप किस पद के लिए आए हैं?<div class="btns"><span>सिक्योरिटी गार्ड · Arkan</span><span>क्लीनर · Idama</span><span>मल्टी-टेक्नीशियन</span></div></div>
          <div class="m me">सिक्योरिटी गार्ड · Arkan</div>
          <div class="m">क्या आपके पास पहले SIRA लाइसेंस था?<div class="btns"><span>हाँ, पिछली कंपनी में</span><span>नहीं, सिर्फ़ सिक्योरिटी अनुभव</span></div></div>
        </div>
      </div>
    </div>
    <div class="wa-cap">1 · Scan the QR, pick the role</div>
  </div>
  <div class="wa" style="--d:.3s">
    <div class="scr">
      <div class="top"><i>E</i><div>Ejadah Careers<small>Screening · 6 questions</small></div></div>
      <div class="chat">
        <div class="m" style="--d:.5s">Your UAE visa today?<div class="btns"><span>Visit</span><span>Cancelled, in the UAE</span><span>Employed (NOC needed)</span></div></div>
        <div class="m me" style="--d:.8s">Cancelled, in the UAE</div>
        <div class="m" style="--d:1s">Upload your passport photo page.</div>
        <div class="m me" style="--d:1.2s"><div class="img">Passport · ****4471</div></div>
        <div class="m sys" style="--d:1.5s">Read by AI · name, number and expiry filled in · 14 months valid</div>
      </div>
    </div>
    <div class="wa-cap">2 · Screening and documents</div>
  </div>
  <div class="wa" style="--d:.5s">
    <div class="scr">
      <div class="top"><i>E</i><div>Ejadah Careers<small>Interview booked</small></div></div>
      <div class="chat">
        <div class="m" style="--d:.7s">You are shortlisted for <b>Security Guard, Arkan.</b> Interview today, 14:30, room 3.<div class="btns"><span>I’ll be there</span></div></div>
        <div class="m sys" style="--d:1.1s">Interview scorecard · posture, English, scenario test · 4.2 of 5</div>
        <div class="m" style="--d:1.5s">Selected. HR will send your offer and visa steps on this number.<div class="doc">Next_steps_Arkan.pdf</div></div>
      </div>
    </div>
    <div class="wa-cap">3 · Interview, score, next steps</div>
  </div>
</div>`

const bgvMock = `
<div class="tm">
  ${bar('goBetter Verify · India-sourced selections · before the visa is filed', 'Live in India')}
  <div class="tm-body">
    <div class="tm-rows">
      ${row('Ramesh K. · Multi-technician · from Kerala', 'Identity ✓ · permanent address ✓ · court records ✓ · education ✓ · previous employer: reply pending', 'Day 5', 'y')}
      ${row('Sandeep Y. · Security Guard · from Uttar Pradesh', 'Identity ✓ · address ✓ · court records ✓ · previous employment ✓', 'Clear', 'g')}
      ${row('Mohammed A. · Cleaner · from Bihar', 'Identity ✓ · address ✓ · court records ✓ · short pack set for this role', 'Clear', 'g')}
      ${row('Discrepancy · education certificate', 'Board record does not match the certificate · evidence attached · your HR decides', 'Review', 'r', 'hot')}
    </div>
    <div class="note"><b>Before the visa</b> HR sees each check and its evidence on the candidate record, and decides whether the visa waits for it.</div>
  </div>
</div>`

const C = (v: string, d = 0) => {
  if (v === '–') return `<div class="c na" style="--d:${d}s">n/a</div>`
  const x = parseInt(v, 10)
  return `<div class="c ${x >= 90 ? 'g' : x >= 75 ? 'y' : 'r'}" style="--d:${d}s">${v}%</div>`
}
const heatRow = (t: string, vals: string[], i: number) => `<div class="hl">${t}</div>${vals.map((v, k) => C(v, .15 + i * .05 + k * .02)).join('')}`

const matrixMock = `
<div class="tm">
  ${bar('Skilling · mandatory courses by trade · Idama and Arkan · April', 'Available')}
  <div class="tm-body">
    <div class="ih-heat">
      <div></div><div class="hd">Induction &amp; HSE</div><div class="hd">Heat stress</div><div class="hd">Chemical handling</div><div class="hd">Work at height</div><div class="hd">Fire safety</div><div class="hd">Licence valid 60+ days</div>
      ${heatRow('Cleaners', ['97', '91', '84', '–', '93', '–'], 0)}
      ${heatRow('MEP technicians', ['95', '89', '–', '72', '92', '–'], 1)}
      ${heatRow('Landscaping', ['94', '68', '86', '–', '90', '–'], 2)}
      ${heatRow('Security guards', ['98', '93', '–', '–', '96', '94'], 3)}
      ${heatRow('Lifeguards', ['98', '90', '–', '–', '95', '88'], 4)}
      ${heatRow('New joiners · camp', ['81', '77', '64', '–', '79', '–'], 5)}
    </div>
    <div class="tm-rows" style="margin-top:12px">
      ${row('Heat stress · 38 landscapers not started · due 31 May', 'Before the 15 June break · reminder on WhatsApp in Hindi, Urdu and Bengali · supervisors copied', 'Due', 'y', 'warn')}
      ${row('Lifeguard certificates · 6 expire in 30 days', 'Renewal is external; the expiry and the new certificate sit on the record · supervisor alerted', 'Expiring', 'r', 'hot')}
    </div>
  </div>
</div>`

const learnerPhones = `
<div class="ej-row">
  <div style="--d:.1s">
    <div class="ej-ph" style="--d:.1s"><div class="scr">
      <div class="hd"><small>goBetter · Learn</small><b>Namaste, Imran</b><div class="lg"><span>EN</span><span class="on">हिन्दी</span><span>اردو</span><span>বাংলা</span></div></div>
      <div class="bd">
        <div class="cd must" style="--d:.3s"><b>गर्मी में सुरक्षित काम</b><small>Heat stress · mandatory · due 31 May</small><div class="bar"><i style="--w:40%"></i></div></div>
        <div class="cd must" style="--d:.45s"><b>केमिकल का सुरक्षित इस्तेमाल</b><small>Chemical handling · mandatory</small><div class="bar"><i style="--w:0%"></i></div></div>
        <div class="cd ok" style="--d:.6s"><b>Ejadah induction</b><small>Completed · certificate issued</small></div>
        <div class="cd" style="--d:.75s"><b>🏅 220 points · Silver</b><small>3rd at Palm Jumeirah this month</small></div>
      </div>
    </div></div>
    <div class="ej-cap">1 · Mandatory first, in his language</div>
  </div>
  <div>
    <div class="ej-ph" style="--d:.3s"><div class="scr">
      <div class="hd"><small>Heat stress · chapter 2 of 3</small><b>Before 12:30, in summer</b></div>
      <div class="bd">
        <div class="vid">5-minute lesson · Hindi</div>
        <div class="cd" style="--d:.5s"><b>In July, which worker must stop now?</b></div>
        <div class="opt"><span class="y">In the sun at 13:10</span><span>Raking in shade at 11:00</span><span>Indoors in an AC lobby</span><span>Starting at 15:30, after the break</span></div>
      </div>
    </div></div>
    <div class="ej-cap">2 · Short video, picture questions</div>
  </div>
  <div>
    <div class="ej-ph" style="--d:.5s"><div class="scr">
      <div class="hd"><small>Result</small><b>Passed · 9 of 10</b></div>
      <div class="bd">
        <div class="cert" style="--d:.6s"><div class="s">★</div><b>Heat stress at work</b><small>Imran K. · Landscaping · Idama · valid 12 months</small></div>
        <div class="cd ok" style="--d:.8s"><b>Saved to his worker record</b><small>Visible to the supervisor and in deployment</small></div>
        <div class="cd" style="--d:1s"><b>Next: Chemical handling</b><small>Opens on WhatsApp today, 18:30, after the shift</small></div>
      </div>
    </div></div>
    <div class="ej-cap">3 · Certificate on the record</div>
  </div>
</div>`

const deployMock = `
<div class="tm">
  ${bar('goBetter Deployment · readiness check · Global Village · Security Guard', 'Configured')}
  <div class="tm-body">
    <div class="tm-rows">
      ${row('Role availability · 3 open of 25 required', 'Checked today in deployment, as it runs at Ejadah now', 'Live check', 'g')}
      ${row('Arjun P. · joined 10 Nov', 'Induction ✓ · SIRA exam passed Fri 27 Nov · post orders ✓ · heat stress ✓', 'Ready', 'g')}
      ${row('Bikash T. · joined 20 Nov', 'Induction ✓ · SIRA exam Fri 4 Dec, result pending · Under Training, 12 days', 'Not yet', 'y', 'warn')}
      ${row('Result entered by the Arkan training officer', 'Exam result recorded once · deployment reads it · overrides need a reason', 'Logged', 'b')}
    </div>
    <div class="note"><b>Same record</b> The course result and the deployment decision sit on one worker profile. No second system to check.</div>
  </div>
</div>`

const translateMock = `
<div class="tm">
  ${bar('Skilling · AI course studio · “Chemical handling for cleaners” · Ejadah SOP', 'Live')}
  <div class="tm-body">
    <div class="ej-studio">
      <div class="s" style="--d:.1s"><i>1 · Upload</i>Your SOP PDF and the MSDS sheets</div>
      <div class="s" style="--d:.2s"><i>2 · Draft</i>AI writes a 3-chapter course and 10 questions</div>
      <div class="s" style="--d:.3s"><i>3 · Review</i>Your HSE team edits and approves</div>
      <div class="s" style="--d:.4s"><i>4 · Publish</i>Voice-over and text in each language</div>
    </div>
    <div class="ej-tr">
      <span class="h">Language</span><span class="h">Mode</span><span class="h">Voice</span><span class="h">Status</span>
      <span style="--d:.3s">Hindi</span><span style="--d:.3s">AI</span><span style="--d:.3s">Male · formal</span><span style="--d:.3s"><i class="pill g">Published</i></span>
      <span style="--d:.36s">Urdu</span><span style="--d:.36s">AI</span><span style="--d:.36s">Female · friendly</span><span style="--d:.36s"><i class="pill g">Published</i></span>
      <span style="--d:.42s">Bengali</span><span style="--d:.42s">AI</span><span style="--d:.42s">Male · formal</span><span style="--d:.42s"><i class="pill b">In review</i></span>
      <span style="--d:.48s">Nepali</span><span style="--d:.48s">AI</span><span style="--d:.48s">Female · formal</span><span style="--d:.48s"><i class="pill y">To confirm</i></span>
      <span style="--d:.54s">Malayalam</span><span style="--d:.54s">Manual</span><span style="--d:.54s">Your trainer</span><span style="--d:.54s"><i class="pill y">Draft</i></span>
    </div>
    <div class="note"><b>Human sign-off</b> Nothing reaches a worker until your HSE or L&amp;D reviewer approves the language version.</div>
  </div>
</div>`

const dashMock = `
<div class="tm">
  ${bar('goBetter · Ejadah operations view · Wed 2 Dec · all entities', 'Live + Available')}
  <div class="tm-body">
    <div class="ih-dash">
      <div>
        <div class="kp">
          <div><div class="n">1,184</div><div class="l">RRF required</div></div>
          <div><div class="n">1,031</div><div class="l">Fulfilled</div></div>
          <div><div class="n">96</div><div class="l">In hiring</div></div>
          <div><div class="n hot">57</div><div class="l">Not yet sourced</div></div>
        </div>
        <h6>Fulfilment by entity · open RRFs</h6>
        <div class="tm-util wd" style="margin-top:0">
          <div class="u"><span>Idama · soft</span><span class="b"><i style="--w:88%"></i></span><span class="v">88%</span></div>
          <div class="u"><span>Idama · hard</span><span class="b"><i style="--w:84%;--d:.5s"></i></span><span class="v">84%</span></div>
          <div class="u"><span>Arkan · guarding</span><span class="b"><i style="--w:91%;--d:.6s"></i></span><span class="v">91%</span></div>
          <div class="u"><span>Arkan · events</span><span class="b"><i style="--w:72%;--d:.7s;--bc:#FF9518"></i></span><span class="v">72%</span></div>
          <div class="u"><span>Onit</span><span class="b"><i style="--w:86%;--d:.8s"></i></span><span class="v">86%</span></div>
        </div>
      </div>
      <div>
        <h6>Needs a decision today</h6>
        <div class="tm-rows">
          ${row('Arkan events · Global Village weekend', '25 guards required · 18 rostered · 7 licensed guards free at nearby Arkan sites to redeploy', 'Short 7', 'r', 'hot')}
          ${row('Under Training · 23 guards', 'Average 11 days · 9 waiting on Friday’s SIRA result', 'Watch', 'y', 'warn')}
          ${row('India checks · 12 pending', 'Six are multi-technicians for Abu Dhabi · visas wait on these checks', 'Pending', 'b')}
          ${row('RRF-2291 · Cleaners · 18 to go', '31 shortlisted from 3 agencies and Saturday’s walk-in', 'In hiring', 'b')}
          ${row('November attendance lock', '14 regularisations open · BU Head lock due 3 Dec', 'On track', 'g')}
        </div>
      </div>
    </div>
  </div>
</div>`

/* ---------------- slides ---------------- */

export const ejadahSlides: SlideDef[] = [
  {
    id: 'ej1', theme: 'darker', title: 'Cover',
    notes: n([
      '<b>Open (40 s):</b> “goBetter already runs contracts, resource requests, onboarding, deployment and attendance for Idama, Arkan and Onit. Today: the two steps that still sit outside it, finding people and making them site-ready.”',
      'Point at the ring: nine steps in a worker’s life at Ejadah. Seven of them are on the record already or ready to switch on.',
      'Scope: Hire and Skilling for Ejadah first; the group conversation comes at the end.',
    ]),
    html: `${css}
    <div class="glow"></div>
    <div class="tel center" style="padding-top:0">
      <div class="tel-coverwrap">
        <div class="tel-covertext">
          <span class="kick">goBetter × Ejadah · Idama · Arkan · Onit · December 2026</span>
          <h1>Live at Ejadah today. <em>Next: fill every RRF faster, and send every worker to site trained and certified.</em></h1>
          <p>goBetter runs contracts, resource requests, onboarding, deployment and attendance across Ejadah, synced with Oracle Fusion and UNIS. Hire and Skilling add the two steps still outside the record: sourcing the right people, and proving they are ready for the site.</p>
          <div class="tel-nums" style="margin-top:24px">
            <div><div class="n">21K<em>+</em></div><div class="l">Ejadah workforce</div></div>
            <div><div class="n">6</div><div class="l">goBetter modules live, contract to attendance</div></div>
            <div><div class="n">2</div><div class="l">to add now: Hire and Skilling</div></div>
          </div>
        </div>
        ${coverRing(['Request', 'Source', 'Screen', 'Verify', 'Visa', 'Onboard', 'Train', 'Deploy', 'Attend'], ['one', 'worker record'], false)}
      </div>
    </div>`,
  },

  {
    ...plainSlide('ej2', 'light', 'Live today',
      'Where we are today · one system of record for Ejadah’s frontline',
      'Idama, Arkan and Onit run their frontline on goBetter, <em>in one hierarchy, synced with Oracle Fusion.</em>',
      `<div>
        <div class="ej-ent">
          <div class="e" style="--d:.1s"><span class="st">Live</span><h4>Idama</h4><div class="k">Integrated facilities management</div><div class="n">10K+</div><p>Hard and soft services: MEP, civil, cleaning, housekeeping, landscaping, across 1.2K+ managed environments.</p></div>
          <div class="e" style="--d:.2s"><span class="st">Live</span><h4>Arkan</h4><div class="k">Security and guarding</div><div class="n">5,500+</div><p>SIRA-licensed guards, control room, events, lifeguards and maritime security.</p></div>
          <div class="e" style="--d:.3s"><span class="st">Live</span><h4>Onit</h4><div class="k">Residential and commercial maintenance</div><div class="n" style="font-size:1.2rem;padding-top:8px">Home &amp; office</div><p>Maintenance, annual contracts and high-volume service requests, around the clock.</p></div>
        </div>
        <div class="ej-lv">
          <div class="l" style="--d:.35s"><i>LEVEL 1</i><h5>Entity</h5><p>Synced from Oracle Fusion: Idama, Arkan, Onit.</p></div>
          <div class="l" style="--d:.42s"><i>LEVEL 2</i><h5>Contract</h5><p>Entity and profit centre, BU Head approval, 30- and 15-day expiry alerts.</p></div>
          <div class="l" style="--d:.49s"><i>LEVEL 3</i><h5>Site</h5><p>Where the service runs, with site-specific shift timings.</p></div>
          <div class="l" style="--d:.56s"><i>LEVEL 4</i><h5>Role</h5><p>Created per site, with required, fulfilled and available counts.</p></div>
        </div>
        <div class="ej-int">
          <div class="x"><span class="ic">${svg(icons.plug)}</span><div><b>Oracle Fusion</b><span>Entity and profit-centre masters in; employee created in Fusion on joining; monthly attendance out to payroll.</span></div></div>
          <div class="x"><span class="ic">${svg(icons.clock)}</span><div><b>UNIS biometrics</b><span>Punches synced every 10 minutes, with offline catch-up; mobile marking where there is no terminal.</span></div></div>
        </div>
      </div>
      <div class="foot" style="margin-top:8px">Workforce figures from ejadah.com (Services, Our Scale), December 2026. Hierarchy and integrations as configured for Ejadah today.</div>`),
    notes: n([
      'The point: every worker sits in one hierarchy, entity, contract, site, role, so headcount, cost and attendance roll up cleanly.',
      'A new company or a new contract is configuration, not a new system. That matters for the group slide later.',
      'If asked about Shabaka: its maintenance business now runs as Onit on goBetter. <b>Confirm the wording with the account team before the meeting.</b>',
    ]),
  },

  {
    ...plainSlide('ej4', 'light', 'The worker’s journey',
      'The worker’s journey at Ejadah · nine steps, one record',
      'Five steps already run on goBetter. <em>Sourcing, screening and site-ready training still run outside it.</em>',
      `<div>
        <div class="ej-jr">
          ${[
            ['Day −70', 'Request', 'RRF raised per site and role, approved by DoA.', 'live', 'Live'],
            ['Day −65', 'Source', 'Agencies, camp walk-ins, referrals, overseas drives.', 'add', 'Add · Hire'],
            ['Day −60', 'Screen', 'Interviews, trade tests, scored shortlists.', 'add', 'Add · Hire'],
            ['Day −55', 'Verify', 'India-sourced hires only, inside the clearance wait.', 'add', 'Option · BGV'],
            ['Day −55 to 0', 'Offer, clearance &amp; visa', 'Conditional offer, UAE security clearance, visa, ticket.', 'live', 'Live'],
            ['Day 0', 'Onboard', 'Camp, documents, Employee ID from Fusion.', 'live', 'Live'],
            ['Weeks 1–2', 'Train', 'Induction and HSE; guards add the SIRA week and exam.', 'add', 'Add · Skilling'],
            ['Week 3', 'Deploy', 'Into a role at a site, with availability checks.', 'live', 'Live'],
            ['Every shift', 'Attend', 'UNIS or mobile punches, OT, month lock.', 'live', 'Live'],
          ].map(([ph, h, p, c, t], i) => `<div class="s${c === 'add' ? ' add' : ''}" data-n="${i + 1}" style="--d:${0.06 + i * 0.05}s"><div class="ph">${ph}</div><h4>${h}</h4><p>${p}</p><div class="c ${c}">${t}</div></div>`).join('')}
        </div>
        <div class="tel-band"><span class="bl">Why it matters</span><p>An RRF can be approved in minutes, yet the people to fill it still arrive as paper CVs from walk-ins and agencies, and nobody can see on the record who passed induction, the SIRA exam or heat-stress training before they reach a site. <b>Hire and Skilling put both on the same worker record that deployment and attendance already use.</b></p></div>
      </div>`),
    notes: n([
      'The map for the rest of the deck. Green is running today; yellow is what we add.',
      'Days are an example of an overseas hire. A local hire skips verify and visa.',
      'Line: “You already know who you need, by site and role. What you can’t see on the record is where they come from and whether they’re ready.”',
    ]),
  },

  {
    ...plainSlide('ej5', 'darker', 'What is at stake',
      'What Ejadah has to get right · every day, across 350M+ sq ft',
      'Every site needs the right person, licensed and trained, on shift. <em>At Ejadah’s scale, small gaps repeat thousands of times.</em>',
      `<div class="tel-stakes">
        <div class="st" style="--d:.15s"><div class="n">21K+</div><div class="l">people across 80K+ homes and 1.2K+ sites</div><p>Palm Jumeirah, JBR, DIFC, Global Village, Louvre Abu Dhabi. Each contract has its own roles, shifts and standards.</p><div class="src">ejadah.com · Our Scale</div></div>
        <div class="st" style="--d:.3s"><div class="n">~2,000</div><div class="l">people join a month</div><p>Through 10–12 agencies, overseas drives and camp walk-ins of 300–500 people. Only those selected reach the system today.</p><div class="src">Ejadah HR, BRD sessions, Jan 2026</div></div>
        <div class="st" style="--d:.45s"><div class="n">~80%</div><div class="l">of workers are not English-first</div><p>Hindi, Urdu, Bengali, Nepali, Malayalam and more, and guards and lifeguards on 12-hour shifts who can’t be pulled off post for a classroom.</p><div class="src">Ejadah training team, Mar 2024</div></div>
        <div class="st" style="--d:.6s"><div class="n">12:30–15:00</div><div class="l">midday break, 15 June to 15 September</div><p>Outdoor teams must know the rule and the signs of heat stress. Fines run to AED 5,000 per worker, up to AED 50,000.</p><div class="src">MOHRE, 2025 and 2026 notices</div></div>
      </div>
      <div class="tel-band ghost" style="margin-top:14px"><span class="bl">Already strong</span><p>Ejadah wins awards for learning and HR technology: <b>Best Innovative L&amp;D Initiative 2025</b> at the HR Summit &amp; Expo awards. The next step is making that standard measurable for every worker, by name, at every site.</p></div>`, { glow: true }),
    notes: n([
      'This is the “why now” slide. Pause on each card.',
      'Lead with respect: they already invest in L&D and win for it. We are not fixing a gap; we are making it measurable at 21,000 people.',
      'Ask: “How do you know today, before a guard is posted, that his licence and training are current?” Let them answer.',
      'Midday-break figures are public MOHRE rules. Don’t imply Ejadah has had violations.',
    ]),
  },

  {
    ...plainSlide('ej6', 'darker', 'Hire and Skilling at scale',
      'Why us for Hire and Skilling · already running at scale',
      'The same platform hires and trains frontline teams at scale today, <em>including facility teams like Ejadah’s.</em>',
      `<div class="ej-cred">
        <div>
          <div class="tel-nums" style="grid-template-columns:repeat(3,1fr)">
            <div><div class="n">25M<em>+</em></div><div class="l">Worker profiles</div></div>
            <div><div class="n">1,000<em>+</em></div><div class="l">Enterprises</div></div>
            <div><div class="n">8</div><div class="l">Markets, incl. UAE and KSA</div></div>
          </div>
          <div class="ej-gap"><b>What we don’t have yet:</b> a GCC client running Skilling at Ejadah’s size. Ejadah would be the first, on the platform it already uses for attendance and onboarding.</div>
          <div class="ej-gap" style="border-style:solid;border-color:rgba(255,255,255,.18);background:rgba(255,255,255,.04)"><b>What is different here:</b> Skilling would sit on the same worker record as your RRFs and deployment. A standalone LMS can tell you who passed; it cannot stop an untrained person being deployed.</div>
        </div>
        <div class="ej-proof">
          <div class="p" style="--d:.15s"><div class="w">Skilling · retail</div><h4>Reliance Retail</h4><p>Training in 14 languages, live in 8 weeks.</p><div class="n">500K+</div><p style="margin-top:2px">store associates</p></div>
          <div class="p" style="--d:.25s"><div class="w">Skilling · logistics</div><h4>Amazon GSF Academy</h4><p>Across two business units, against under 30% across the industry.</p><div class="n">91%</div><p style="margin-top:2px">course completion</p></div>
          <div class="p" style="--d:.35s"><div class="w">Skilling · facilities</div><h4>JLL</h4><p>Safety training for vendor and sub-vendor staff across client sites: the closest match to Ejadah’s trades.</p></div>
          <div class="p" style="--d:.45s"><div class="w">Training gates work</div><h4>Zepto</h4><p>Riders go on shift only after their training is complete, through a direct link to dispatch: training gates the shift.</p></div>
        </div>
      </div>
      <div class="foot" style="margin-top:10px;color:rgba(255,255,255,.6)">Outcome figures are client-reported against their own prior year or the industry. Case notes on request.</div>`, { glow: true }),
    notes: n([
      'Two minutes. Say the gap out loud: no GCC skilling client at this size yet. It earns trust.',
      'JLL is the closest proof: facilities teams, safety training, vendor staff. Reliance is the scale proof.',
      'If asked about Arabic, Tagalog or Nepali content: confirm with product before promising. Hindi, Urdu, Bengali and Malayalam are shown as live.',
    ]),
  },

  {
    ...problemSlide({
      id: 'ej7', theme: 'light', title: 'Hire · from the RRF', rail, step: 2, demo: 'Available · goBetter Hire',
      kick: 'step 2–3 · source and screen',
      h2: 'Every approved RRF becomes an opening. <em>Hire fills it with ranked candidates, not a pile of CVs.</em>',
      qLabel: Q, quote: 'The RRF knows the count by site and role, but only selected candidates enter the system. Agency submissions need position, grade and salary fixed by hand, and the hundreds screened on a drive day leave no record.',
      changes: [
        { ic: icons.doc, b: 'Agencies submit to the RRF.', t: 'Each agency works in its own account against open RRFs, with position, grade and salary locked. When the RRF is fulfilled, the opening closes.' },
        { ic: icons.search, b: 'Every candidate kept.', t: 'Walk-ins self-register by QR; rejected candidates stay with a reason. The group no-rehire check runs on entry, not after the offer.' },
        { ic: icons.check, b: 'Scored, then handed over.', t: 'Interview and trade-test scorecards; selected candidates move straight into the recruitment journey you already run, from conditional offer to visa.' },
      ],
      proof: { n: '−60%', p: 'hiring lead time reported by clients on goBetter Hire, against their own prior year.' },
      vis: hireMock,
      foot: 'goBetter Hire (openings, agency and walk-in sourcing, scorecards) is available and not yet switched on at Ejadah. Offers, clearance and visa stay in the journey live today. Names and numbers illustrative.',
    }),
    notes: n([
      'Read the problem in your own words, then point at RRF-2291: 40 required, 22 fulfilled, and the opening already knows it.',
      '<b>Do not pitch offers, visa or onboarding.</b> That journey is already built for them. Hire covers what happens before selection: agencies, walk-ins, interviews, scoring.',
      'Agency row: ~2,000 joiners a month come through 10–12 agencies; HR fixes agency position, grade and salary errors every month. Locking them from the RRF fixes that at source.',
      'No-rehire is group policy at Dubai Holding. The check on entry saves an interview slot.',
    ]),
  },

  {
    id: 'ej8', theme: 'dark', title: 'Hire · walk-in drive',
    notes: n([
      'Let the phones animate. Then: “A guard walks into Camp 2, scans a QR, answers six questions in Hindi, uploads his passport, and is interviewed the same afternoon.”',
      'The language switch shows Hindi; other languages are set per drive. Confirm Nepali, Tagalog or Arabic with product before offering them.',
      'AI reads the passport page (OCR). Screening questions are fixed by you; nobody is rejected by AI.',
    ]),
    html: `
    <div class="tel">
      ${rail(3, 'Available · WhatsApp apply')}
      <div class="tel-head"><div><span class="kick">step 3 · walk-in and overseas drives</span><h2>A walk-in candidate applies on his phone in his language, <em>and is scored before he leaves the camp.</em></h2></div></div>
      <div class="tel-body" style="grid-template-columns:minmax(0,.34fr) minmax(0,.66fr)">
        <div class="tel-say">
          <div class="blk"><div class="lbl">${Q}</div><div class="tq">A camp walk-in brings 300–500 people. One recruiter cannot type them all in, so only the selected few are entered, and good candidates who don’t hear back join someone else.</div></div>
          <div class="blk"><div class="lbl">What changes</div><ul>
            <li><span class="ic">${svg(icons.lang)}</span><span><b>Apply on WhatsApp.</b> No app, no CV needed. Role, visa status, SIRA history and passport in six questions.</span></li>
            <li><span class="ic">${svg(icons.eye)}</span><span><b>Passport read by AI.</b> Name, number and expiry filled in; HR checks, never re-types.</span></li>
            <li><span class="ic">${svg(icons.users)}</span><span><b>Same flow abroad.</b> Agency drives in India, Pakistan, Bangladesh or Nepal use the same form and scorecards.</span></li>
          </ul></div>
        </div>
        <div class="tel-vis">${waApply}</div>
        <div class="foot">WhatsApp apply and document capture are live at clients and available for Ejadah. WhatsApp (Meta) carries messages and uploads; processors and storage are listed in the security pack. Names illustrative.</div>
      </div>
    </div>`,
  },

  {
    ...problemSlide({
      id: 'ej9', theme: 'light', title: 'Verify in India', rail, step: 4, demo: 'Live in India · verifyBetter',
      kick: 'step 4 · verify',
      h2: 'Hires sourced from India are checked in India, <em>before the visa is filed and the ticket is booked.</em>',
      qLabel: Q, quote: 'UAE security clearance takes 30–40 days after selection. A candidate whose history or documents don’t hold up is found late, after the agency cycle, the slot and weeks on the RRF are spent.',
      changes: [
        { ic: icons.shield, b: 'Checks by role.', t: 'Identity, address, court records, education and previous employment for technicians; a shorter pack for cleaners. You set both.' },
        { ic: icons.clock, b: 'Inside the clearance wait.', t: 'Checks take days; UAE clearance takes 30–40. Run side by side, they add no time to the journey.' },
        { ic: icons.repeat, b: 'Fewer late surprises.', t: 'Problems surface before the visa and ticket. It never replaces UAE security clearance.' },
      ],
      proof: { n: '2015', p: 'is when BetterPlace began, as a verification business in India. Checks run through our own verification arm.' },
      vis: bgvMock, flip: true,
      foot: 'Live in India; other source countries are not covered. An option, on request. Checks run in India; results are shared to Ejadah’s record under a data-processing agreement Ejadah approves first. Names illustrative.',
    }),
    notes: n([
      'Ejadah has not asked for BGV. Position it as an India pre-departure screen that reduces clearance rejections, <b>never as a substitute</b> for UAE security clearance.',
      'Scope: India only. Pakistan, Bangladesh, Nepal and African source countries are not covered today.',
      'Data residency: Ejadah has said India hosting is not acceptable. Do not promise where check data sits; say it is agreed in the security review.',
      'The red row: the system flags; Ejadah HR decides.',
    ]),
  },

  {
    ...plainSlide('ej10a', 'light', 'Your training brief',
      'Skilling · what your training and HSE teams asked for in March 2024',
      'Your training team’s 2024 list, point by point: <em>seven live today, two configured for you, one to confirm.</em>',
      `<div class="tel-status tight smc-req ej-req">
        <div class="h"></div><div class="h">You asked for</div><div class="h">How it works on goBetter</div><div class="h">Status</div>
        ${[
          ['Monthly HSE training for every worker', 'Recurring assignment by role and entity, with reminders until done; evidence for your ISO audits', 'live', 'Live'],
          ['5–10 minute HSE alert lessons', 'Short lessons pushed to the top of the app and sent on WhatsApp the same day', 'live', 'Live'],
          ['Guards and lifeguards who cannot leave post', 'Learning off post only: in camp, on the staff bus or on rest days, with offline downloads. Classroom kept, with QR attendance', 'live', 'Live'],
          ['Certificates, locked order, pass mark, retakes', 'Chapters unlock in order; pass mark and attempt limit per test; certificate with expiry on pass', 'live', 'Live'],
          ['Leaderboards and competitions', '12+ question types, points, badges and leaderboards by site and entity', 'live', 'Live'],
          ['Groups by role: lifeguards, technicians', 'Assignment rules read role, site and entity from the goBetter record you already keep', 'cfg', 'Configured for you'],
          ['Reports by site, project and function', 'The same entity, contract, site and role hierarchy as your attendance reports', 'live', 'Live'],
          ['PDF, PPT, video and SCORM content', 'PDF, PPT and video upload live; SCORM support to be confirmed in design', 'pilot', 'SCORM to confirm'],
          ['Workers who don’t read English', 'AI translation and voice in Hindi, Urdu, Bengali and Malayalam, reviewed by your team. Nepali, Arabic, Tagalog to confirm', 'live', 'Live · more to confirm'],
          ['One app for workers, not two', 'Inside the goBetter self-service app being rolled out to your workers, plus WhatsApp links', 'cfg', 'Configured for you'],
        ].map(([b, sp, c, t], i) => `<div class="r" style="--d:${0.04 + i * 0.04}s"><i>${String(i + 1).padStart(2, '0')}</i><b>${b}</b><span>${sp}</span><em class="${c}">${t}</em></div>`).join('')}
      </div>
      <div class="foot" style="margin-top:8px">From the Ejadah upskilling session with the training, HSE and business excellence teams, 27 March 2024, and IT’s one-app request, May 2024.</div>`),
    notes: n([
      'Open with: “In March 2024 your training and HSE teams gave us this list. Here is each item, and where it stands.” It shows we listened and that this was their idea first.',
      'Read the two “Configured” rows and the SCORM row yourself. SCORM is not confirmed: say so.',
      'Context only, not for the slide: in 2024 English-only videos in the worker app were opened by about 2% of workers, and only ~1,300 office staff had LMS access through Fusion. Use it only if they raise it.',
      'Names from that session (for follow-up, not the slide): Samuel Raj (head of training), Anas (HSE training), Ranjani Marti (business excellence). Check they are still in role.',
    ]),
  },

  {
    ...plainSlide('ej10', 'darker', 'Skilling · how it reaches a worker',
      'Skilling · the focus · from a WhatsApp link to a certificate',
      'A link on WhatsApp, a short lesson, a test, a certificate. <em>Trained in his language, off shift, without a classroom.</em>',
      `<div style="display:grid;grid-template-columns:.85fr 1.15fr;gap:24px;align-items:start">
        <div class="ih-demo" style="display:block">
          <ol>
            <li style="--d:.1s"><span><b>Assigned by trade and post.</b> Cleaners at Palm Jumeirah get chemical handling; Arkan guards get post orders and in-house refreshers, with SIRA licence expiry tracked.</span></li>
            <li style="--d:.18s"><span><b>One app, not two.</b> Inside the goBetter self-service app being rolled out to your workers, or from a WhatsApp link. No email, no laptop; offline downloads.</span></li>
            <li style="--d:.26s"><span><b>Short and in his language.</b> 5–10 minute lessons with picture questions, in Hindi, Urdu, Bengali, Malayalam or English; more on confirmation.</span></li>
            <li style="--d:.34s"><span><b>Certified on the record.</b> Pass, and the certificate and its expiry sit on the worker profile that deployment reads.</span></li>
            <li style="--d:.42s"><span><b>Nobody chases by hand.</b> Reminders, then the supervisor, then the site manager, on the days you set.</span></li>
          </ol>
        </div>
        <div>${learnerPhones}</div>
      </div>
      <div class="foot" style="margin-top:10px;color:rgba(255,255,255,.6)">Skilling app, WhatsApp delivery, certificates and escalation are live at clients and available for Ejadah. Screens are an authored view with Ejadah wording; names illustrative.</div>`, { glow: true }),
    notes: n([
      '<b>Skilling is the focus.</b> Slow down here.',
      'Walk the three phones: the mandatory course first in Hindi, a picture question about the midday break, then the certificate saved to his record.',
      'Line: “The certificate isn’t a PDF in a folder. It sits on the record that deployment and the site manager already look at.”',
      'One app: Ejadah IT asked for one worker app, not two. Skilling sits in the goBetter app they are rolling out; staff on Azure AD sign in with SSO.',
    ]),
  },

  {
    ...problemSlide({
      id: 'ej11', theme: 'light', title: 'Skilling · mandatory by trade', rail, step: 7, demo: 'Available · Skilling',
      kick: 'step 7 · train',
      h2: 'Every trade has its mandatory courses and licences. <em>Supervisors see who is due, by name and site, before summer.</em>',
      qLabel: Q, quote: 'Training is recorded in sign-in sheets and spreadsheets by each site. Before a client audit or the summer break, someone counts who is due, and refreshers lapse unseen.',
      changes: [
        { ic: icons.layers, b: 'Mandatory by trade.', t: 'Induction and HSE for everyone; heat stress for outdoor teams; chemical handling for cleaners; work at height for technicians; post orders for guards.' },
        { ic: icons.warn, b: 'Licences and expiry.', t: 'SIRA and lifeguard certificates are tracked with their expiry; renewals stay with approved institutes. In-house refreshers are assigned 30 days ahead.' },
        { ic: icons.check, b: 'Classroom and practicals too.', t: 'Trainers mark attendance by QR and record practical sign-offs, like a fire drill, on the same record.' },
      ],
      proof: { n: '88%', p: 'average course completion across our Skilling clients (client-reported).' },
      vis: matrixMock,
      foot: 'Course assignment by role, expiry, refreshers, QR classroom attendance and reports are live in Skilling. Course list is an example; your HSE team sets it. Completion values illustrative.',
    }),
    notes: n([
      'Point at the heat map: red is overdue. “Landscaping is behind on heat stress, and summer starts on 15 June.”',
      'The course list is our suggestion for FM trades; their HSE team owns the real list.',
      'If asked about SIRA training: we track licence and refresher status and run in-house refreshers. The SIRA-approved basic course itself stays with the approved training providers.',
    ]),
  },

  {
    ...problemSlide({
      id: 'ej12', theme: 'light', title: 'No training, no deployment', rail, step: 8, demo: 'Configured · deployment gate',
      kick: 'step 8 · deploy',
      h2: 'No training, no deployment. <em>The deployment screen Arkan uses today checks the SIRA exam too.</em>',
      qLabel: Q, quote: 'Guards do a 7-day induction and a week of SIRA training, with the exam on Friday, and are sometimes deployed before the result is in. “Under Training” is a deployment status, but nothing fills it from the training record.',
      changes: [
        { ic: icons.lock, b: 'Readiness before deployment.', t: 'Deployment already checks role availability. It also checks the mandatory courses and exam results for that role and site.' },
        { ic: icons.clock, b: '“Under Training” with a reason.', t: 'Days under training, and what is left: one course, an exam result, or no role available.' },
        { ic: icons.doc, b: 'Results entered once.', t: 'The Arkan training officer records the SIRA exam result; deployment reads it. Overrides need a named approver and a reason, and are logged.' },
      ],
      proof: { n: 'Days', p: 'in “Under Training” become a number Finance can see, by entity, and the pilot can reduce. Each one is paid and not yet billable.' },
      vis: deployMock, flip: true,
      foot: 'Deployment, role availability and the Under Training status are live at Ejadah. The training and exam check inside deployment is configured once Skilling is on. Names illustrative.',
    }),
    notes: n([
      'This is the reason to buy Skilling from us rather than a separate LMS. Say it plainly.',
      'Hooks from their own team: deployment said nobody from training tracks training status; the HR Director wants to see how many days guards and lifeguards stay under training.',
      'Undeployed manpower has a cost Ejadah Finance has modelled before (2024 ROI discussion). Ask, don’t quote.',
      'A standalone LMS can tell you who passed. Only the same record can stop an untrained person from being deployed.',
      'Configured, not live today: be exact about that.',
    ]),
  },

  {
    ...plainSlide('ej13', 'light', 'Skilling · your content',
      'Skilling · your SOPs, in every language your teams speak',
      'Your HSE and service SOPs become short courses the same week, <em>in the languages your teams speak, approved by your reviewers.</em>',
      `<div style="display:grid;grid-template-columns:.8fr 1.2fr;gap:22px;align-items:start">
        <div style="display:grid;gap:10px">
          <div class="ih-roc"><div class="side" style="grid-column:1/-1">
            <div class="lbl">What you get</div>
            <div class="it"><b>AI course studio</b>Upload an SOP or MSDS; AI drafts chapters and questions; your reviewer edits and approves.</div>
            <div class="it"><b>AI translation and voice</b>Each course in Hindi, Urdu, Bengali, Malayalam and English, with editable text; more languages on confirmation.</div>
            <div class="it"><b>Your formats</b>PDF, PPT and video uploads; 250+ ready courses in safety, hygiene and service to adapt.</div>
            <div class="it"><b>Proctored tests</b>Face detection and attempt limits for the safety and trade tests that matter.</div>
          </div></div>
        </div>
        ${translateMock}
      </div>
      <div class="foot" style="margin-top:10px">AI course drafting, AI translation, the course library and proctored assessments are live in Skilling. Language list shown is a proposal; more on request after confirmation.</div>`),
    notes: n([
      'Offer the proof on the spot: “Send us one SOP this week. We’ll return it as a short course in Hindi and Urdu.”',
      'Human-in-the-loop is the point for HSE: nothing reaches a worker until their reviewer approves.',
      'Don’t name a turnaround in hours. “The same week” is safe.',
    ]),
  },

  {
    ...plainSlide('ej14', 'light', 'AI on the platform',
      'AI capabilities · what helps Ejadah today, and what is next',
      'AI takes the typing and chasing out of hiring, training and attendance. <em>Your people still decide.</em>',
      `<div>
        <div class="ej-ai">
          <div class="x" style="--d:.1s"><h4>Face-match attendance <span class="st live">Live</span></h4><p>Punch on a phone with face match and spoof detection, as the back-up to UNIS.</p><div class="f">Events, pop-up posts and sites without a terminal</div></div>
          <div class="x" style="--d:.17s"><h4>Document reading (OCR) <span class="st live">Live</span></h4><p>Passport, visa and ID pages read and filled in, paperless.</p><div class="f">Walk-in drives and overseas onboarding</div></div>
          <div class="x" style="--d:.24s"><h4>Course translation <span class="st live">Live</span></h4><p>One course, many languages, with voice and editable text.</p><div class="f">HSE and service SOPs for every trade</div></div>
          <div class="x" style="--d:.31s"><h4>AI course studio <span class="st live">Live</span></h4><p>SOP to draft course and quiz; your reviewer approves.</p><div class="f">Heat stress, chemical handling, customer care</div></div>
          <div class="x" style="--d:.38s"><h4>AI screening in Hire <span class="st pilot">Pilot</span></h4><p>WhatsApp and voice screening that books interviews.</p><div class="f">High-volume drives for cleaners and guards</div></div>
          <div class="x" style="--d:.45s"><h4>Worker assistant <span class="st next">Next</span></h4><p>Answers pay, leave and attendance questions from the worker’s own record.</p><div class="f">Camp and site teams, in their language</div></div>
        </div>
        <div class="tel-band light"><span class="bl">What AI does not do</span><p>It does not reject candidates, approve overtime or decide deployment. It <b>reads, drafts and reminds</b>; Ejadah HR, HSE and line managers approve, and every AI action is logged.</p></div>
        <div class="foot" style="margin-top:10px">Status as of December 2026.</div>
      </div>`),
    notes: n([
      'Say “live”, “pilot” and “next” exactly as on the slide.',
      'Face-match is the back-up to UNIS, as agreed in the Idama BRD. Don’t pitch it as a replacement; site coordinates are not yet accurate enough for strict geofencing.',
      'Their IT lead has said the business imagines “AI will do everything”. Keep AI modest: it reads, drafts and reminds.',
      'Don’t promise anything that “monitors” workers automatically.',
    ]),
  },

  {
    ...problemSlide({
      id: 'ej15', theme: 'dark', title: 'One view', demo: 'Live + Available',
      kick: 'all nine steps, on one screen',
      h2: 'One morning view: which RRFs are short, who is in hiring, <em>and who waits on training.</em>',
      qLabel: Q, quote: 'Fulfilment, hiring and training are reported by different teams in different files.',
      changes: [
        { ic: icons.chart, b: 'RRF to deployment.', t: 'Required, fulfilled, in hiring and not yet sourced, by entity, contract and site.' },
        { ic: icons.warn, b: 'Exceptions first.', t: 'Short events, overdue training, pending India checks and people waiting to deploy rise to the top.' },
        { ic: icons.layers, b: 'By entity and site.', t: 'The same hierarchy as your attendance reports, with access scoped the same way.' },
      ],
      proof: { n: '1 click', p: 'from any number on the view to the named worker behind it.' },
      vis: dashMock, wide: true,
      foot: 'Demo data. RRF and attendance tiles are live; hiring, training and check tiles appear once switched on.',
    }),
    notes: n([
      'The climax: every earlier slide shows up here.',
      'Read two items: Arkan events short 7 for the Global Village weekend with 14 ranked candidates waiting; 7 people undeployed because of one course.',
      'Be clear: the RRF and attendance tiles exist today; the rest arrives with the new modules.',
    ]),
  },

  {
    ...plainSlide('ej16d', 'light', 'Your data',
      'Data, hosting and identity · what IT will ask before approving',
      'New modules run in Ejadah’s goBetter tenant. <em>Every processor is named before any data moves.</em>',
      `<div class="tel-status tight ej-req">
        <div class="h"></div><div class="h">Question</div><div class="h">Our answer</div><div class="h">Status</div>
        ${[
          ['Where does it run?', 'Hire and Skilling run in the same tenant as Ejadah’s goBetter and move with it to UAE hosting', 'pilot', 'UAE date to confirm'],
          ['Staff sign-in', 'Azure AD single sign-on for HR, trainers and managers, as goBetter uses today', 'live', 'Live'],
          ['Worker sign-in', 'Mobile number and OTP in the goBetter app; no email needed', 'live', 'Live'],
          ['Agency accounts', 'External users created and removed by Ejadah HR, limited to their own RRFs', 'cfg', 'Configured for you'],
          ['WhatsApp and passports', 'WhatsApp (Meta) carries messages and uploads; storage and the OCR processor named in the security pack', 'pilot', 'Security pack'],
          ['Face match', 'Back-up to UNIS; consent captured in the worker’s language at registration; retention set by Ejadah', 'live', 'Live · consent configured'],
          ['AI models', 'Which models run where, and whether content is kept, stated in writing before any SOP is uploaded', 'pilot', 'Security pack'],
          ['India checks', 'Run in India; results shared under a data-processing agreement Ejadah approves first', 'cfg', 'Option'],
          ['Privacy due diligence', 'We answer the OneTrust questionnaire for the new modules before go-live', 'cfg', 'Before go-live'],
        ].map(([b, sp, c, t], i) => `<div class="r" style="--d:${0.04 + i * 0.04}s"><i>${String(i + 1).padStart(2, '0')}</i><b>${b}</b><span>${sp}</span><em class="${c}">${t}</em></div>`).join('')}
      </div>
      <div class="foot" style="margin-top:8px">Certifications and the full sub-processor list are in the security pack shared with Ejadah IT. Nothing here changes the live Oracle Fusion and UNIS integrations.</div>`),
    notes: n([
      'IT has said India hosting is not acceptable and Frankfurt is temporary. Lead with row 1, and <b>get the UAE hosting date from engineering before the meeting</b>.',
      'Do not claim where passport images or AI calls are processed until engineering confirms it in writing. “Security pack” rows are open items.',
      'One app: workers stay in the goBetter app; Skilling does not add a second app.',
    ]),
  },

  {
    ...plainSlide('ej16', 'dark', 'What is live',
      'The honest table · what runs at Ejadah, and what we switch on',
      'What runs at Ejadah today, what is ready to switch on, <em>and what is still in pilot or to confirm.</em>',
      `<div class="tel-status tight">
        <div class="h"></div><div class="h">Capability</div><div class="h">For Ejadah</div><div class="h">Status</div>
        <div class="r" style="--d:.05s"><i>·</i><b>Contracts, RRF, onboarding, deployment, attendance</b><span>Idama, Arkan, Onit; Oracle Fusion and UNIS integrated.</span><em class="live">Live at Ejadah</em></div>
        <div class="r" style="--d:.1s"><i>·</i><b>Hire: openings, agencies, walk-ins, scorecards</b><span>Openings from approved RRFs; hand-off to your recruitment journey.</span><em class="mix">Available</em></div>
        <div class="r" style="--d:.15s"><i>·</i><b>WhatsApp apply and passport OCR</b><span>Walk-in and agency drives; language list per drive.</span><em class="mix">Available</em></div>
        <div class="r" style="--d:.2s"><i>·</i><b>Background verification (option)</b><span>India pre-departure screen; UAE clearance unchanged.</span><em class="live">Live in India</em></div>
        <div class="r" style="--d:.25s"><i>·</i><b>Skilling: courses, tests, certificates, expiry</b><span>Mandatory by trade, WhatsApp delivery, escalation.</span><em class="mix">Available</em></div>
        <div class="r" style="--d:.3s"><i>·</i><b>Training check inside deployment</b><span>Uses the deployment module you run today.</span><em class="cfg">Configured for you</em></div>
        <div class="r" style="--d:.35s"><i>·</i><b>AI course studio and translation</b><span>Hindi, Urdu, Bengali, Malayalam; Nepali, Arabic, Tagalog to confirm.</span><em class="live">Live · more to confirm</em></div>
        <div class="r" style="--d:.4s"><i>·</i><b>Face-match attendance</b><span>Back-up to UNIS, for events and posts without a terminal.</span><em class="live">Live</em></div>
        <div class="r" style="--d:.45s"><i>·</i><b>AI screening in Hire</b><span>WhatsApp and voice screening for high-volume drives.</span><em class="pilot">Pilot</em></div>
        <div class="r" style="--d:.5s"><i>·</i><b>Hosting in the UAE</b><span>New modules run in Ejadah’s goBetter tenant and move with it.</span><em class="pilot">Date to confirm</em></div>
      </div>`),
    notes: n([
      'Read the “Configured” and “Pilot” rows yourself before anyone asks.',
      '“Available” means running at other clients and ready to switch on for Ejadah, not built yet for Ejadah.',
    ]),
  },

  {
    ...plainSlide('ej17', 'light', 'Across Dubai Holding',
      'Growing together · the same platform for Dubai Holding companies',
      'What Ejadah sets up once can be reused across Dubai Holding, <em>if and when the group chooses.</em>',
      `<div>
        <div class="ej-waves">
          <div class="w now" style="--d:.1s"><div class="k">Live</div><h4>Ejadah</h4><div class="co">Idama · Arkan · Onit · 21K+</div><ul><li>Contract to attendance today</li><li>Hire and Skilling next</li><li>The template for the group</li></ul></div>
          <div class="w" style="--d:.2s"><div class="k">Could follow · 1</div><h4>Hospitality</h4><div class="co">Jumeirah</div><ul><li>Rosters, overtime and attendance at scale</li><li>The overseas hiring journey built for Ejadah, reused</li><li>Service-standard training in many languages</li></ul></div>
          <div class="w" style="--d:.3s"><div class="k">Could follow · 2</div><h4>Real estate</h4><div class="co">Nakheel · Meraas · Dubai Properties</div><ul><li>Closest fit to Ejadah’s contract, site and role model</li><li>Same Dubai Holding Real Estate family</li><li>RRF, deployment and attendance as configured</li></ul></div>
          <div class="w" style="--d:.4s"><div class="k">Could follow · 3</div><h4>Destinations &amp; assets</h4><div class="co">Global Village · TECOM · Dubai Retail</div><ul><li>Seasonal peaks through RRF ramp-up</li><li>Redeployment across sites and companies</li><li>Group-level reporting</li></ul></div>
        </div>
        <div class="ej-reuse">
          <span>4-level hierarchy</span><span>Oracle Fusion link</span><span>UNIS attendance sync</span><span>Inter-entity transfers</span><span>Approval templates</span><span>24-report pack</span>
        </div>
        <div class="ih-wf" style="margin-top:12px;grid-template-columns:1fr 1fr">
          <div class="col"><div class="lbl">What Hire and Skilling add for Ejadah</div>
            <div class="it"><b>Hire:</b> every agency and walk-in candidate on the RRF, scored, with the no-rehire check on entry.</div>
            <div class="it"><b>Skilling:</b> mandatory training by trade, visible to deployment, before summer.</div></div>
          <div class="col on"><div class="lbl">What they add for Dubai Holding</div>
            <div class="it"><b>One no-rehire check.</b> The group policy checked once across companies, subject to group data-sharing approval.</div>
            <div class="it"><b>One standard.</b> The same safety and service courses, and the same checks, for every group hire.</div></div>
        </div>
        <div class="foot" style="margin-top:8px">Sequencing is a proposal for discussion. Workforce sizes per company are confirmed in discovery. Reuse of integrations depends on each company’s ERP and biometric stack.</div>
      </div>`),
    notes: n([
      'Frame as partnership: Dubai Holding gets one connected view of its frontline; we evolve the platform with the group.',
      'Inter-entity transfers are already live inside Ejadah. That is the foundation for moving people across group companies.',
      'Do not quote headcounts for other group companies. We have no confirmed figures.',
    ]),
  },

  {
    ...plainSlide('ej18', 'darker', 'Next steps',
      'How we start · live project first, then Skilling on one entity',
      'Skilling and the deployment check on one entity, measured before summer. <em>Hire follows on the next RRF cycle.</em>',
      `<div>
        <div class="tel-band ghost" style="margin:0 0 10px;padding:10px 18px"><span class="bl">Live project first</span><p>Open TnA change requests and the UAE hosting move stay first. Skilling starts after TnA change-request sign-off, on a date agreed with you, with <b>a separately staffed team</b>.</p></div>
        <div class="tel-phase4">
          <div class="ph4" style="--d:.15s"><div class="w">Weeks 1 to 2</div><h4>Design</h4><p>Pilot entity, courses by trade, languages, the deployment rule, the baseline.</p><div class="who">Joint</div></div>
          <div class="ph4" style="--d:.3s"><div class="w">Weeks 3 to 6</div><h4>Skilling live</h4><p>Five SOP courses translated and approved; in the goBetter app and on WhatsApp.</p><div class="who">BetterPlace</div></div>
          <div class="ph4" style="--d:.45s"><div class="w">Weeks 7 to 10</div><h4>Deployment check on</h4><p>Results read by deployment; Under Training days tracked by entity.</p><div class="who">Measured</div></div>
          <div class="ph4" style="--d:.6s"><div class="w">Then</div><h4>Hire, on request BGV</h4><p>Hire on the next RRF cycle after Skilling sign-off; India checks if you want them.</p><div class="who">Staged</div></div>
        </div>
        <div class="tel-close" style="margin-top:10px;gap:24px;grid-template-columns:1.25fr .75fr">
          <div class="asks">
            <div class="ask" style="--d:.2s"><span class="n">1</span><div><h4>Choose the pilot entity and agree three measures</h4><p>Heat-stress completion 90%+ by 1 June · Under Training days against your baseline · every override logged at the gate.</p></div></div>
            <div class="ask" style="--d:.3s"><span class="n">2</span><div><h4>Name owners for HR, training, HSE and Arkan exam results</h4></div></div>
            <div class="ask" style="--d:.4s"><span class="n">3</span><div><h4>Share five SOPs and three months of Under Training data</h4><p>First course back in two languages within two weeks.</p></div></div>
          </div>
          <div class="tel-contact"><div class="nm">Anuj Saxena</div><div class="rl">Director, Product · BetterPlace</div><a href="mailto:anuj.saxena@betterplace.co.in?subject=${encodeURIComponent('Ejadah · Hire and Skilling')}">anuj.saxena@betterplace.co.in</a><p>Commercials in a separate proposal once scope is agreed. Durations indicative.</p></div>
        </div>
      </div>`, { glow: true }),
    notes: n([
      '<b>Open this slide with the top strip.</b> Finance has said new work must not interrupt the main project. Say who is on the separate team (confirm names before the meeting).',
      'The pilot is deliberately small: one entity, Skilling plus the deployment check. Hire follows; BGV only on request.',
      'Three measures, all theirs: heat-stress completion, Under Training days, overrides at the gate. Time to fill comes when Hire starts. Ask for the baseline data in ask 3.',
      'Cost: “Priced per active worker per month; proposal once the pilot scope is agreed.” No numbers.',
    ]),
  },


  {
    ...plainSlide('ej3', 'light', 'Appendix · six modules live',
      'Appendix · current implementation · six modules, in the order work flows',
      'Six modules run the lifecycle from contract to attendance, <em>with approvals that follow your delegation of authority.</em>',
      `<div class="ej-mods">
        ${[
          [icons.doc, 'Contract &amp; site', ['Entity and profit-centre contracts', 'Multi-site, multi-role set-up', '30- and 15-day expiry alerts'], 'Approved by the BU Head'],
          [icons.users, 'Resource requests (RRF)', ['Raised per site and role', 'Live required and fulfilled counts', 'Auto-closes when fulfilled'], 'Up to 3 levels, set per contract (DoA)'],
          [icons.user, 'Onboarding', ['Local and overseas journeys, 15 stages', 'Rehire and duplicate checks', 'E-signed offers; visa, DoJ and camp tracked'], 'Employee ID returned by Fusion'],
          [icons.map, 'Deployment', ['Initial, re-deploy and transfer', 'Split allocation to 100%', 'Role availability and undeployed days'], 'Inter-entity: source, then target head'],
          [icons.clock, 'Attendance &amp; roster', ['UNIS sync every 10 minutes, mobile app', 'Shift matching and exceptions', 'Regularisation and month lock'], 'OT: HR Manager, then Line Manager'],
          [icons.chart, 'Integrations &amp; reports', ['Oracle Fusion masters and employees', '24 standard reports, live dashboards', 'Access scoped by entity and site'], 'Month lock by BU Head before payroll'],
        ].map(([ic, h, l, ap], i) => `<div class="m" style="--d:${0.06 + i * 0.07}s"><div class="t"><span class="ic">${svg(ic as string)}</span><h4>${h}</h4></div><ul>${(l as string[]).map((x) => `<li>${x}</li>`).join('')}</ul><div class="ap">${ap}</div></div>`).join('')}
      </div>
      <div class="foot" style="margin-top:10px">All six modules are live for Ejadah. Report pack: 13 attendance, 3 resource request, 2 each for deployment, contract, employee and customer.</div>`),
    notes: n([
      'Walk left to right, top to bottom: a contract is set up, an RRF is raised against it, people are onboarded and deployed into roles, attendance flows to payroll.',
      'Governance is the reassurance for leadership: approvals follow the delegation of authority, every change is logged, reports respect entity and site boundaries.',
      'Detail if asked: attendance matched to the roster within ±2 hours; OT has daily and monthly caps and a 7-day auto-reject; no edits after the month lock.',
    ]),
  },
]
