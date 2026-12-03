import type { SlideDef } from '../lib/types'
import { icons } from './html'
import { bar, row, problemSlide, plainSlide, svg } from './story-kit'

// EDELWEISS LIFE · skillBetter LMS + AI Labs for sales training (3 Dec 2026 demo).
// Reader: Manpreet Chandhok (Chief Manager, Sales Training Content), Kajol Kadlag (Sales Training
// Governance), Niketan Sawant, and the sales leader they bring. In evaluation since Jun 2025:
// Sep 2025 customer-delight module + 3 translated courses, Dec 2025 LMS checklist, Feb 2026 feature
// list (live-class calendar, bulk events, back-dated edits, proctoring, WhatsApp controls, DPDP
// masking), Jun 2026 AI Sales Coach demo. Reel shown is the Hindi need-based-selling reel made for
// them (collateral/edelweiss-life-reels). No prices (pricing goes in the order form). Talk tracks on N.

const n = (lines: string[]) => `<ul>${lines.map((l) => `<li>${l}</li>`).join('')}</ul>`
const A = 'assets/product/edelweiss/'
const LOGO = `<img class="el-logo" src="${A}logo.webp" alt="Edelweiss Life"/>`

const css = `<style>
.el-logo { height: 30px; width: auto; display: block; }
.el-brand { display: inline-flex; align-items: center; gap: 14px; background: #fff; border-radius: 14px; padding: 10px 16px; box-shadow: 0 10px 30px -12px rgba(0,0,0,.4); }
.el-brand .x { font-family: var(--mono); font-size: 12px; color: #8a8f99; }
.el-brand .gb { font-family: var(--disp); font-weight: 800; font-size: 1.15rem; color: #0b1437; letter-spacing: -.01em; }
.el-cov { display: grid; grid-template-columns: 1.25fr .75fr; gap: 40px; align-items: center; margin-top: 96px; }
.el-cov h1 { margin: 18px 0 12px; }
.el-cov p.lead { font-size: 1.08rem; line-height: 1.55; color: rgba(255,255,255,.8); max-width: 640px; margin: 0; }
.el-agenda { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 22px; max-width: 700px; }
.el-agenda span { background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 8px 11px; font-size: .84rem; color: rgba(255,255,255,.88); animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.el-agenda span b { font-family: var(--mono); font-size: 10.5px; color: var(--yellow); margin-right: 6px; }
.el-phone { width: 228px; margin: 0 auto; border-radius: 34px; border: 9px solid #0b1030; background: #000; overflow: hidden; box-shadow: 0 40px 80px -30px rgba(0,0,0,.7), 0 0 0 1px rgba(255,255,255,.08); position: relative; }
.el-phone video, .el-phone img { display: block; width: 100%; aspect-ratio: 9 / 16; object-fit: cover; }
.el-phone .tag { position: absolute; left: 10px; bottom: 10px; background: rgba(0,0,0,.6); color: #fff; font-size: 10.5px; font-family: var(--mono); padding: 4px 8px; border-radius: 999px; }
.el-cap { text-align: center; margin-top: 10px; font-size: .8rem; color: rgba(255,255,255,.65); }
.el-tl { display: grid; grid-template-columns: repeat(7, 1fr); gap: 10px; position: relative; padding-top: 30px; }
.el-tl::before { content: ""; position: absolute; left: 3%; right: 3%; top: 12px; height: 2px; background: linear-gradient(90deg, #0C4EA2, #F79321); }
.el-tl .s { background: #fff; border: 1px solid var(--border); border-radius: 14px; padding: 14px 12px; position: relative; min-height: 190px; animation: telpop .45s var(--ease) both; animation-delay: var(--d); display: flex; flex-direction: column; }
.el-tl .s::before { content: ""; position: absolute; top: -24px; left: 50%; transform: translateX(-50%); width: 14px; height: 14px; border-radius: 50%; background: #0C4EA2; box-shadow: 0 0 0 4px #fff; }
.el-tl .s.now { border: 2px solid #F79321; background: #fff8ef; } .el-tl .s.now::before { background: #F79321; }
.el-tl .s .d { font-family: var(--mono); font-size: 10.5px; letter-spacing: .06em; text-transform: uppercase; color: #0C4EA2; }
.el-tl .s h4 { margin: 4px 0 6px; font-family: var(--disp); font-size: .98rem; line-height: 1.22; color: var(--ink); }
.el-tl .s p { margin: 0; font-size: .78rem; line-height: 1.42; color: var(--text); }
.el-who { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 14px; }
.el-who .w { background: #fff; border: 1px solid var(--border); border-radius: 16px; padding: 16px 18px; animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.el-who .w .k { font-family: var(--mono); font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; color: #0C4EA2; }
.el-who .w h4 { margin: 4px 0 8px; font-family: var(--disp); font-size: 1.15rem; color: var(--ink); }
.el-who .w ul { margin: 0; padding-left: 17px; } .el-who .w li { font-size: .84rem; line-height: 1.45; color: var(--text); margin-bottom: 4px; } .el-who .w li b { color: var(--ink); }
.el-must { margin-top: 14px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
.el-must .m { border-radius: 14px; padding: 12px 14px; background: #0b1437; color: #fff; animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.el-must .m .bad { font-size: .8rem; color: #ffb4a8; line-height: 1.4; } .el-must .m .good { font-size: .84rem; color: #fff; line-height: 1.4; margin-top: 6px; font-weight: 600; }
.el-must .m .bad::before { content: "✗ "; } .el-must .m .good::before { content: "✓ "; color: #7ee6ac; }
.el-tr { width: 100%; border-collapse: collapse; font-size: 12px; }
.el-tr th { text-align: left; font-family: var(--mono); font-size: 10px; letter-spacing: .06em; text-transform: uppercase; color: var(--muted); padding: 4px 6px; border-bottom: 1px solid var(--border); }
.el-tr td { padding: 7px 6px; border-bottom: 1px solid var(--border); color: var(--ink); }
.el-tr td small { color: var(--muted); }
.el-reel { display: grid; grid-template-columns: 220px 1fr; gap: 34px; align-items: start; }
.el-feed { display: grid; gap: 10px; }
.el-post { background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.14); border-radius: 14px; padding: 9px 14px; animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.el-post .h { display: flex; gap: 10px; align-items: center; }
.el-post .av { width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; font-weight: 700; font-size: 12px; color: #fff; background: #0C4EA2; flex: none; }
.el-post .av.o { background: #F79321; } .el-post .av.g { background: #2f8f5b; }
.el-post .nm { font-size: .86rem; color: #fff; font-weight: 600; } .el-post .nm small { display: block; font-weight: 400; color: rgba(255,255,255,.55); font-size: .74rem; }
.el-post p { margin: 8px 0 6px; font-size: .86rem; line-height: 1.45; color: rgba(255,255,255,.85); }
.el-post .rx { display: flex; gap: 14px; font-size: .76rem; color: rgba(255,255,255,.6); }
.el-post .q { margin-top: 6px; display: grid; gap: 5px; } .el-post .q span { font-size: .8rem; border-radius: 8px; padding: 6px 9px; background: rgba(255,255,255,.06); color: rgba(255,255,255,.8); } .el-post .q span.ok { background: rgba(61,190,123,.2); color: #b6f2cf; }
.el-st { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 12px; }
.el-st span { font-family: var(--mono); font-size: 10.5px; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; padding: 5px 9px; border-radius: 8px; background: rgba(61,190,123,.18); color: #1a8f52; }
.el-st span.cf { background: rgba(12,78,162,.12); color: #0C4EA2; } .el-st span.pi { background: rgba(247,147,33,.2); color: #9a5b00; }
.dark .el-st span, .darker .el-st span { color: #7ee6ac; } .dark .el-st span.cf, .darker .el-st span.cf { color: #9cc0ff; background: rgba(120,160,255,.16); } .dark .el-st span.pi, .darker .el-st span.pi { color: #ffc98a; }
.el-gen { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
.el-gen .g { background: #fff; border: 1px solid var(--border); border-radius: 16px; padding: 14px; animation: telpop .45s var(--ease) both; animation-delay: var(--d); display: flex; flex-direction: column; gap: 8px; }
.el-gen .g .k { font-family: var(--mono); font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; color: #0C4EA2; }
.el-gen .g h4 { margin: 0; font-family: var(--disp); font-size: 1.02rem; color: var(--ink); line-height: 1.25; }
.el-gen .g .box { background: var(--surface); border-radius: 10px; padding: 9px 10px; font-size: .78rem; line-height: 1.45; color: var(--text); flex: 1; }
.el-gen .g .box b { color: var(--ink); }
.el-gen .g .file { display: flex; gap: 8px; align-items: center; background: #fff; border: 1px dashed #b9c3d6; border-radius: 8px; padding: 6px 8px; margin-bottom: 6px; font-size: .76rem; }
.el-gen .g .file i { font-style: normal; font-family: var(--mono); font-size: 9.5px; font-weight: 700; color: #fff; background: #d9472b; border-radius: 4px; padding: 2px 5px; } .el-gen .g .file i.p { background: #F79321; }
.el-gen .g .ln { display: flex; justify-content: space-between; border-bottom: 1px solid var(--border); padding: 4px 0; font-size: .76rem; } .el-gen .g .ln:last-child { border: 0; }
.el-cal { display: grid; grid-template-columns: 52px repeat(5, 1fr); gap: 5px; font-size: 11px; }
.el-cal .hd { font-family: var(--mono); font-size: 10px; text-transform: uppercase; letter-spacing: .05em; color: var(--muted); text-align: center; padding-bottom: 4px; }
.el-cal .tm2 { font-family: var(--mono); font-size: 10px; color: var(--muted); padding-top: 4px; }
.el-cal .c { min-height: 46px; background: var(--surface); border-radius: 8px; }
.el-cal .ev { min-height: 46px; border-radius: 8px; padding: 5px 7px; color: #fff; line-height: 1.25; animation: telpop .4s var(--ease) both; animation-delay: var(--d); }
.el-cal .ev b { display: block; font-size: 11px; } .el-cal .ev small { font-size: 10px; opacity: .85; }
.el-cal .b { background: #0C4EA2; } .el-cal .o { background: #F79321; } .el-cal .g { background: #2f8f5b; } .el-cal .p { background: #7a4fc4; }
.el-leg { display: flex; gap: 12px; flex-wrap: wrap; font-size: 11px; color: var(--muted); margin-top: 8px; } .el-leg i { display: inline-block; width: 10px; height: 10px; border-radius: 3px; margin-right: 4px; vertical-align: -1px; }
.el-coach { display: grid; grid-template-columns: 1.05fr .95fr; gap: 18px; align-items: start; }
.el-chat { background: #0d1a3a; border: 1px solid rgba(255,255,255,.12); border-radius: 16px; overflow: hidden; }
.el-chat .top { display: flex; align-items: center; gap: 10px; padding: 10px 14px; background: rgba(255,255,255,.05); border-bottom: 1px solid rgba(255,255,255,.1); font-size: .8rem; color: rgba(255,255,255,.75); }
.el-chat .top b { color: #fff; } .el-chat .top .lv { margin-left: auto; font-family: var(--mono); font-size: 10px; color: #7ee6ac; }
.el-chat .msgs { padding: 12px 14px; display: grid; gap: 8px; }
.el-chat .m { max-width: 86%; padding: 8px 11px; border-radius: 12px; font-size: .84rem; line-height: 1.42; animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.el-chat .m small { display: block; font-family: var(--mono); font-size: 9.5px; letter-spacing: .05em; text-transform: uppercase; opacity: .65; margin-bottom: 2px; }
.el-chat .cu { background: rgba(255,255,255,.08); color: #fff; }
.el-chat .ad { background: #0C4EA2; color: #fff; justify-self: end; }
.el-chat .stop { background: rgba(217,71,43,.18); border: 1px solid rgba(217,71,43,.5); color: #ffd2c9; max-width: 100%; }
.el-chat .stop b { color: #fff; }
.el-score { background: #fff; border-radius: 16px; padding: 14px 16px; color: var(--ink); }
.el-score .tot { display: flex; align-items: baseline; gap: 10px; } .el-score .tot .nn { font-family: var(--disp); font-size: 2.4rem; font-weight: 800; color: #0C4EA2; } .el-score .tot span { font-size: .84rem; color: var(--muted); }
.el-score .tot em { font-style: normal; margin-left: auto; font-family: var(--mono); font-size: 10.5px; font-weight: 700; background: rgba(61,190,123,.18); color: #1a8f52; padding: 4px 8px; border-radius: 8px; }
.el-score .r { display: grid; grid-template-columns: 1fr 100px 42px; gap: 8px; align-items: center; font-size: 11.5px; padding: 3px 0; }
.el-score .r .b { height: 7px; border-radius: 4px; background: var(--surface); overflow: hidden; } .el-score .r .b i { display: block; height: 100%; background: #0C4EA2; animation: telgrow .8s var(--ease) both; transform-origin: left; }
.el-score .r b { text-align: right; }
.el-score .was { margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--border); font-size: .78rem; color: var(--text); line-height: 1.4; } .el-score .was b { color: #d9472b; }
.el-dash { display: grid; grid-template-columns: 1.2fr .8fr; gap: 16px; align-items: start; }
.el-brief { border-radius: 16px; padding: 16px 18px; background: linear-gradient(150deg, #0C4EA2, #0b1437); color: #fff; }
.el-brief .k { font-family: var(--mono); font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; color: #ffc98a; }
.el-brief p { margin: 8px 0 0; font-size: .88rem; line-height: 1.5; color: rgba(255,255,255,.88); } .el-brief p b { color: #fff; }
.el-brief .act { margin-top: 12px; display: grid; gap: 6px; } .el-brief .act span { font-size: .8rem; background: rgba(255,255,255,.1); border-radius: 8px; padding: 7px 10px; }
.el-brief .act span::before { content: "→ "; color: #F79321; font-weight: 700; }
.el-req { width: 100%; border-collapse: collapse; font-size: 12.5px; }
.el-req th { text-align: left; font-family: var(--mono); font-size: 10px; letter-spacing: .07em; text-transform: uppercase; color: var(--muted); padding: 5px 8px; border-bottom: 2px solid var(--border); }
.el-req td { padding: 6px 8px; border-bottom: 1px solid var(--border); color: var(--text); vertical-align: top; line-height: 1.35; }
.el-req td:first-child { color: var(--ink); font-weight: 600; width: 30%; }
.el-req td .s { font-family: var(--mono); font-size: 10px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; padding: 3px 7px; border-radius: 6px; white-space: nowrap; background: rgba(61,190,123,.18); color: #1a8f52; }
.el-req td .s.cf { background: rgba(12,78,162,.12); color: #0C4EA2; } .el-req td .s.pi { background: rgba(247,147,33,.2); color: #9a5b00; }
.el-req2 { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
.el-sec { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.el-sec .c { background: #fff; border: 1px solid var(--border); border-radius: 16px; padding: 14px 16px; animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.el-sec .c .ic { width: 34px; height: 34px; border-radius: 9px; background: rgba(12,78,162,.1); color: #0C4EA2; display: grid; place-items: center; margin-bottom: 8px; }
.el-sec .c .ic svg { width: 17px; height: 17px; stroke: currentColor; fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.el-sec .c h4 { margin: 0 0 4px; font-family: var(--disp); font-size: 1rem; color: var(--ink); } .el-sec .c p { margin: 0; font-size: .82rem; line-height: 1.45; color: var(--text); }
.el-plan { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
.el-plan .w { border-radius: 14px; padding: 13px 14px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.14); animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.el-plan .w .k { font-family: var(--mono); font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; color: #ffc98a; }
.el-plan .w h4 { margin: 4px 0 6px; font-family: var(--disp); font-size: 1rem; color: #fff; }
.el-plan .w p { margin: 0; font-size: .8rem; line-height: 1.45; color: rgba(255,255,255,.78); }
.el-asks { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 16px; }
.el-asks .a { border-radius: 14px; padding: 14px 16px; background: rgba(247,147,33,.1); border: 1px solid rgba(247,147,33,.45); animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.el-asks .a .k { font-family: var(--mono); font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; color: var(--yellow); }
.el-asks .a h4 { margin: 4px 0 0; font-family: var(--disp); font-size: 1.02rem; line-height: 1.3; color: #fff; }
.el-agents { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 10px; }
.el-agents .ag { background: #fff; border: 1px solid var(--border); border-radius: 14px; padding: 9px 14px; animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.el-agents .ag .k { font-family: var(--mono); font-size: 10px; letter-spacing: .08em; text-transform: uppercase; color: #0C4EA2; display: flex; justify-content: space-between; }
.el-agents .ag h4 { margin: 4px 0 4px; font-family: var(--disp); font-size: .98rem; color: var(--ink); } .el-agents .ag p { margin: 0; font-size: .8rem; line-height: 1.42; color: var(--text); }
.el-agents .ag .k em { font-style: normal; color: #1a8f52; } .el-agents .ag .k em.pi { color: #9a5b00; }
</style>`

/* ---------- 1 · Cover ---------- */
const cover: SlideDef = {
  id: 'el1', theme: 'darker', title: 'Opening',
  notes: n([
    '“Since July last year you have seen this in pieces: translated courses, the customer-delight module, the AI coach in June. Today I want to show it as one thing your team would run.”',
    '“Everything here is for two groups: your sales employees and the roughly 6,000 advisors and channel partners.”',
    'Press play on the reel if the room has sound. It is the Hindi need-based selling reel we made for Edelweiss this week.',
    '“At the end I will ask you for one zone to start with.”',
  ]),
  html: `${css}<div class="glow"></div>
  <div class="tel norail" style="padding-top:0;justify-content:center"><div class="el-cov">
    <div>
      <div class="el-brand">${LOGO}<span class="x">×</span><span class="gb">goBetter</span></div>
      <h1>Train your sales team and advisors <em>in their own language, on their phone.</em></h1>
      <p class="lead">Courses, reels, live classes and an AI coach that plays the customer, in one app with your name on it. Your training team sees who is ready to sell, by zone and branch.</p>
      <div class="el-agenda">
        ${[['01', 'Who learns, and what they must get right'], ['02', 'One course, many languages'], ['03', 'Reels and a feed they open'], ['04', 'AI-drafted courses'], ['05', 'Live classes, as you asked'], ['06', 'AI coach and agents'], ['07', 'Your weekly view'], ['08', 'Your February list'], ['09', 'A 30-day start']].map(([k, t], i) => `<span style="--d:${0.15 + i * 0.05}s"><b>${k}</b>${t}</span>`).join('')}
      </div>
    </div>
    <div>
      <div class="el-phone"><video src="${A}reel-need-based-hi.mp4" poster="${A}reel-need-based-hi.jpg" autoplay muted loop playsinline controls></video></div>
      <div class="el-cap">Made for Edelweiss Life · Hindi reel on need-based selling</div>
    </div>
  </div></div>`,
}

/* ---------- 2 · Where we left off ---------- */
const story: SlideDef = {
  ...plainSlide('el2', 'light', 'Where we left off',
    'What we have built with your team since July 2025',
    'You have tested this in parts for a year. <em>Today we put it together.</em>',
    `<div>
      <div class="el-tl">
        ${[
          ['Jul 2025', 'Test logins', 'Your training team on the app with sample courses.'],
          ['Sep 2025', 'Customer-delight module', 'Six short videos on trust, de-escalation and need-based selling, written with you.'],
          ['Sep 2025', 'Three courses translated', 'Guaranteed Income STAR in English, Hindi, Marathi and Kannada, with a proctored test.'],
          ['Dec 2025', 'Your LMS checklist', 'Languages, reports, bulk attendance, certificates, answered item by item.'],
          ['Feb 2026', 'Your feature list', 'Calendar, bulk events, back-dated edits, proctoring, WhatsApp, data masking.'],
          ['Jun 2026', 'AI Sales Coach', 'Role-play on your products in 12 Indian languages, scored after each session.'],
          ['Dec 2026', 'Hindi reels', 'Six scripts on grievance prevention; the first reel is on the cover.'],
        ].map(([d, h, p], i) => `<div class="s${i === 6 ? ' now' : ''}" style="--d:${0.1 + i * 0.07}s"><div class="d">${d}</div><h4>${h}</h4><p>${p}</p></div>`).join('')}
      </div>
      <div class="foot" style="margin-top:14px">Every item on your December and February lists has a status on slide 10.</div>
    </div>`),
  notes: n([
    '“You have seen most of this already. The difference today is that it is one plan, not separate demos.”',
    'If Manpreet asks what changed since June: the reels, AI course creation and the coach on your own products.',
  ]),
}

/* ---------- 3 · Who learns ---------- */
const who: SlideDef = {
  ...plainSlide('el3', 'light', 'Who learns',
    'Who learns',
    'Your people sell in Hindi, Marathi and Tamil, <em>and they learn between customer meetings.</em>',
    `<div>
      <div class="el-who">
        <div class="w" style="--d:.1s"><div class="k">Sales employees</div><h4>Branch and agency teams</h4><ul>
          <li><b>Field first.</b> Most of the day with customers, learning on the phone.</li>
          <li><b>New joiners</b> need product and process in the first 30 days.</li>
          <li><b>Managers</b> need to see who is ready, not just who logged in.</li></ul></div>
        <div class="w" style="--d:.2s"><div class="k">About 6,000 advisors and partners</div><h4>Not on your payroll</h4><ul>
          <li><b>No company email</b>, so they sign in with a mobile OTP.</li>
          <li><b>Phone numbers masked</b> on every screen, as you asked.</li>
          <li><b>Their own language</b>, chosen in the app.</li></ul></div>
        <div class="w" style="--d:.3s"><div class="k">Your training team</div><h4>Content, classes, governance</h4><ul>
          <li><b>Make content faster</b> from brochures and decks you already have.</li>
          <li><b>Run live classes</b> by zone with attendance and feedback.</li>
          <li><b>Prove training</b> for audits, with history kept.</li></ul></div>
      </div>
      <div class="el-must">
        ${[
          ['Names a plan before asking a single question', 'Asks about family, goals and budget first'],
          ['“It is just like an FD, your money doubles”', 'Explains guaranteed and non-guaranteed benefits plainly'],
          ['Disappears after the policy is issued', 'Calls in the first month, before the first renewal'],
          ['Argues with an upset customer', 'Listens, acknowledges, then solves'],
        ].map(([b, g], i) => `<div class="m" style="--d:${0.35 + i * 0.07}s"><div class="bad">${b}</div><div class="good">${g}</div></div>`).join('')}
      </div>
      <div class="foot" style="margin-top:10px">The habits your team linked to grievances in September; each gets a reel, a coach scenario and a live class. IRDAI’s September 2026 consultation paper also proposes commission clawback for mis-selling (a proposal, not yet a rule).</div>
    </div>`),
  notes: n([
    '“Your goal from our first content call was grievance prevention: stop the complaint before it starts. These four habits are where it starts.”',
    '“Everything that follows is aimed at those four, in the language the advisor actually speaks to the customer.”',
  ]),
}

/* ---------- 4 · Languages ---------- */
const LANGS: [string, string, string, 'g' | 'b' | 'y'][] = [
  ['English', 'Source', 'Published', 'g'], ['हिन्दी Hindi', 'AI · female · friendly', 'Published', 'g'], ['मराठी Marathi', 'AI · female · friendly', 'Published', 'g'],
  ['ગુજરાતી Gujarati', 'AI · male · formal', 'In review', 'b'], ['தமிழ் Tamil', 'AI · female · friendly', 'In review', 'b'], ['বাংলা Bengali', 'AI · male · friendly', 'AI draft', 'y'], ['ಕನ್ನಡ Kannada', 'Manual · your trainer', 'AI draft', 'y'],
]
const langs = problemSlide({
  id: 'el4', theme: 'dark', title: 'Languages', demo: 'Live · AI translation',
  kick: 'One course, many languages',
  h2: 'Write a course once. <em>Each advisor opens it in their own language.</em>',
  qLabel: 'You asked for',
  quote: 'Content in the languages your advisors speak, including the videos, without making every course again for each language.',
  changes: [
    { ic: icons.lang, b: 'Translate in minutes.', t: 'Video, PDF or slides into Hindi, Marathi, Tamil, Gujarati, Bengali and more, with an AI voice you choose.' },
    { ic: icons.check, b: 'Your trainer checks first.', t: 'Each language is reviewed and published on its own, so product terms stay correct.' },
    { ic: icons.users, b: 'The advisor picks.', t: 'Language is chosen in the app; quizzes and certificates follow it.' },
  ],
  proof: { n: '4', p: 'languages for Guaranteed Income STAR, translated for your team in September 2025 with a proctored test.' },
  vis: `<div class="tm">
    ${bar('skillBetter · Translations · Need-based selling · 6 lessons, 10 questions', 'Sample data')}
    <div class="tm-body">
      <table class="el-tr"><thead><tr><th>Language</th><th>Voice and tone</th><th>Status</th></tr></thead><tbody>
        ${LANGS.map(([l, v, s, t]) => `<tr><td>${l}</td><td><small>${v}</small></td><td><span class="chip ${t}">${s}</span></td></tr>`).join('')}
      </tbody></table>
      <div class="note"><b>One course record.</b> Completion, scores and certificates roll up across all languages in your reports.</div>
    </div>
  </div>`,
  foot: 'Translation runs in AI or manual mode per language. The list of supported languages is confirmed in setup.',
})
;(langs as SlideDef).notes = n([
  '“This is the lever for your advisor base. Your trainers write in English once; Pune gets Marathi, Ahmedabad gets Gujarati.”',
  '“Nothing goes live until your trainer has read it. Product terms are where a bad translation hurts.”',
  'If asked: the June coach demo ran in 12 Indian languages; the translation engine covers more. Do not quote a number beyond what is on the slide.',
])

/* ---------- 5 · Reels and feed ---------- */
const reels: SlideDef = {
  ...plainSlide('el5', 'darker', 'Reels and feed',
    'Reels and an engagement feed · Live',
    'A minute-long reel with one question at the end. <em>This one we made for you, in Hindi.</em>',
    `<div class="el-reel">
      <div>
        <div class="el-phone" style="width:205px"><video src="${A}reel-need-based-hi.mp4" poster="${A}reel-need-based-hi.jpg" muted loop playsinline controls preload="none"></video><span class="tag">72 sec · Hindi</span></div>
      </div>
      <div>
        <div class="el-feed">
          <div class="el-post" style="--d:.1s"><div class="h"><span class="av o">M</span><div class="nm">Branch manager, Pune <small>posted to West zone · 2 h</small></div></div>
            <p>Is hafte ka reel: “Sabse accha plan kaunsa hai?” Plan se pehle teen sawaal. Shukravaar tak sab dekh lo.</p><div class="rx"><span>♥ 214</span><span>💬 38</span><span>↗ 61 shares</span></div></div>
          <div class="el-post" style="--d:.2s"><div class="h"><span class="av">?</span><div class="nm">Question at the end of the reel <small>one tap</small></div></div>
            <div class="q"><span>A) Sabse zyada bikne wala plan batao</span><span class="ok">B) Pehle unki zaroorat ke sawaal poocho ✓</span><span>C) Brochure de do</span></div></div>
          <div class="el-post" style="--d:.3s"><div class="h"><span class="av g">★</span><div class="nm">Leaderboard · West zone <small>this week</small></div></div>
            <p style="margin-bottom:0">Reels watched and courses done earn coins. Advisors see where they stand in their branch.</p></div>
        </div>
        <div class="el-st"><span>Reels feed · Live</span><span>Like, comment, share · Live</span><span>Coins and leaderboard · Live</span><span class="pi">Question inside the app reel · Pilot</span><span class="cf">Six Hindi scripts · written for you</span></div>
      </div>
    </div>`),
  notes: n([
    'Play the reel with sound if you can. Stop after the first 20 seconds if time is short.',
    '“Your team asked us for a hook, a real situation, little text and characters that do not look like cartoons. This is that brief.”',
    '“Managers post into the feed. Advisors like, comment and share. Points add up to a branch leaderboard.”',
    'Reels 2 to 6 cover “FD jaisa” claims, the first call after issuance, angry customers, honest proposal forms and claims. Product names and numbers come only from your compliance team.',
  ]),
}

/* ---------- 6 · AI course creation ---------- */
const aiCourse: SlideDef = {
  ...plainSlide('el6', 'light', 'AI course creation',
    'AI course creation · Pilot',
    'Describe the course or paste your brochure text. <em>Get lessons and a quiz to review the same day.</em>',
    `<div>
      <div class="el-gen">
        <div class="g" style="--d:.1s"><div class="k">1 · Brief</div><h4>Topic, audience, language</h4><div class="box">
          <b>Topic:</b> explaining guaranteed and non-guaranteed benefits<br/><b>Audience:</b> new advisors, first 30 days<br/><b>Language:</b> Hindi<br/><b>Source:</b> text from your approved brochure. Only approved material goes in.</div></div>
        <div class="g" style="--d:.2s"><div class="k">2 · AI drafts</div><h4>Lessons, quiz, script</h4><div class="box">
          <div class="ln"><span>Lessons</span><b>6</b></div><div class="ln"><span>Quiz questions</span><b>12</b></div><div class="ln"><span>Module script</span><b>1</b></div><div class="ln"><span>Banner and images</span><b>4</b></div></div></div>
        <div class="g" style="--d:.3s"><div class="k">3 · Your trainer edits</div><h4>Nothing publishes on its own</h4><div class="box">
          Change any line, swap a question, add your own example. <b>Guaranteed and non-guaranteed wording</b> is checked against the brochure before approval.</div></div>
        <div class="g" style="--d:.4s"><div class="k">4 · Publish</div><h4>Translate and assign</h4><div class="box">
          Into your languages, then into a playlist: <b>new advisor, first 30 days</b> or <b>product launch, West zone</b>. Due dates and reminders set once.</div></div>
      </div>
      <div class="el-st"><span>Courses and playlists · Live</span><span>Translation · Live</span><span class="pi">AI course drafting · Pilot on your content</span></div>
      <div class="foot" style="margin-top:8px">Reel videos are produced separately from the script; we quote production per minute in the commercial proposal.</div>
    </div>`),
  notes: n([
    '“You told us a 10-minute video at the old prices was hard to justify for every product. This is how the cost per course comes down: your trainers start from a draft, not a blank page.”',
    '“Compliance stays in charge. Only approved documents go in and a person approves what comes out.”',
    'AI drafting was shown in June as in testing; today it drafts from a written brief and pasted text. Do not promise PDF or PPT upload. Production pricing is in the order form, not here.',
  ]),
}

/* ---------- 7 · Live classes ---------- */
const EV = (cls: string, t: string, s: string, d: number) => `<div class="ev ${cls}" style="--d:${d}s"><b>${t}</b><small>${s}</small></div>`
const live = problemSlide({
  id: 'el7', theme: 'light', title: 'Live classes', demo: 'Live · approvals we build',
  kick: 'Live classes and governance',
  h2: 'Plan a month of classes in one upload. <em>Attendance and feedback come back to the same record.</em>',
  qLabel: 'Your February list',
  quote: 'A colour-coded calendar, bulk event creation, attendance upload, back-dated entries with an audit trail, approval before a session goes live, and feedback from each participant.',
  changes: [
    { ic: icons.clock, b: 'Bulk create from your sheet.', t: 'Your ILT sheet becomes a month of sessions by zone, trainer and topic, each with a Teams link or our own video room.' },
    { ic: icons.check, b: 'Approve, then publish.', t: 'We build approval before invites go out, and back-dated sessions with a reason and a log, in the first 30 days.' },
    { ic: icons.users, b: 'Attendance and feedback.', t: 'Trainers mark attendance in the app, all at once if they like; each participant answers a feedback form on their phone.' },
  ],
  proof: { n: '1', p: 'record per person: classes, courses, reels and coach scores together, for audits and for managers.' },
  vis: `<div class="tm">
    ${bar('skillBetter · Live classes · December, week 2 · West zone', 'Sample data')}
    <div class="tm-body">
      <div class="el-cal">
        <div></div>${['Mon 7', 'Tue 8', 'Wed 9', 'Thu 10', 'Fri 11'].map((d) => `<div class="hd">${d}</div>`).join('')}
        <div class="tm2">10:00</div>${EV('b', 'Induction · batch 12', 'Pune · in person', 0.1)}<div class="c"></div>${EV('b', 'Induction · batch 12', 'Day 2', 0.15)}<div class="c"></div>${EV('p', 'Product refresh', 'Teams · Hindi', 0.2)}
        <div class="tm2">12:00</div><div class="c"></div>${EV('o', 'Need-based selling', 'Nashik branch', 0.25)}<div class="c"></div>${EV('o', 'Need-based selling', 'Nagpur branch', 0.3)}<div class="c"></div>
        <div class="tm2">16:00</div>${EV('g', 'First-renewal calls', 'Teams · Marathi', 0.35)}<div class="c"></div>${EV('g', 'Handling an upset customer', 'Teams · Hindi', 0.4)}<div class="c"></div>${EV('b', 'Branch huddle', 'Back-dated · logged', 0.45)}
      </div>
      <div class="el-leg"><span><i style="background:#0C4EA2"></i>Induction</span><span><i style="background:#F79321"></i>Selling skills</span><span><i style="background:#2f8f5b"></i>Customer care</span><span><i style="background:#7a4fc4"></i>Product</span></div>
      <div class="tm-rows" style="margin-top:8px">
        ${row('Need-based selling · Nashik · 24 invited', '21 attended · feedback 4.4 of 5 · 2 asked for a repeat', 'Closed', 'g')}
        ${row('Branch huddle · Fri 11 · created on Mon 14', 'Back-dated by the zonal trainer · reason recorded · approved', 'Month one', 'y')}
      </div>
    </div>
  </div>`,
  foot: 'Calendar, bulk creation, attendance in the app and feedback are live. Approval, back-dated entries and attendance upload are built for you in the first 30 days.',
})
;(live as SlideDef).notes = n([
  '“This is your February list, on one screen.” Walk the colours, then the back-dated row.',
  '“Kajol, your ILT template from December is the upload format. We load it as-is.”',
  'Approval and back-dated entries are new builds for Edelweiss (we offered 15 to 30 days in February). Promise one approver level until product confirms more.',
])

/* ---------- 8 · AI coach ---------- */
const SC: [string, number, number][] = [['Opening and permission', 9, 10], ['Discovery', 17, 20], ['Need and plan fit', 16, 20], ['Explaining trade-offs', 12, 15], ['Compliance', 19, 20], ['Objections', 8, 10], ['Next step', 5, 5]]
const coach: SlideDef = {
  ...plainSlide('el8', 'dark', 'AI Sales Coach',
    'AI Sales Coach · shown to your team in June',
    'Advisors practise on an AI customer <em>before they practise on a real one.</em>',
    `<div>
      <div class="el-coach">
        <div class="el-chat">
          <div class="top"><b>Customer: Sharma ji, 45, kirana shop</b> · wants safe savings for his daughter <span class="lv">● Voice · Hindi</span></div>
          <div class="msgs">
            <div class="m cu" style="--d:.1s"><small>Customer</small>Mujhe aisa plan chahiye jisme paisa safe rahe. Kya milega?</div>
            <div class="m ad" style="--d:.25s"><small>Advisor · first try</small>Sir, bilkul FD jaisa hai. Paisa pakka double ho jayega.</div>
            <div class="m stop" style="--d:.4s"><small>Coach stops the role-play</small><b>Returns promised beyond the policy terms.</b> Score capped at 49. Try again: ask about his needs first, then explain what is guaranteed and what is not.</div>
            <div class="m ad" style="--d:.55s"><small>Advisor · second try</small>Sharma ji, plan se pehle teen sawaal. Beti ki padhai kab hai, aur har mahine aaraam se kitna bacha sakte hain?</div>
          </div>
        </div>
        <div>
          <div class="el-score">
            <div class="tot"><span class="nn">86</span><span>of 100 · second try</span><em>Ready to sell</em></div>
            ${SC.map(([k, v, m], i) => `<div class="r"><span>${k}</span><span class="b"><i style="width:${(v / m) * 100}%;animation-delay:${0.3 + i * 0.07}s"></i></span><b>${v}/${m}</b></div>`).join('')}
            <div class="was">First try: <b>capped at 49</b> for promising guaranteed returns. The manager sees both attempts.</div>
          </div>
          <div class="el-st"><span>12 Indian languages</span><span>Scores each session</span><span class="cf">Scenarios from your brochures</span></div>
        </div>
      </div>
      <div class="foot" style="margin-top:10px;color:rgba(255,255,255,.6)">A voice AI coach and assistant is live in IFFCO Tokio’s goBetter app for their sales teams. The scorecard follows the 100-point rubric we set up on your products in June.</div>
    </div>`),
  notes: n([
    '“This is the coach you saw in June, now with the scorecard. The important moment is the stop: the coach will not let an advisor promise returns.”',
    '“Hard stops: promising returns, hiding risk or lock-in, false urgency, asking a customer to hide health details. Any of those caps the score at 49.”',
    'Offer to run it live in Hindi or Marathi with someone in the room playing the advisor.',
    'IFFCO Tokio: say a voice coach and assistant is live in their app. Do not quote 30,000 or claim role-play scoring at their scale. Do not show their screens.',
  ]),
}

/* ---------- 9 · Weekly view + agents ---------- */
const dash: SlideDef = {
  ...plainSlide('el9', 'light', 'Your weekly view',
    'For the sales training head',
    'Every Monday: who is ready to sell, who is at risk, <em>and what has already been assigned.</em>',
    `<div>
      <div class="el-dash">
        <div class="tm">
          ${bar('skillBetter · Sales training · West zone · week of 7 Dec', 'Sample data')}
          <div class="tm-body">
            <div class="tm-kpis" style="margin-top:0;grid-template-columns:repeat(4,1fr)">
              <div><div class="n">1,184</div><div class="l">Active this week</div></div>
              <div><div class="n">82%</div><div class="l">Mandatory done</div></div>
              <div><div class="n">74</div><div class="l">Avg coach score</div></div>
              <div><div class="n" style="color:#d9472b">19</div><div class="l">Capped on compliance</div></div>
            </div>
            <div class="tm-rows" style="margin-top:10px">
              ${row('Pune branch · 212 advisors', 'Coach avg 79 · 3 capped · induction batch 12 on track', 'On track', 'g')}
              ${row('Nashik branch · 146 advisors', 'Coach avg 68 · 9 capped, mostly “guaranteed returns”', 'Act now', 'r')}
              ${row('Nagpur branch · 131 advisors', 'Mandatory 64% · 40 not opened the app in 14 days', 'Nudged', 'y')}
            </div>
          </div>
        </div>
        <div class="el-brief">
          <div class="k">AI summary for the zonal trainer · Pilot</div>
          <p><b>Nashik needs attention.</b> 9 advisors were capped for promising returns this week. Most had not watched the “FD jaisa mat bolna” reel.</p>
          <div class="act"><span>Reel assigned to all 9, due Wednesday</span><span>Repeat coach session after the reel</span><span>Thursday live class added for Nashik</span></div>
        </div>
      </div>
      <div class="el-agents">
        <div class="ag" style="--d:.2s"><div class="k">Product answers <em>Live</em></div><h4>Ask in Hindi, answered from your brochures</h4><p>Advisors ask before a meeting; each answer links to the page it came from.</p></div>
        <div class="ag" style="--d:.3s"><div class="k">New advisor agent <em class="pi">Pilot</em></div><h4>The first 30 days, one nudge at a time</h4><p>Reminds, assigns the next lesson and tells the manager who is stuck.</p></div>
        <div class="ag" style="--d:.4s"><div class="k">Weak-skill assignment <em class="pi">Pilot</em></div><h4>Low coach score in, the right reel out</h4><p>A low score on objections assigns the objection reel and a repeat session.</p></div>
      </div>
    </div>`),
  notes: n([
    '“This is the page a sales training head opens on Monday. Not logins: who is ready to sell and who is at risk.”',
    '“The AI writes the summary and suggests the actions. Your trainer decides.”',
    'Dashboards by department, category and location are live (embedded analytics). The product-answers bot was switched on in your demo tenant in January. The AI summary, new-advisor agent and weak-skill assignment are set up for the pilot zone.',
  ]),
}

/* ---------- 10 · February list ---------- */
type Req = [string, string, 'Live' | 'We build']
const REQ_L: Req[] = [
  ['Live-class calendar, colour-coded', 'By type, zone or trainer', 'Live'],
  ['Bulk event creation', 'Excel templates for online and in-person', 'Live'],
  ['Attendance, select-all', 'Trainer marks in the app; in-person too', 'Live'],
  ['Attendance upload from Excel', 'Your ILT sheet format', 'We build'],
  ['Back-dated events with audit', 'Role-based right, reason and log', 'We build'],
  ['Approval before a session goes live', 'Approver set per zone', 'We build'],
  ['Feedback from each participant', 'Form on the phone, report per session', 'Live'],
  ['Proctored assessments', 'Face detection, strikes, auto-stop', 'Live'],
]
const REQ_R: Req[] = [
  ['Excel uploads', 'Users and live classes', 'Live'],
  ['Retry limits and certificates', 'Set per assessment', 'Live'],
  ['Languages and auto-translation', 'Learner picks; trainer reviews', 'Live'],
  ['Partner phone numbers masked', 'Encrypted and masked on screen', 'Live'],
  ['WhatsApp notifications with controls', 'Which events send, to whom', 'Live'],
  ['Reports and HRMS user sync', 'Dashboards by zone; users kept in sync', 'Live'],
  ['WhatsApp lessons for partners', 'After the pilot, priced by message volume', 'We build'],
]
const tbl = (rows: Req[]) => `<table class="el-req"><thead><tr><th>You asked for</th><th>How it works</th><th>Status</th></tr></thead><tbody>
  ${rows.map(([a, b, s]) => `<tr><td>${a}</td><td>${b}</td><td><span class="s${s === 'We build' ? ' pi' : ''}">${s}</span></td></tr>`).join('')}</tbody></table>`
const reqs: SlideDef = {
  ...plainSlide('el10', 'light', 'Your February list',
    'Your list from December and February, item by item',
    'Eleven of fifteen are live today. <em>We build three more in the first 30 days.</em>',
    `<div><div class="el-req2">${tbl(REQ_L)}${tbl(REQ_R)}</div>
      <div class="foot" style="margin-top:10px">Live: in the product today. We build: new for Edelweiss. Attendance upload, back-dated events and approvals in the first 30 days; WhatsApp lessons after the pilot.</div></div>`),
  notes: n([
    '“Kajol, this is your list. Fifteen items. Eleven are in the product today.”',
    '“Attendance upload, back-dated events and approvals we build in the first month; we offered that in February. WhatsApp lessons for partners come after the pilot, because message costs depend on volume.”',
    'WhatsApp costs: allowance tied to user count, overage per message; details in the commercial proposal.',
  ]),
}

/* ---------- 11 · Data and IT ---------- */
const sec: SlideDef = {
  ...plainSlide('el11', 'light', 'Data and IT',
    'For your IT, compliance and DPDP teams',
    'Advisor data stays in India, encrypted and masked. <em>Your documents train only your agents.</em>',
    `<div>
      <div class="el-sec">
        ${[
          [icons.shield, 'Hosted in Mumbai', 'AWS, India region. Encrypted in transit and at rest; personal fields encrypted again inside the application.'],
          [icons.lock, 'Masked by default', 'Partner phone numbers and other personal fields are masked on screen. Roles decide who sees what.'],
          [icons.check, 'Certified and audited', 'ISO 27001:2022 and SOC 2 Type II. Annual external penetration test by a CERT-In empanelled auditor.'],
          [icons.book, 'DPDP readiness', 'Independent DPDP assessment, May 2026: satisfactory on 53 controls. You are the Data Fiduciary; we are the processor under a DPA.'],
          [icons.bot, 'Your content stays yours', 'Brochures and decks you upload are used only for your courses and agents. They are not shared with other clients.'],
          [icons.users, 'Sign-in that fits', 'Mobile OTP for advisors without a company email; email OTP or SSO for employees. Audit logs kept for at least a year.'],
        ].map(([ic, h, p], i) => `<div class="c" style="--d:${0.1 + i * 0.06}s"><div class="ic">${svg(ic)}</div><h4>${h}</h4><p>${p}</p></div>`).join('')}
      </div>
      <div class="foot" style="margin-top:10px">Our security pack (certificates, DPDP assessment summary, data processing agreement) goes to your IT team on request.</div>
    </div>`),
  notes: n([
    '“DPDP and masking were non-negotiable for you in February. This is how we meet it.”',
    'Never say “DPDP certified”. Say “independent DPDP assessment, satisfactory”. SOC 2 period ended Apr 2026; if asked, offer the bridge letter.',
  ]),
}

/* ---------- 12 · How we start ---------- */
const close: SlideDef = {
  ...plainSlide('el12', 'darker', 'How we start',
    'How we start',
    'One zone, thirty days, <em>and your own content on it from week one.</em>',
    `<div>
      <div class="el-plan">
        ${[
          ['Week 1', 'Load what you have', 'Users from Excel, your existing videos and courses, your ILT calendar, your logo and colours. Languages switched on.'],
          ['Week 2', 'Build from your brochures', 'Three product courses drafted with AI and approved by your trainers. Hindi reels 1 to 3 published.'],
          ['Week 3', 'Coach and classes', 'AI coach on three products for the zone. Live classes on the calendar, attendance and feedback flowing.'],
          ['Week 4', 'Review with you', 'Completion, coach scores, compliance stops and feedback by branch. You decide on the next zones.'],
        ].map(([k, h, p], i) => `<div class="w" style="--d:${0.1 + i * 0.07}s"><div class="k">${k}</div><h4>${h}</h4><p>${p}</p></div>`).join('')}
      </div>
      <div class="el-asks">
        <div class="a" style="--d:.4s"><div class="k">Ask 1</div><h4>Which zone should we start with, and who owns it on your side?</h4></div>
        <div class="a" style="--d:.47s"><div class="k">Ask 2</div><h4>Can you send three approved brochures and your current course list this week?</h4></div>
        <div class="a" style="--d:.54s"><div class="k">Ask 3</div><h4>Who in compliance should approve AI-made content before it goes live?</h4></div>
      </div>
      <p style="margin:14px 2px 0;font-size:.82rem;color:rgba(255,255,255,.65)">Commercials follow in a separate proposal once the zone is agreed. · Anuj Saxena, Director, Product · anuj.saxena@betterplace.co.in</p>
    </div>`, { glow: true }),
  notes: n([
    'Ask the three questions directly, then stop and write down the answers.',
    '“We offered in February to load your existing videos and history. We can start that this week.”',
    'Price, if asked: per user per month for the platform, AI coach and production quoted separately; the proposal follows once the zone is agreed.',
  ]),
}

export const edelweissSlides: SlideDef[] = [cover, story, who, langs, reels, aiCourse, live, coach, dash, reqs, sec, close]
