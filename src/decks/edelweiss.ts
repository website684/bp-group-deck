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
const P = A + 'app/'
const ph = (src: string, cp: string, d = 0.1, w = 190, bd = '') => `<div class="el-ph" style="--d:${d}s;--w:${w}px"><div class="fr">${bd ? `<span class="bd">${bd}</span>` : ''}<img src="${P}${src}.jpg" alt="${cp}" loading="lazy"/></div><div class="cp">${cp}</div></div>`
const ft = (name: string, status = 'Live', icon = '') => `<span class="el-ft">${icon ? `<em>${icon}</em>` : ''}${name}</span>${status ? `<span class="el-fs ${status === 'Live' ? 'lv' : status === 'Pilot' ? 'pi' : 'cx'}">${status}</span>` : ''}`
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
.el-ph { display: flex; flex-direction: column; align-items: center; gap: 8px; animation: telpop .5s var(--ease) both; animation-delay: var(--d); }
.el-ph .fr { width: var(--w, 190px); border-radius: 26px; border: 7px solid #0b1030; background: #0b1030; overflow: hidden; box-shadow: 0 26px 50px -22px rgba(11,20,55,.55); position: relative; }
.el-ph .fr img { display: block; width: 100%; aspect-ratio: 644 / 1394; object-fit: cover; object-position: top; }
.el-ph .fr .bd { position: absolute; top: 8px; right: 8px; background: #F79321; color: #fff; font-family: var(--mono); font-size: 10px; font-weight: 700; padding: 3px 7px; border-radius: 999px; }
.el-ph .cp { font-size: .78rem; line-height: 1.35; color: var(--text); text-align: center; max-width: var(--w, 190px); }
.dark .el-ph .cp, .darker .el-ph .cp { color: rgba(255,255,255,.75); }
.el-row { display: flex; gap: 22px; justify-content: center; align-items: flex-start; }
.el-two { display: grid; grid-template-columns: .85fr 1.15fr; gap: 30px; align-items: start; }
.el-pts { display: grid; gap: 9px; }
.el-pts .p { display: grid; grid-template-columns: 26px 1fr; gap: 10px; background: #fff; border: 1px solid var(--border); border-radius: 12px; padding: 10px 13px; animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.el-pts .p i { font-style: normal; font-family: var(--disp); font-weight: 800; color: #F79321; font-size: 1.05rem; }
.el-pts .p b { display: block; font-size: .9rem; color: var(--ink); } .el-pts .p span { font-size: .8rem; line-height: 1.4; color: var(--text); }
.dark .el-pts .p, .darker .el-pts .p { background: rgba(255,255,255,.06); border-color: rgba(255,255,255,.14); }
.dark .el-pts .p b, .darker .el-pts .p b { color: #fff; } .dark .el-pts .p span, .darker .el-pts .p span { color: rgba(255,255,255,.75); }
.el-ctx { display: grid; grid-template-columns: 1.3fr .7fr; gap: 26px; align-items: start; }
.el-prob { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.el-prob .c { background: #fff; border: 1px solid var(--border); border-left: 4px solid #F79321; border-radius: 12px; padding: 11px 14px; animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.el-prob .c .k { font-family: var(--mono); font-size: 10px; letter-spacing: .08em; text-transform: uppercase; color: #0C4EA2; }
.el-prob .c h4 { margin: 3px 0 3px; font-family: var(--disp); font-size: .98rem; color: var(--ink); line-height: 1.25; } .el-prob .c p { margin: 0; font-size: .78rem; line-height: 1.4; color: var(--text); }
.el-mini { border-radius: 16px; background: #0b1437; color: #fff; padding: 14px 16px; }
.el-mini .k { font-family: var(--mono); font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; color: #ffc98a; margin-bottom: 6px; }
.el-mini .r { display: grid; grid-template-columns: 62px 1fr; gap: 8px; padding: 6px 0; border-top: 1px solid rgba(255,255,255,.12); font-size: .78rem; line-height: 1.35; color: rgba(255,255,255,.82); }
.el-mini .r:first-of-type { border-top: 0; } .el-mini .r b { font-family: var(--mono); font-size: 10.5px; color: #9cc0ff; font-weight: 700; }
.el-mini .r.now b { color: #F79321; }
.el-admin { border-radius: 12px; overflow: hidden; border: 1px solid var(--border); box-shadow: 0 18px 40px -24px rgba(11,20,55,.5); background: #fff; }
.el-admin img { display: block; width: 100%; }
.tel .kick:has(.el-ft) { letter-spacing: 0; text-transform: none; gap: 10px; }
.tel .kick:has(.el-ft)::before { display: none; }
.el-ft { display: inline-flex; align-items: center; gap: 8px; font-family: var(--disp); font-weight: 700; font-size: 15px; letter-spacing: 0; text-transform: none; color: #fff; background: #0C4EA2; border-radius: 999px; padding: 6px 14px 6px 8px; box-shadow: 0 8px 18px -10px rgba(12,78,162,.7); }
.el-ft em { font-style: normal; width: 22px; height: 22px; border-radius: 50%; background: #F79321; color: #fff; display: grid; place-items: center; font-size: 12px; }
.dark .el-ft, .darker .el-ft { background: #F79321; color: #0b1437; } .dark .el-ft em, .darker .el-ft em { background: #0b1437; color: #F79321; }
.el-fs { font-family: var(--mono); font-size: 10.5px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; padding: 5px 9px; border-radius: 8px; }
.el-fs.lv { background: rgba(61,190,123,.18); color: #1a8f52; } .el-fs.pi { background: rgba(247,147,33,.2); color: #9a5b00; } .el-fs.cx { background: rgba(12,78,162,.1); color: #0C4EA2; }
.dark .el-fs.lv, .darker .el-fs.lv { color: #7ee6ac; } .dark .el-fs.pi, .darker .el-fs.pi { color: #ffc98a; } .dark .el-fs.cx, .darker .el-fs.cx { color: #9cc0ff; background: rgba(120,160,255,.16); }
.el-lc { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.el-lc .c { background: #fff; border: 1px solid var(--border); border-radius: 14px; padding: 12px 14px; animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.el-lc .c .k { display: flex; justify-content: space-between; align-items: center; font-family: var(--mono); font-size: 10px; letter-spacing: .08em; text-transform: uppercase; color: #0C4EA2; }
.el-lc .c .k span { color: #1a8f52; background: rgba(61,190,123,.16); border-radius: 6px; padding: 2px 6px; } .el-lc .c .k span.pi { color: #9a5b00; background: rgba(247,147,33,.2); }
.el-lc .c h4 { margin: 4px 0 6px; font-family: var(--disp); font-size: 1rem; color: var(--ink); }
.el-lc .c ul { margin: 0; padding-left: 16px; } .el-lc .c li { font-size: .78rem; line-height: 1.42; color: var(--text); margin-bottom: 3px; }
.el-an { display: grid; grid-template-columns: 1fr 1.2fr; gap: 12px; margin-top: 12px; }
.el-bars { display: grid; gap: 6px; }
.el-bars .b { display: grid; grid-template-columns: 70px 1fr 40px; gap: 8px; align-items: center; font-size: 11.5px; color: var(--ink); }
.el-bars .b .t { height: 14px; border-radius: 4px; background: var(--surface); display: flex; overflow: hidden; }
.el-bars .b .t i { display: block; height: 100%; animation: telgrow .8s var(--ease) both; transform-origin: left; }
.el-tt { width: 100%; border-collapse: collapse; font-size: 11.5px; }
.el-tt th { text-align: left; font-family: var(--mono); font-size: 9.5px; letter-spacing: .06em; text-transform: uppercase; color: var(--muted); padding: 3px 5px; border-bottom: 1px solid var(--border); }
.el-tt td { padding: 5px; border-bottom: 1px solid var(--border); color: var(--ink); } .el-tt td.r { color: #d9472b; font-weight: 700; }
.el-esc { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; position: relative; padding-top: 26px; }
.el-esc::before { content: ""; position: absolute; left: 4%; right: 4%; top: 10px; height: 3px; border-radius: 3px; background: linear-gradient(90deg, #2f8f5b, #F79321, #d9472b); }
.el-esc .s { background: #fff; border: 1px solid var(--border); border-radius: 14px; padding: 12px 12px 10px; position: relative; animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.el-esc .s::before { content: attr(data-d); position: absolute; top: -27px; left: 12px; font-family: var(--mono); font-size: 10px; font-weight: 700; color: #fff; background: #0b1437; border-radius: 6px; padding: 3px 7px; }
.el-esc .s h4 { margin: 0 0 4px; font-family: var(--disp); font-size: .95rem; color: var(--ink); line-height: 1.25; } .el-esc .s p { margin: 0; font-size: .76rem; line-height: 1.4; color: var(--text); }
.el-esc .s .ch { margin-top: 7px; font-family: var(--mono); font-size: 9.5px; letter-spacing: .05em; text-transform: uppercase; color: #0C4EA2; }
.el-enf { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 14px; align-items: start; }
.el-locks { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.el-locks .l { display: grid; grid-template-columns: 26px 1fr; gap: 8px; background: #fff; border: 1px solid var(--border); border-radius: 12px; padding: 9px 11px; animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.el-locks .l i { font-style: normal; width: 26px; height: 26px; border-radius: 8px; background: rgba(12,78,162,.1); color: #0C4EA2; display: grid; place-items: center; font-size: 13px; }
.el-locks .l b { display: block; font-size: .82rem; color: var(--ink); } .el-locks .l span { font-size: .74rem; line-height: 1.35; color: var(--text); }
.el-m { width: var(--w, 200px); height: calc(var(--w, 200px) * 2); border-radius: 26px; border: 7px solid #0b1030; background: #f2f4f8; overflow: hidden; position: relative; box-shadow: 0 26px 50px -22px rgba(11,20,55,.55); font-family: var(--font); }
.el-m .hd { background: #5aa0f6; padding: 10px 10px 12px; color: #111; }
.el-m .hd .lg { display: flex; align-items: center; gap: 6px; } .el-m .hd .lg img { height: 18px; background: #fff; border-radius: 4px; padding: 2px 4px; } .el-m .hd .lg b { font-size: 12px; }
.el-m .hd .ic { display: flex; gap: 5px; margin-top: 8px; } .el-m .hd .ic span { flex: 1; background: #fff; border-radius: 7px; height: 22px; font-size: 7px; display: grid; place-items: center; color: #333; }
.el-m .bd { padding: 8px; display: grid; gap: 6px; }
.el-m .cd { background: #fff; border-radius: 9px; padding: 7px 8px; font-size: 9px; color: #333; border: 1px solid #e3e7ef; }
.el-m .cd b { display: block; font-size: 10px; color: #111; }
.el-m .pin { background: #fff4e6; border: 1.5px solid #F79321; border-radius: 10px; padding: 8px; font-size: 9px; color: #5a3a00; position: relative; animation: telpop .5s var(--ease) both; animation-delay: .4s; }
.el-m .pin .t { font-family: var(--mono); font-size: 7.5px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: #c76a00; }
.el-m .pin b { display: block; font-size: 11px; color: #111; margin: 3px 0; } .el-m .pin .go { display: inline-block; margin-top: 5px; background: #111; color: #fff; border-radius: 6px; padding: 4px 8px; font-size: 9px; font-weight: 700; }
.el-m .pin .x { position: absolute; top: 6px; right: 8px; font-size: 10px; color: #999; }
.el-m .dim { position: absolute; inset: 0; background: rgba(8,14,40,.72); backdrop-filter: blur(2px); }
.el-m .lock { position: absolute; left: 8px; right: 8px; bottom: 10px; background: #fff; border-radius: 14px; padding: 10px; text-align: center; animation: telpop .5s var(--ease) both; animation-delay: .5s; }
.el-m .lock .t { font-family: var(--mono); font-size: 7.5px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: #d9472b; }
.el-m .lock b { display: block; font-size: 11.5px; color: #111; margin: 4px 0; line-height: 1.25; }
.el-m .lock img { width: 100%; height: 92px; object-fit: cover; object-position: top; border-radius: 8px; margin: 4px 0; }
.el-m .lock .go { display: block; background: #111; color: #fff; border-radius: 8px; padding: 7px; font-size: 10px; font-weight: 700; margin-top: 4px; }
.el-m .lock small { display: block; font-size: 8px; color: #777; margin-top: 4px; }
.el-m.ewa { background: #efe7dd; } .el-m.ewa .hd { background: #075e54; color: #fff; display: flex; align-items: center; gap: 6px; font-size: 10.5px; font-weight: 700; padding: 12px 10px; }
.el-m.ewa .hd i { width: 20px; height: 20px; border-radius: 50%; background: #fff; display: grid; place-items: center; font-style: normal; } .el-m.ewa .hd i img { width: 14px; }
.el-m.ewa .hd small { display: block; font-weight: 400; font-size: 8px; opacity: .8; }
.el-m .bb { background: #fff; border-radius: 0 10px 10px 10px; padding: 8px 9px; font-size: 9.5px; line-height: 1.4; color: #111; margin: 10px 10px 0 8px; box-shadow: 0 1px 1px rgba(0,0,0,.08); animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.el-m .bb .tm3 { text-align: right; font-size: 7.5px; color: #888; } .el-m .bb .bt { margin-top: 6px; border-top: 1px solid #eee; padding-top: 6px; text-align: center; color: #0a84c6; font-weight: 700; }
.el-enf2 { display: grid; grid-template-columns: auto auto 1fr; gap: 26px; align-items: start; }
.el-enf2 .ph { display: flex; flex-direction: column; align-items: center; gap: 8px; }
.el-enf2 .ph .lb { font-family: var(--disp); font-weight: 700; font-size: .95rem; color: var(--ink); } .el-enf2 .ph .lb span { font-family: var(--mono); font-size: 10px; color: #F79321; margin-right: 6px; letter-spacing: .06em; text-transform: uppercase; }
.el-enf2 .ph p { margin: 0; font-size: .74rem; line-height: 1.35; color: var(--text); text-align: center; max-width: 190px; }
.el-gen2 { display: grid; grid-template-columns: .8fr 1.25fr .95fr; gap: 14px; align-items: stretch; }
.el-gen2 .pn { background: #fff; border: 1px solid var(--border); border-radius: 16px; overflow: hidden; display: flex; flex-direction: column; animation: telpop .5s var(--ease) both; animation-delay: var(--d); position: relative; }
.el-gen2 .pn .h { display: flex; align-items: center; gap: 8px; padding: 9px 12px; border-bottom: 1px solid var(--border); font-size: .8rem; font-weight: 700; color: var(--ink); }
.el-gen2 .pn .h i { font-style: normal; width: 20px; height: 20px; border-radius: 50%; background: #0C4EA2; color: #fff; display: grid; place-items: center; font-size: 11px; }
.el-gen2 .pn .h span { margin-left: auto; font-family: var(--mono); font-size: 9.5px; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; padding: 3px 7px; border-radius: 6px; background: rgba(61,190,123,.18); color: #1a8f52; } .el-gen2 .pn .h span.pi { background: rgba(247,147,33,.2); color: #9a5b00; }
.el-gen2 .pn .b { padding: 10px 12px; display: grid; gap: 8px; font-size: .76rem; color: var(--text); }
.el-gen2 .fld label { display: block; font-size: .7rem; color: var(--muted); margin-bottom: 3px; }
.el-gen2 .fld div { border: 1px solid #d6dcea; border-radius: 8px; padding: 6px 8px; color: var(--ink); background: #fbfcfe; line-height: 1.35; }
.el-gen2 .btn { background: #0C4EA2; color: #fff; border-radius: 8px; padding: 7px; text-align: center; font-weight: 700; font-size: .78rem; }
.el-gen2 .two { display: grid; grid-template-columns: 112px 1fr; gap: 10px; }
.el-gen2 .ch { display: grid; gap: 4px; } .el-gen2 .ch div { border-radius: 7px; padding: 5px 7px; background: var(--surface); font-size: .7rem; color: var(--ink); line-height: 1.25; } .el-gen2 .ch div.on { background: #0C4EA2; color: #fff; }
.el-gen2 .scene { position: relative; border-radius: 10px; overflow: hidden; } .el-gen2 .scene img { display: block; width: 100%; height: 150px; object-fit: cover; object-position: center 30%; }
.el-gen2 .scene .pl { position: absolute; left: 50%; top: 50%; transform: translate(-50%,-50%); width: 34px; height: 34px; border-radius: 50%; background: rgba(255,255,255,.9); display: grid; place-items: center; color: #0b1437; font-size: 13px; }
.el-gen2 .nar { font-size: .72rem; line-height: 1.45; background: var(--surface); border-radius: 8px; padding: 7px 9px; color: var(--ink); }
.el-gen2 .nar b { color: #0C4EA2; }
.el-gen2 .qz { display: flex; gap: 6px; flex-wrap: wrap; } .el-gen2 .qz span { font-size: .68rem; background: rgba(12,78,162,.08); color: #0C4EA2; border-radius: 6px; padding: 3px 7px; font-weight: 600; }
.el-gen2 .ln2 { display: grid; grid-template-columns: 1fr auto; gap: 6px; align-items: center; padding: 5px 0; border-bottom: 1px solid var(--border); font-size: .76rem; color: var(--ink); } .el-gen2 .ln2 small { display: block; color: var(--muted); font-size: .66rem; }
.el-gen2 .arrow { position: absolute; right: -14px; top: 50%; width: 14px; height: 2px; background: #F79321; }
.el-faq { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.el-faq .q { background: #fff; border: 1px solid var(--border); border-radius: 14px; padding: 11px 14px; animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.el-faq .q h4 { margin: 0 0 4px; font-family: var(--disp); font-size: .92rem; color: var(--ink); line-height: 1.3; } .el-faq .q h4::before { content: "Q  "; color: #F79321; font-family: var(--mono); }
.el-faq .q p { margin: 0; font-size: .78rem; line-height: 1.45; color: var(--text); } .el-faq .q p b { color: var(--ink); }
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
        ${[['01', 'What your team asked for'], ['02', 'Your app, already branded'], ['03', 'Languages'], ['04', 'Courses and assessments'], ['05', 'Reels and feed'], ['06', 'Edi, the AI sales coach'], ['07', 'AI courses and translation'], ['08', 'Live classes, enforcement, WhatsApp'], ['09', 'Your view, questions, a 30-day start']].map(([k, t], i) => `<span style="--d:${0.15 + i * 0.05}s"><b>${k}</b>${t}</span>`).join('')}
      </div>
    </div>
    <div>
      <div class="el-phone"><video src="${A}reel-need-based-hi.mp4" poster="${A}reel-need-based-hi.jpg" autoplay muted loop playsinline controls></video></div>
      <div class="el-cap">Made for Edelweiss Life · Hindi reel on need-based selling</div>
    </div>
  </div></div>`,
}

/* ---------- 2 · Context for a new reader ---------- */
const story: SlideDef = {
  ...plainSlide('el2', 'light', 'What we heard',
    ft('Context: what your team asked for', 'Recap', '1'),
    'Your training team has told us six things. <em>This deck answers each one.</em>',
    `<div class="el-ctx">
      <div class="el-prob">
        ${[
          ['Grievances', 'Stop mis-selling before it becomes a complaint', 'The main goal your team set in September 2025: trust, need-based selling, de-escalation.'],
          ['Reach', 'About 6,000 advisors who are not employees', 'No company email, phone numbers that must stay masked, learning on their own phone.'],
          ['Languages', 'Content in the language they sell in', 'Hindi, Marathi, Kannada and more, including the videos, without rebuilding each course.'],
          ['Content cost', 'Short videos made faster and cheaper', 'A 10-minute module at the old price is hard to justify for every product launch.'],
          ['Governance', 'Live classes your auditors accept', 'Calendar, bulk creation, attendance, back-dated entries with a log, approvals, feedback.'],
          ['Compliance', 'DPDP, masking and proof of training', 'Certificates, proctored tests and history kept, on a platform your IT team signs off.'],
        ].map(([k, h, p], i) => `<div class="c" style="--d:${0.1 + i * 0.06}s"><div class="k">${k}</div><h4>${h}</h4><p>${p}</p></div>`).join('')}
      </div>
      <div class="el-mini">
        <div class="k">Eighteen months together</div>
        ${[
          ['Jul 2025', 'Training team on test logins'],
          ['Sep 2025', 'Customer-delight module; Guaranteed Income STAR in 4 languages'],
          ['Dec 2025', 'Your LMS checklist, answered item by item'],
          ['Feb 2026', 'Your feature list: calendar, back-dating, WhatsApp, masking'],
          ['Jun 2026', 'AI Sales Coach shown on your products'],
          ['Today', 'Your branded app, Edi the coach, Hindi reels, a 30-day start'],
        ].map(([d, t], i) => `<div class="r${i === 5 ? ' now' : ''}"><b>${d}</b><span>${t}</span></div>`).join('')}
      </div>
    </div>`),
  notes: n([
    '<b>For the new HOD.</b> “Your team has been evaluating us since mid-2025. Before showing anything, here is what they told us they need.”',
    'Read the six headings aloud, one line each. Then: “Everything after this is one of these six, shown in your own app.”',
    'Who we are, if asked: BetterPlace runs frontline workforce software for 1,000+ enterprises in 8 markets, 25M+ worker profiles.',
  ]),
}

/* ---------- 3 · Who learns ---------- */
const who: SlideDef = {
  ...plainSlide('el3', 'light', 'Who learns',
    ft('Your learners', 'Recap', '2'),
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

/* ---------- 4 · Your app ---------- */
const app: SlideDef = {
  ...plainSlide('el4a', 'light', 'Your app',
    ft('Branded learner app', 'Live', '3'),
    'This is already your app. <em>Your logo, your courses, set up for advisors.</em>',
    `<div class="el-two">
      <div class="el-pts">
        ${[
          ['Home by skill', 'Foundations and Sales, each with progress. Advisors see what is left, not a long catalogue.'],
          ['Your courses', 'Edelweiss Life Foundations, Selling the Edelweiss Way, Guaranteed Income STAR.'],
          ['Playlists and catalogue', 'Advisor Onboarding Kit, Sales Excellence Toolkit, Compliance and Claims Corner.'],
          ['Edi on every screen', 'Your learning buddy: product answers, plan comparison and the AI Sales Coach, by chat or voice.'],
          ['Web, Android, iOS', 'One sign-in; employees and advisors on the same app with different access.'],
        ].map(([b, t], i) => `<div class="p" style="--d:${0.1 + i * 0.06}s"><i>${i + 1}</i><div><b>${b}</b><span>${t}</span></div></div>`).join('')}
      </div>
      <div class="el-row">
        ${ph('home', 'Home: skills, banners, Edi', 0.15, 178)}
        ${ph('skill', 'Sales skill: two courses', 0.25, 178)}
        ${ph('course', 'Course: chapters unlock in order', 0.35, 178)}
      </div>
    </div>`),
  notes: n([
    '“These are screenshots from your own instance, taken this morning. Not a mock-up.”',
    'Open the app live if the network allows: ess.betterplace.co.in on a phone, or the Android/iOS app.',
    'Point at the coins badge (400) on the course: every course earns coins towards the leaderboard.',
  ]),
}

/* ---------- 5 · Languages ---------- */
const langs: SlideDef = {
  ...plainSlide('el4', 'dark', 'Languages',
    ft('Multilingual courses and app', 'Live', '4'),
    'The advisor picks the language. <em>The course, the video and the app follow.</em>',
    `<div class="el-two" style="grid-template-columns:.9fr 1.1fr">
      <div>
        <div class="el-pts">
          ${[
            ['Per course', 'Guaranteed Income STAR runs in English, Hindi, Marathi and Kannada today. The advisor chooses before starting.'],
            ['Video too', 'The lesson video plays with a Marathi voice-over, not subtitles.'],
            ['The whole app', 'Menus and buttons switch to Hindi, Bengali, Gujarati, Kannada, Marathi, Tamil, Telugu and more.'],
            ['One admin screen', 'Each language made by AI or by your trainer, with voice and tone chosen, reviewed before it publishes.'],
          ].map(([b, t], i) => `<div class="p" style="--d:${0.1 + i * 0.06}s"><i>${i + 1}</i><div><b>${b}</b><span>${t}</span></div></div>`).join('')}
        </div>
      </div>
      <div class="el-row" style="gap:16px">
        ${ph('lang-pick', 'Choose the course language', 0.15, 165)}
        ${ph('video-mr', 'Lesson video in Marathi', 0.25, 165, 'मराठी')}
        ${ph('home-hi', 'The app in Hindi', 0.35, 165, 'हिन्दी')}
      </div>
    </div>`),
  notes: n([
    '“This is the lever for 6,000 advisors. Your trainer writes once in English; Pune opens it in Marathi.”',
    '“The Guaranteed Income STAR course we translated for your team in 2025 is still there in four languages.”',
    '“Nothing goes live until your trainer has read it. Product terms are where a bad translation hurts.”',
  ]),
}

/* ---------- 6 · Courses ---------- */
const learn: SlideDef = {
  ...plainSlide('el4b', 'light', 'Courses',
    ft('Micro-courses', 'Live', '5'),
    'Two-minute lessons with a question after each. <em>Advisors cannot skip the parts that matter.</em>',
    `<div class="el-two" style="grid-template-columns:1.15fr .85fr">
      <div class="el-row" style="gap:16px">
        ${ph('lesson', 'A lesson card, read or listened to', 0.15, 170)}
        ${ph('quiz', 'A timed question, answered on the spot', 0.25, 170)}
        ${ph('course-mr', 'The test unlocks only after the lesson', 0.35, 170)}
      </div>
      <div class="el-pts">
        ${[
          ['Short by design', 'Foundations is 4 chapters in 4 minutes: company, basics, product families, claims and tax.'],
          ['Questions inside the course', 'A timer, instant right or wrong, and the score kept on the record.'],
          ['Mandatory watch time', 'A compulsory video shows “Mandatory 04:20” and cannot be skipped.'],
          ['Coins and certificates', 'Each course earns coins for the leaderboard and a certificate for audits.'],
          ['SCORM and your old content', 'Existing videos, PDFs and SCORM packages load as they are.'],
        ].map(([b, t], i) => `<div class="p" style="--d:${0.15 + i * 0.06}s"><i>${i + 1}</i><div><b>${b}</b><span>${t}</span></div></div>`).join('')}
      </div>
    </div>`),
  notes: n([
    '“Your advisors are on a bike between meetings. Every chapter fits in that gap.”',
    '“For compliance content you can make a video mandatory. The timer does not let them skip ahead.”',
    'Content library: we also carry ready courses on selling and soft skills; offer the list if asked.',
  ]),
}

/* ---------- 7 · Assessments and proctoring ---------- */
const assess: SlideDef = {
  ...plainSlide('el4c', 'light', 'Assessments',
    ft('Assessments and proctoring', 'Live', '6'),
    'Certify advisors with tests <em>that a camera keeps honest.</em>',
    `<div class="el-two" style="grid-template-columns:1fr 1fr">
      <div>
        <div class="el-pts">
          ${[
            ['12+ question types', 'Single and multiple choice, image options, scenarios, true or false, with hints if you want them.'],
            ['Proctoring on the phone', 'The camera checks for no face, two faces or poor light. Three strikes and the test ends.'],
            ['Exam rules', 'Exam mode, shuffled questions, deadlines, retry limits, pass marks, solutions shown or hidden.'],
            ['Recurring tests', 'Repeat a product test every quarter with reminders, so knowledge stays fresh after launch.'],
            ['Certificates', 'Issued on passing and kept on the advisor’s record for IRDAI and internal audits.'],
          ].map(([b, t], i) => `<div class="p" style="--d:${0.1 + i * 0.06}s"><i>${i + 1}</i><div><b>${b}</b><span>${t}</span></div></div>`).join('')}
        </div>
      </div>
      <div class="el-row" style="gap:18px;align-items:center">
        <div class="el-ph" style="--d:.2s;--w:190px"><div class="fr"><img src="assets/product/figma/skilling/skillbetter-mobile-image-mcq-feedback.png" alt="Image question" style="aspect-ratio:360/833"/></div><div class="cp">Image question with a hint and instant feedback</div></div>
        <div class="el-ph" style="--d:.3s;--w:240px"><div class="fr" style="background:#fff"><img src="${P}proctor-strike.jpg" alt="Proctoring strike" style="aspect-ratio:720/740"/></div><div class="cp">Proctoring on the phone: no face detected, strike 1 of 3</div></div>
      </div>
    </div>`),
  notes: n([
    '“Your team asked for proctoring in February. It runs on the advisor’s own phone, no extra software.”',
    '“Kajol, we sent the proctoring walkthrough video in January; this is that feature.”',
    'Question types and exam settings are live; show the settings screen if the HOD asks how a test is configured.',
  ]),
}

/* ---------- 5 · Reels and feed ---------- */
const reels: SlideDef = {
  ...plainSlide('el5', 'darker', 'Reels and feed',
    ft('Reels and engagement feed', 'Live', '7'),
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

/* ---------- 6 · AI course creation + translation ---------- */
const aiCourse: SlideDef = {
  ...plainSlide('el6', 'light', 'AI course creation',
    ft('AI course creation and translation', 'Ready to switch on', '9'),
    'Brief it like you would brief a trainer. <em>Get a voiced course, a quiz and six languages back.</em>',
    `<div>
      <div class="el-gen2">
        <div class="pn" style="--d:.1s"><div class="h"><i>1</i>Generate with AI</div><div class="b">
          <div class="fld"><label>Describe the course</label><div>Teach new advisors to explain guaranteed and non-guaranteed benefits honestly, using our approved brochure.</div></div>
          <div class="fld"><label>Audience</label><div>New advisors, first 30 days</div></div>
          <div class="fld"><label>Language</label><div>Hindi</div></div>
          <div class="fld"><label>Add an assessment?</label><div>Yes · 10 questions</div></div>
          <div class="btn">Generate course</div>
        </div><span class="arrow"></span></div>
        <div class="pn" style="--d:.25s"><div class="h"><i>2</i>Draft ready for your trainer<span class="pi">Review</span></div><div class="b">
          <div class="two">
            <div class="ch"><div>Introduction</div><div class="on">1 · What the customer hears</div><div>2 · Guaranteed vs not</div><div>3 · Showing the illustration</div><div>4 · Handling “FD jaisa?”</div><div>Assessment · 10 Qs</div></div>
            <div>
              <div class="scene"><img src="${A}reel-need-based-hi.jpg" alt="Generated scene"/><span class="pl">▶</span></div>
              <div class="nar" style="margin-top:6px"><b>Narrator:</b> Ravi ke saamne Sharma ji baithe hain. Unhone poocha, “paisa pakka double hoga?” Ab Ravi kya kahega…</div>
            </div>
          </div>
          <div class="qz"><span>Script</span><span>Scenes and images</span><span>AI voice-over</span><span>Quiz</span><span>Edit any line</span></div>
        </div><span class="arrow"></span></div>
        <div class="pn" style="--d:.4s"><div class="h"><i>3</i>Translate and publish<span>Live</span></div><div class="b" style="gap:0">
          ${[['हिन्दी Hindi', 'Female · friendly', 'Published', 'g'], ['मराठी Marathi', 'Female · friendly', 'Published', 'g'], ['ಕನ್ನಡ Kannada', 'Male · formal', 'Ready in 2 min', 'b'], ['ગુજરાતી Gujarati', 'Female · formal', 'In review', 'b'], ['தமிழ் Tamil', 'Female · friendly', 'In review', 'b'], ['বাংলা Bengali', 'Your trainer', 'Manual', 'y']].map(([l, v, st, t]) => `<div class="ln2"><div>${l}<small>${v}</small></div><span class="el-fs ${t === 'g' ? 'lv' : t === 'y' ? 'pi' : 'cx'}">${st}</span></div>`).join('')}
          <div class="note" style="margin-top:8px"><b>Video too:</b> voice-over re-recorded in each language, not subtitles.</div>
        </div></div>
      </div>
      <div class="el-st"><span>Translation of courses, videos and tests · Live</span><span class="cf">AI course generation · ready to switch on for Edelweiss</span><span class="cf">Your compliance team approves before publish</span></div>
    </div>`),
  notes: n([
    '“Your team told us a 10-minute module at agency prices is hard to justify for every product. This is how that cost comes down: your trainer writes a brief, the platform drafts the course, your trainer fixes it.”',
    '“Then one click per language. The Guaranteed Income STAR course you saw in Marathi was made this way.”',
    'Generation takes a written brief and pasted approved text today; do not promise PDF upload. Reel and realistic video production are quoted separately in the proposal.',
  ]),
}

/* ---------- 7 · Live classes ---------- */
const EV = (cls: string, t: string, s: string, d: number) => `<div class="ev ${cls}" style="--d:${d}s"><b>${t}</b><small>${s}</small></div>`
const live = problemSlide({
  id: 'el7', theme: 'light', title: 'Live classes', demo: 'Live · approvals we build',
  kick: ft('Live classes (instructor-led)', 'Live', '10'),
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

/* ---------- Live classes at scale: online + in-person, trainers, analytics ---------- */
const TR: [string, string, number, number, string][] = [
  ['Rohit Kulkarni', 'West · Pune', 22, 88, '4.6'], ['Sneha Iyer', 'South · Bengaluru', 19, 84, '4.5'],
  ['Amit Verma', 'North · Lucknow', 17, 79, '4.2'], ['Farhan Shaikh', 'West · Nashik', 14, 64, '3.8'],
]
const ZN: [string, number, number][] = [['West', 38, 24], ['North', 29, 18], ['South', 26, 21], ['East', 19, 11]]
const liveOps: SlideDef = {
  ...plainSlide('el7b', 'light', 'Live classes at scale',
    ft('Live classes: online, in-person, trainers, analytics', 'Live', '11'),
    'Hundreds of sessions a month, online and in branches, <em>run from one calendar.</em>',
    `<div>
      <div class="el-lc">
        <div class="c" style="--d:.1s"><div class="k">Online <span>Live</span></div><h4>Webinars without another tool</h4><ul>
          <li>Our own video room inside the app, or a Teams link</li><li>Waitlist, seat limit, reminders before start</li><li>Joins from the advisor’s phone, in one tap</li></ul></div>
        <div class="c" style="--d:.17s"><div class="k">In-person <span>Live</span></div><h4>Branch and classroom sessions</h4><ul>
          <li>Venue, date and trainer on each session</li><li>Trainer marks attendance on the phone, “mark all” in one tap</li><li>Certificate and attachments issued after the class</li></ul></div>
        <div class="c" style="--d:.24s"><div class="k">Bulk and trainers <span>Live</span></div><h4>A month of classes in one upload</h4><ul>
          <li>Excel templates for online and in-person sessions</li><li>Each trainer sees their own sessions and participants</li><li>Feedback form per session, mandatory if you want</li></ul></div>
      </div>
      <div class="el-an">
        <div class="tm">
          ${bar('Live classes · November · all zones', 'Sample data')}
          <div class="tm-body">
            <div class="tm-kpis" style="margin-top:0;grid-template-columns:repeat(4,1fr)">
              <div><div class="n">186</div><div class="l">Sessions</div></div><div><div class="n">4,920</div><div class="l">Seats</div></div>
              <div><div class="n">81%</div><div class="l">Attended</div></div><div><div class="n">4.3</div><div class="l">Feedback</div></div>
            </div>
            <div class="el-bars" style="margin-top:10px">
              ${ZN.map(([z, on, off], i) => `<div class="b"><span>${z}</span><span class="t"><i style="width:${on * 1.6}%;background:#0C4EA2;animation-delay:${0.2 + i * 0.08}s"></i><i style="width:${off * 1.6}%;background:#F79321;animation-delay:${0.3 + i * 0.08}s"></i></span><b>${on + off}</b></div>`).join('')}
            </div>
            <div class="el-leg"><span><i style="background:#0C4EA2"></i>Online</span><span><i style="background:#F79321"></i>In-person</span></div>
          </div>
        </div>
        <div class="tm">
          ${bar('Trainers · November', 'Sample data')}
          <div class="tm-body">
            <table class="el-tt"><thead><tr><th>Trainer</th><th>Zone</th><th>Sessions</th><th>Attended</th><th>Rating</th></tr></thead><tbody>
              ${TR.map(([nm, z, ss, at, r]) => `<tr><td>${nm}</td><td>${z}</td><td>${ss}</td><td class="${at < 70 ? 'r' : ''}">${at}%</td><td>${r}</td></tr>`).join('')}
            </tbody></table>
            <div class="note" style="margin-top:8px"><b>Per session:</b> invited, attended, no-shows, feedback. <b>Per trainer:</b> sessions and ratings, set up for you in month one.</div>
          </div>
        </div>
      </div>
    </div>`),
  notes: n([
    '“Your team runs a lot of live classes, online and in branches. This is how they run at that volume.”',
    '“Online classes run in our own video room, or you paste your Teams link. In-person classes have a venue and a trainer, and the trainer marks attendance on the phone.”',
    '“Kajol’s ILT sheet is the upload format: a month of sessions in one go.”',
    'Session analytics (invited, attended, feedback) are live. The roll-up by trainer is set up for Edelweiss in month one; do not promise trainer payouts or calendars of trainer availability.',
  ]),
}

/* ---------- Enforcement: soft and hard ---------- */
const appTop = `<div class="hd"><div class="lg"><img src="${A}logo.webp" alt=""/><b>Hello Ravi!</b></div><div class="ic"><span>Playlist</span><span>Course</span><span>Survey</span><span>Test</span></div></div>`
const appBody = `<div class="cd"><b>Skills</b>Foundations 2/3 · Sales 1/2</div><div class="cd"><b>Course</b>Edelweiss Life Foundations</div><div class="cd"><b>Playlist</b>Sales and Customer Engagement</div>`
const enforce: SlideDef = {
  ...plainSlide('el7c', 'light', 'Enforcement',
    ft('Enforcement: soft and hard', 'Live', '12'),
    'Mark anything as enforced. <em>It goes on top of the app until it is done.</em>',
    `<div class="el-enf2">
      <div class="ph">
        <div class="el-m" style="--w:180px">${appTop}<div class="bd">
          <div class="pin"><span class="x">✕</span><div class="t">Enforced · soft</div><b>Watch: “FD jaisa mat bolna”</b>60-second reel · due Friday<br/><span class="go">Watch now</span></div>
          ${appBody}</div></div>
        <div class="lb"><span>Soft</span>Pinned above everything</div>
        <p>Sits on top of the home screen until done. The advisor can still use the rest of the app.</p>
      </div>
      <div class="ph">
        <div class="el-m" style="--w:180px">${appTop}<div class="bd">${appBody}</div><div class="dim"></div>
          <div class="lock"><div class="t">Enforced · complete to continue</div><b>Compliance update: explaining guaranteed benefits</b><img src="${A}reel-need-based-hi.jpg" alt=""/><span class="go">Start now · 4 min</span><small>The rest of the app opens after this</small></div></div>
        <div class="lb"><span>Hard</span>Nothing else until it is done</div>
        <p>For a product change, a compliance update or a regulator circular. The app opens again once it is complete.</p>
      </div>
      <div>
        <div class="el-pts">
          ${[
            ['Any content', 'A reel, a course, a test, a survey or a live class can be enforced.'],
            ['By audience', 'All advisors, one zone, one branch, or new joiners only.'],
            ['Inside the content', 'Chapters open in order, mandatory video cannot be skipped, a pass mark with retry limits.'],
            ['Proctored where it counts', 'Certification tests use the camera with three strikes.'],
            ['Proof', 'Who completed, when, and their score: on the record for audits.'],
          ].map(([b, t], i) => `<div class="p" style="--d:${0.3 + i * 0.06}s"><i>${i + 1}</i><div><b>${b}</b><span>${t}</span></div></div>`).join('')}
        </div>
      </div>
    </div>`),
  notes: n([
    '“This is the one I would want as head of training. If a product changes on Monday, every advisor sees it first thing, before anything else in the app.”',
    '“Soft enforcement nudges: it sits on top but they can move around. Hard enforcement stops them: the app is locked to that one item until it is done.”',
    'Use hard enforcement sparingly: product changes, compliance updates, regulator circulars.',
  ]),
}

/* ---------- Follow-up: WhatsApp + escalation ---------- */
const followUp: SlideDef = {
  ...plainSlide('el7d', 'light', 'Follow-up',
    ft('WhatsApp nudges and escalation', 'Live', '13'),
    'Advisors who have not opened the app hear about it on WhatsApp. <em>Managers hear about the ones who still have not.</em>',
    `<div style="display:grid;grid-template-columns:auto 1fr;gap:28px;align-items:start">
      <div class="el-m ewa" style="--w:195px">
        <div class="hd"><i><img src="${A}logo.webp" alt=""/></i><div>Edelweiss Life Learning<small>Business account</small></div></div>
        <div class="bb" style="--d:.2s">Namaste Ravi 🙏<br/>Aapka mandatory reel <b>“FD jaisa mat bolna”</b> abhi baaki hai. Sirf 60 second. Due: Shukravaar.<div class="tm3">10:02</div><div class="bt">▶ Abhi dekhein</div></div>
        <div class="bb" style="--d:.45s">Badhai ho! 🎉 Guaranteed Income STAR certification pass. Certificate app mein hai.<div class="tm3">18:40</div><div class="bt">Certificate dekhein</div></div>
      </div>
      <div>
        <div class="el-esc">
          ${[
            ['Day 0', 'Assigned', 'Enforced item, due date, audience set once.', 'App + WhatsApp'],
            ['Day 3', 'Reminder', 'Not started: a WhatsApp nudge with a link straight to it.', 'WhatsApp + push'],
            ['Due date', 'Manager told', 'The branch manager gets the list of who is overdue.', 'Manager alert'],
            ['Day +7', 'Escalated', 'The zonal training head sees overdue advisors by branch.', 'Report'],
            ['Every quarter', 'Re-certify', 'The product test repeats so knowledge stays current.', 'Recurring test'],
          ].map(([d, h, p, c], i) => `<div class="s" data-d="${d}" style="--d:${0.1 + i * 0.07}s"><h4>${h}</h4><p>${p}</p><div class="ch">${c}</div></div>`).join('')}
        </div>
        <div class="tm" style="margin-top:14px">
          ${bar('Enforced: Guaranteed Income STAR certification · West zone', 'Sample data')}
          <div class="tm-body"><div class="tm-rows">
            ${row('Certified · 1,042 advisors', 'Passed the proctored test, certificate issued', 'Done', 'g')}
            ${row('In progress · 96', 'Started, due Friday', 'On time', 'b')}
            ${row('Overdue · 46', 'Two WhatsApp reminders; branch managers notified', 'Escalated', 'r')}
          </div></div>
        </div>
        <div class="el-st"><span>WhatsApp notifications · Live</span><span>Reminders and manager alerts · Live</span><span>Recurring tests · Live</span><span class="pi">Zonal escalation report · Configured</span></div>
      </div>
    </div>`),
  notes: n([
    '“Most advisors live on WhatsApp, not in a learning app. So the reminder goes where they are, in Hindi, with one link.”',
    '“WhatsApp uses approved templates on your business number. Message cost depends on volume; the proposal covers an allowance.”',
    'Blocking an uncertified advisor from selling sits in your sales systems; we export the list. Do not promise we block logins to Edelweiss systems.',
  ]),
}

/* ---------- AI coach (real Edi screens) ---------- */
const SC: [string, number, number][] = [['Opening and permission', 9, 10], ['Discovery', 17, 20], ['Need and plan fit', 16, 20], ['Explaining trade-offs', 12, 15], ['Compliance', 19, 20], ['Objections', 8, 10], ['Next step', 5, 5]]
const coach: SlideDef = {
  ...plainSlide('el8', 'dark', 'AI Sales Coach',
    ft('AI Sales Coach · Edi', 'Live', '8'),
    'An advisor said “it is just like an FD”. <em>Edi stopped him and explained why.</em>',
    `<div class="el-two" style="grid-template-columns:1.05fr .95fr">
      <div class="el-row" style="gap:16px">
        ${ph('edi-answer', 'Asked in Hinglish: who is Guaranteed Income STAR for?', 0.15, 182)}
        ${ph('edi-coach', 'Role-play: Edi plays the customer, then flags two compliance mistakes', 0.3, 182)}
      </div>
      <div>
        <div class="el-score">
          <div class="tot"><span class="nn">86</span><span>of 100 · second try</span><em>Ready to sell</em></div>
          ${SC.map(([k, v, m], i) => `<div class="r"><span>${k}</span><span class="b"><i style="width:${(v / m) * 100}%;animation-delay:${0.3 + i * 0.07}s"></i></span><b>${v}/${m}</b></div>`).join('')}
          <div class="was">First try: <b>capped at 49</b> for promising returns. The manager sees both attempts.</div>
        </div>
        <div class="el-st"><span>Product answers · Live</span><span>Role-play and coaching notes · Live</span><span>Chat or voice, Hindi or English</span><span class="pi">100-point scorecard · Pilot</span></div>
        <p style="margin:10px 2px 0;font-size:.8rem;line-height:1.45;color:rgba(255,255,255,.65)">Screens taken this morning from your instance. A voice AI coach and assistant is also live in IFFCO Tokio’s goBetter app for their sales teams.</p>
      </div>
    </div>`),
  notes: n([
    '“These two screens are from your app this morning. I asked Edi a product question in Hinglish, then started a role-play and said the line every training head fears.”',
    '“Edi played the customer, who asked the right question back, then wrote a coaching note: two compliance mistakes, and what to say instead.”',
    'Offer to run it live: tap the robot on the home screen, or the phone icon for voice.',
    'The 100-point scorecard roll-up for managers is set up in the pilot. Do not quote IFFCO numbers.',
  ]),
}

/* ---------- 9 · Weekly view + agents ---------- */
const dash: SlideDef = {
  ...plainSlide('el9', 'light', 'Your weekly view',
    ft('Manager dashboard and AI agents', 'Live + Pilot', '14'),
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
    ft('Your requirement list, item by item', 'Status', '15'),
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
    ft('Security and data privacy', 'Live', '16'),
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

/* ---------- Questions a head of learning will ask ---------- */
const faq: SlideDef = {
  ...plainSlide('el11b', 'light', 'Your questions',
    ft('Questions you will ask', 'Answers', '17'),
    'What heads of learning usually ask us, <em>answered before you ask.</em>',
    `<div class="el-faq">
      ${[
        ['How do we move from our current LMS?', 'Users from Excel or HRMS sync, <b>your existing videos and courses bulk-loaded by us</b>, training history imported for audits. 15 to 30 days for the first zone.'],
        ['Will advisors actually open it?', 'Short lessons in their language, enforced items on top, <b>WhatsApp reminders</b>, coins and a branch leaderboard. We report weekly active users from week one.'],
        ['What if Edi gives a wrong answer?', 'Edi answers only from <b>documents you approve</b>, and coaching flags risky claims. Your team reviews its answers in the pilot and updates the documents.'],
        ['Who approves AI-made content?', 'Your trainer edits; <b>your compliance team approves</b>. Nothing publishes on its own.'],
        ['How do we show impact to the business?', 'Completion, certification and coach scores by branch, set next to <b>your grievance and persistency numbers</b>. You share those; we put them on one page.'],
        ['Does it fit our systems and IT rules?', 'HRMS user sync, SSO for employees, mobile OTP for advisors, <b>India hosting</b>, ISO 27001, SOC 2 and an independent DPDP assessment.'],
        ['What about our distributor app?', 'Advisors can open learning from a link in your app. A deeper connection is scoped with your IT team in the pilot.'],
        ['What does it cost?', 'Per user per month for the platform; AI coach and video production priced separately. <b>The proposal follows once the first zone is agreed.</b>'],
      ].map(([q, a], i) => `<div class="q" style="--d:${0.08 + i * 0.04}s"><h4>${q}</h4><p>${a}</p></div>`).join('')}
    </div>`),
  notes: n([
    'Keep this as a backstop. If the HOD has not asked these by now, ask: “Which of these matters most to you?”',
    'Distributor app: a link-out works today; deep integration needs scoping. Do not promise single sign-on into their distributor app.',
  ]),
}

/* ---------- 12 · How we start ---------- */
const close: SlideDef = {
  ...plainSlide('el12', 'darker', 'How we start',
    ft('Pilot plan', '30 days', '18'),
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
      <p style="margin:14px 2px 0;font-size:.82rem;color:rgba(255,255,255,.65)">Try the Monday view yourself: betterplace.co.in/studio/edelweiss · Commercials follow in a separate proposal once the zone is agreed. · Anuj Saxena, Director, Product · anuj.saxena@betterplace.co.in</p>
    </div>`, { glow: true }),
  notes: n([
    'Ask the three questions directly, then stop and write down the answers.',
    '“We offered in February to load your existing videos and history. We can start that this week.”',
    'Price, if asked: per user per month for the platform, AI coach and production quoted separately; the proposal follows once the zone is agreed.',
  ]),
}

export const edelweissSlides: SlideDef[] = [cover, story, who, app, langs, learn, assess, reels, coach, aiCourse, live, liveOps, enforce, followUp, dash, reqs, sec, faq, close]
