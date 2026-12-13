import type { SlideDef, SlideTheme } from '../lib/types'

// EJADAH · Dubai Holding leadership review (4 Dec 2026 meeting, Pravin presents).
// Part 1 (about 80%): the relationship and the live project: opening, status, open challenges,
// risks and actions, support, new requests. Part 2 (about 20%): analysis of Ejadah's own hiring,
// then two recommendations (Hire first, Skilling before arrival), then the Dubai Holding map.
// Larger type and stronger contrast than the rest of the studio: this deck is read on a boardroom screen.
// Blank slots (class rv-b) are deliberate: fill them from Javeed's and Vishal's data before presenting.
// Images: brand/codex-images-ejadah-review.md writes to public/assets/product/ejadah/review/.
// Each image sits on a gradient, so the slide still works before the image exists.

const IMG = 'assets/product/ejadah/review/'
const n = (lines: string[]) => `<ul>${lines.map((l) => `<li>${l}</li>`).join('')}</ul>`
export const B = '<span class="rv-b"></span>'

export const rvCss = `<style>
.rv { --rv-ol: #B7BE4E; }
.rv .kick { font-size: 13px !important; letter-spacing: .14em; }
.rv h2 { font-size: 38px !important; line-height: 1.14 !important; max-width: 40ch !important; letter-spacing: -.025em; }
.slide.light .rv h2 { color: #060E2B; } .slide.light .rv h2 em { color: #1B2D93; }
.slide.dark .rv h2, .slide.darker .rv h2 { color: #fff; } .slide.dark .rv h2 em, .slide.darker .rv h2 em { color: #FFC401; }
.rv-b { display: inline-block; min-width: 72px; height: .95em; border-bottom: 2px dashed currentColor; opacity: .45; vertical-align: -3px; }
.rv-lab { font-family: var(--mono); font-size: 12.5px; letter-spacing: .12em; text-transform: uppercase; }
.rv-chip { align-self: center; font-style: normal; font-family: var(--mono); font-size: 12px; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; padding: 5px 10px; border-radius: 8px; white-space: nowrap; justify-self: start; }
.rv-chip.lv { background: rgba(61,190,123,.2); color: #138048; } .rv-chip.wip { background: rgba(255,196,1,.32); color: #6b5300; }
.slide.darker .rv-chip.lv, .slide.dark .rv-chip.lv { color: #7ee6ac; } .slide.darker .rv-chip.wip, .slide.dark .rv-chip.wip { color: #FFC401; background: rgba(255,196,1,.16); }
.rv-in { animation: telpop .55s var(--ease) both; animation-delay: var(--d, 0s); }
.rv-foot { font-size: 13.5px; color: var(--muted); }
.slide.darker .rv-foot { color: rgba(255,255,255,.6); }

/* cover */
.player .slide > .tel.rv-cv { padding: 0; }
.rv-cover { position: absolute; inset: 0; display: grid; grid-template-columns: 1.1fr .9fr; }
.rv-cover .l { position: relative; z-index: 2; padding: 96px 0 0 72px; display: flex; flex-direction: column; }
.rv-cover .pic { position: relative; background: radial-gradient(120% 90% at 70% 30%, #2142B9 0%, #0C1442 60%, #060E2B 100%); overflow: hidden; }
.rv-cover .pic img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 62% 70%; animation: rvzoom 14s ease-out both; z-index: 1; }
.rv-cover .orb { position: absolute; left: 50%; top: 44%; width: 520px; height: 520px; transform: translate(-50%, -50%); }
.rv-cover .orb .ring { position: absolute; inset: 0; border-radius: 50%; border: 1.5px solid rgba(255,255,255,.14); animation: telpop .8s var(--ease) both; }
.rv-cover .orb .r2 { inset: 80px; border-color: rgba(255,196,1,.28); animation-delay: .2s; } .rv-cover .orb .r3 { inset: 160px; border-color: rgba(255,255,255,.2); animation-delay: .35s; background: radial-gradient(circle, rgba(255,196,1,.16), rgba(255,196,1,0) 70%); }
.rv-cover .orb .core { position: absolute; inset: 190px; border-radius: 50%; background: #FFC401; display: grid; place-content: center; text-align: center; color: #0C1442; box-shadow: 0 0 80px rgba(255,196,1,.45); animation: telpop .7s .45s var(--ease) both; }
.rv-cover .orb .core b { font-family: var(--disp); font-weight: 800; font-size: 26px; } .rv-cover .orb .core small { font-family: var(--mono); font-size: 11px; letter-spacing: .12em; text-transform: uppercase; }
.rv-cover .orb .co { position: absolute; display: flex; align-items: center; gap: 10px; padding: 10px 16px; border-radius: 999px; background: rgba(12,20,66,.85); border: 1px solid rgba(255,255,255,.22); color: #fff; font-family: var(--disp); font-weight: 700; font-size: 18px; white-space: nowrap; animation: telpop .6s var(--ease) both; }
.rv-cover .orb .co em { width: 10px; height: 10px; border-radius: 50%; background: #3DBE7B; box-shadow: 0 0 0 5px rgba(61,190,123,.25); }
.rv-cover .orb .c1 { left: 50%; top: 52px; transform: translateX(-50%); animation-delay: .6s; } .rv-cover .orb .c2 { left: 6px; bottom: 110px; animation-delay: .75s; } .rv-cover .orb .c3 { right: -6px; bottom: 110px; animation-delay: .9s; }
.rv-cover .pic:has(img)::after { content: ''; position: absolute; inset: 0; z-index: 2; pointer-events: none; background: linear-gradient(90deg, #060E2B 0%, rgba(6,14,43,.55) 28%, rgba(6,14,43,0) 60%), linear-gradient(0deg, rgba(6,14,43,.85) 0%, rgba(6,14,43,0) 35%); }
@keyframes rvzoom { from { transform: scale(1.12); } to { transform: scale(1); } }
.rv-cover .brand { display: flex; align-items: center; gap: 16px; margin-bottom: 24px; white-space: nowrap; font-family: var(--mono); font-size: 13px; letter-spacing: .14em; text-transform: uppercase; color: rgba(255,255,255,.72); }
.rv-cover .brand i { width: 34px; height: 2px; background: #FFC401; display: inline-block; }
.rv-cover h1 { margin: 0; font-family: var(--disp); font-weight: 800; font-size: 72px; line-height: 1.02; letter-spacing: -.035em; color: #fff; }
.rv-cover h1 em { font-style: normal; color: #FFC401; display: block; }
.rv-cover .sub { margin: 18px 0 0; max-width: 40ch; font-size: 20px; line-height: 1.45; color: rgba(255,255,255,.82); }
.rv-cover .stats { display: grid; grid-template-columns: repeat(4, auto); gap: 30px; margin-top: 28px; justify-content: start; }
.rv-cover .stats div b { display: block; font-family: var(--disp); font-weight: 800; font-size: 44px; line-height: 1; color: #fff; }
.rv-cover .stats div b em { font-style: normal; color: #FFC401; }
.rv-cover .stats div small { display: block; margin-top: 8px; font-family: var(--mono); font-size: 12px; letter-spacing: .1em; text-transform: uppercase; color: rgba(255,255,255,.62); line-height: 1.4; }
.rv-journey { position: absolute; left: 72px; right: 72px; bottom: 96px; z-index: 3; display: grid; grid-template-columns: repeat(5, 1fr); }
.rv-journey::before { content: ''; position: absolute; left: 0; right: 0; top: 7px; height: 2px; background: linear-gradient(90deg, rgba(255,255,255,.25), #FFC401); transform-origin: left; animation: rvdraw 1.6s .5s var(--ease) both; }
@keyframes rvdraw { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.rv-journey div { position: relative; padding-top: 26px; animation: telpop .5s var(--ease) both; animation-delay: var(--d); }
.rv-journey div::before { content: ''; position: absolute; top: 0; left: 0; width: 16px; height: 16px; border-radius: 50%; background: #0C1442; border: 2px solid rgba(255,255,255,.6); }
.rv-journey div.now::before { background: #FFC401; border-color: #FFC401; box-shadow: 0 0 0 8px rgba(255,196,1,.18); }
.rv-journey b { display: block; font-family: var(--mono); font-size: 12.5px; letter-spacing: .1em; text-transform: uppercase; color: #FFC401; }
.rv-journey span { display: block; margin-top: 4px; font-size: 15px; line-height: 1.35; color: rgba(255,255,255,.85); padding-right: 18px; }

/* status */
.rv-st { display: grid; grid-template-columns: 1.2fr .8fr; gap: 36px; align-items: start; margin-top: -4px; }
.rv-tbl { display: grid; grid-template-columns: 1.1fr 1.5fr auto; gap: 0 16px; align-items: center; }
.rv-tbl .h { padding-bottom: 9px; border-bottom: 2px solid var(--border); color: var(--muted); }
.rv-tbl .r { display: contents; }
.rv-tbl .r > * { padding: 10px 0; border-bottom: 1px solid var(--border); font-size: 16px; line-height: 1.35; color: #2b3150; animation: telpop .4s var(--ease) both; animation-delay: var(--d); }
.rv-tbl .r b { font-family: var(--disp); font-size: 17.5px; color: #060E2B; }
.rv-usage { background: #0C1442; border-radius: 22px; padding: 24px 26px; color: #fff; box-shadow: 0 30px 60px -30px rgba(12,20,66,.55); }
.rv-usage .rv-lab { color: rgba(255,255,255,.62); }
.rv-usage .big { margin: 6px 0 10px; padding-bottom: 10px; border-bottom: 1px solid rgba(255,255,255,.14); }
.rv-usage .big b { display: block; font-family: var(--disp); font-weight: 800; font-size: 64px; line-height: 1; color: #FFC401; }
.rv-usage .big small { display: block; margin-top: 4px; font-size: 16px; color: rgba(255,255,255,.82); }
.rv-att { width: 100%; height: auto; display: block; margin: 2px 0 8px; }
.rv-att .area { fill: rgba(255,196,1,.12); } .rv-att .ln { fill: none; stroke: #FFC401; stroke-width: 2.5; stroke-linejoin: round; stroke-dasharray: 900; stroke-dashoffset: 900; animation: rvarc 2s .3s var(--ease) forwards; }
.rv-att .pk { fill: #FFC401; } .rv-att .pkt { font-family: var(--mono); font-size: 12px; fill: #fff; } .rv-att .ax { font-family: var(--mono); font-size: 11px; fill: rgba(255,255,255,.55); }
.rv-usage .att3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; padding-bottom: 8px; margin-bottom: 8px; }
.rv-usage .att3 b { display: block; font-family: var(--disp); font-weight: 800; font-size: 28px; line-height: 1.05; color: #fff; } .rv-usage .att3 small { display: block; margin-top: 4px; font-size: 13px; line-height: 1.35; color: rgba(255,255,255,.72); }
.rv-usage .g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px 14px; }
.rv-usage .g div b { display: block; font-family: var(--disp); font-weight: 800; font-size: 32px; line-height: 1.1; color: #fff; min-height: 28px; }
.rv-usage .g div small { display: block; margin-top: 4px; font-size: 13.5px; line-height: 1.35; color: rgba(255,255,255,.7); }

.rv-ad { display: grid; grid-template-columns: 1.15fr .85fr; gap: 34px; align-items: start; }
.rv-bars { width: 100%; height: auto; display: block; }
.rv-bars .grid { stroke: rgba(255,255,255,.1); } .rv-bars .gl { font-family: var(--mono); font-size: 12px; fill: rgba(255,255,255,.45); }
.rv-bars g { animation: telpop .6s var(--ease) both; animation-delay: var(--d); }
.rv-bars .ba { fill: rgba(255,255,255,.22); } .rv-bars .bu { fill: #FFC401; }
.rv-bars .va { font-family: var(--disp); font-weight: 700; font-size: 15px; fill: rgba(255,255,255,.75); text-anchor: middle; }
.rv-bars .vu { font-family: var(--disp); font-weight: 800; font-size: 16px; fill: #FFC401; text-anchor: middle; }
.rv-bars .m { font-family: var(--disp); font-weight: 700; font-size: 17px; fill: #fff; text-anchor: middle; }
.rv-bars .p { font-family: var(--mono); font-size: 13px; fill: rgba(255,255,255,.6); text-anchor: middle; }
.rv-leg { display: flex; gap: 20px; flex-wrap: wrap; margin-bottom: 8px; font-size: 14.5px; color: rgba(255,255,255,.8); }
.rv-leg i { display: inline-block; width: 14px; height: 14px; border-radius: 4px; margin-right: 8px; vertical-align: -2px; } .rv-leg i.a { background: rgba(255,255,255,.3); } .rv-leg i.u { background: #FFC401; }
.rv-leg .pc { font-family: var(--mono); font-size: 12px; color: rgba(255,255,255,.55); }
.rv-day { margin-top: 12px; border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.05); border-radius: 16px; padding: 14px 18px; }
.rv-day .rv-lab { color: rgba(255,255,255,.6); }
.rv-day p { margin: 2px 0 0; font-size: 15px; color: rgba(255,255,255,.8); } .rv-day p b { color: #fff; }

.rv-two { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
.rv-two .cd { background: #fff; border: 1.5px solid var(--border); border-radius: 20px; padding: 20px 22px; display: flex; flex-direction: column; gap: 12px; animation: telpop .5s var(--ease) both; animation-delay: var(--d); }
.rv-two .hd { display: grid; grid-template-columns: auto 1fr; gap: 14px; align-items: center; }
.rv-two .no { font-family: var(--disp); font-weight: 800; font-size: 40px; line-height: 1; color: #1B2D93; }
.rv-two h4 { margin: 0 0 5px; font-family: var(--disp); font-size: 22px; color: #060E2B; }
.rv-two .si { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.rv-two .si b { display: block; font-family: var(--mono); font-size: 11.5px; letter-spacing: .1em; text-transform: uppercase; color: var(--muted); margin-bottom: 4px; }
.rv-two .si span { font-size: 15px; line-height: 1.45; color: #2b3150; }
.rv-two .pl { border-top: 1px solid var(--border); padding-top: 10px; }
.rv-two .pl .rv-lab { color: #1B2D93; }
.rv-two .pl ol { margin: 6px 0 0; padding-left: 22px; display: grid; gap: 4px; font-size: 15.5px; line-height: 1.4; color: #060E2B; }
.rv-two .pl li::marker { font-family: var(--disp); font-weight: 800; color: #1B2D93; }
.rv-askbar { margin-top: 14px; display: grid; grid-template-columns: auto 1fr; gap: 16px; align-items: center; background: #0C1442; border-radius: 16px; padding: 14px 22px; }
.rv-askbar b { font-family: var(--mono); font-size: 12.5px; letter-spacing: .12em; text-transform: uppercase; color: #FFC401; }
.rv-askbar span { font-size: 17px; color: #fff; }
.rv:has(.rv-grid.sm) h2 { font-size: 32px !important; }
.rv-grid.sm .r > * { padding: 10px 0; font-size: 14.5px; line-height: 1.4; }
.rv-grid.sm .r > b { font-size: 15.5px; }
.rv-grid.sm .h { font-size: 11.5px; }
.rv-trk { display: grid; grid-template-columns: 1.55fr .85fr; gap: 26px; align-items: start; }
.rv-supp { background: #0C1442; border-radius: 20px; padding: 18px 20px; color: #fff; }
.rv-supp .rv-lab { color: #FFC401; font-size: 11.5px; }
.rv-supp .g { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 10px 0 14px; }
.rv-supp .g div { background: rgba(255,255,255,.06); border-radius: 12px; padding: 10px 12px; }
.rv-supp .g b { display: block; font-family: var(--disp); font-weight: 800; font-size: 24px; min-height: 26px; color: #fff; }
.rv-supp .g small { display: block; margin-top: 2px; font-size: 13px; color: rgba(255,255,255,.72); }
.rv-supp .pr { display: grid; gap: 8px; border-top: 1px solid rgba(255,255,255,.14); padding-top: 12px; }
.rv-supp .pr div { display: grid; grid-template-columns: 64px 1fr; gap: 2px 10px; font-size: 13.5px; }
.rv-supp .pr b { font-family: var(--disp); color: #FFC401; grid-row: span 2; }
.rv-supp .pr span { color: rgba(255,255,255,.85); } .rv-supp .pr em { font-style: normal; font-family: var(--mono); font-size: 11.5px; color: rgba(255,255,255,.55); }
.rv-trk .rv-grid.sm .r > * { padding: 16px 0; font-size: 17px; line-height: 1.45; }
.rv-trk .rv-grid.sm .r > b { font-size: 18.5px; }
.rv:has(.rv-trk) h2 { font-size: 38px !important; }
/* slide 3 (what runs today, from ejadah-v2.ts): boardroom-size type */
.tel:has(.v3-ent) h2 { font-size: 34px; line-height: 1.15; }
.tel:has(.v3-ent) .kick { font-size: 13px; }
.v3-ent .e h4 { font-size: 1.35rem !important; } .v3-ent .e p { font-size: .95rem !important; } .v3-ent .e .k { font-size: 11.5px !important; }
.v3-ent .e { padding: 16px 18px !important; }
.v3-mod { margin-top: 14px !important; gap: 10px !important; } .v3-mod .m { padding: 14px 14px !important; }
.v3-mod .m h5 { font-size: 1.08rem !important; } .v3-mod .m p { font-size: .9rem !important; } .v3-mod .m .ap { font-size: 11.5px !important; }
.tel:has(.v3-ent) .tel-band p { font-size: 1.02rem; line-height: 1.5; }
/* challenges */
.rv-chain { display: grid; grid-template-columns: repeat(3, 1fr) 1.05fr; gap: 14px; align-items: stretch; }
.rv-chain .c { position: relative; background: #fff; border: 1.5px solid var(--border); border-radius: 18px; padding: 22px 22px 20px; display: flex; flex-direction: column; gap: 10px; animation: telpop .5s var(--ease) both; animation-delay: var(--d); }
.rv-chain .c:not(.end)::after { content: '→'; position: absolute; right: -15px; top: 50%; transform: translateY(-50%); width: 28px; height: 28px; border-radius: 50%; background: #FFC401; color: #0C1442; display: grid; place-items: center; font-weight: 800; z-index: 2; font-size: 15px; }
.rv-chain .c .num { font-family: var(--disp); font-weight: 800; font-size: 46px; line-height: 1; color: #1B2D93; }
.rv-chain .c h4 { margin: 0; font-family: var(--disp); font-size: 21px; line-height: 1.2; color: #060E2B; }
.rv-chain .c p { margin: 0; font-size: 16px; line-height: 1.45; color: #2b3150; flex: 1; }
.rv-chain .c .rv-chip { background: #eef1fb; color: #1B2D93; }
.rv-chain .c.end { background: #0C1442; border-color: #0C1442; }
.rv-chain .c.end .num { color: #FFC401; } .rv-chain .c.end h4 { color: #fff; font-size: 24px; } .rv-chain .c.end p { color: rgba(255,255,255,.8); }
.rv-why { margin-top: 18px; display: grid; grid-template-columns: auto 1fr; gap: 16px; align-items: center; background: #f6f7fb; border-radius: 16px; padding: 16px 22px; font-size: 17px; line-height: 1.45; color: #2b3150; }
.rv-why b { color: #060E2B; }

/* risks and actions, requests, support: one table style */
.rv-grid { display: grid; gap: 0 18px; align-items: start; align-content: start; }
.rv-grid .h { padding-bottom: 10px; border-bottom: 2px solid var(--border); color: var(--muted); }
.rv-grid .r { display: contents; }
.rv-grid .r > * { padding: 14px 0; border-bottom: 1px solid var(--border); font-size: 16px; line-height: 1.42; color: #2b3150; animation: telpop .4s var(--ease) both; animation-delay: var(--d); }
.rv-grid .r > b { font-family: var(--disp); font-size: 18px; line-height: 1.25; color: #060E2B; }
.rv-grid .r > .ej { color: #4a4f12; } .rv-grid .h.ej { color: #6d7322; }

.rv-sup { display: grid; grid-template-columns: repeat(5, 1fr); gap: 14px; margin-bottom: 22px; }
.rv-sup div { border-radius: 18px; padding: 18px 20px; background: #0C1442; color: #fff; animation: telpop .5s var(--ease) both; animation-delay: var(--d); }
.rv-sup div b { display: block; font-family: var(--disp); font-weight: 800; font-size: 40px; line-height: 1; color: #FFC401; min-height: 40px; }
.rv-sup div small { display: block; margin-top: 10px; font-size: 14.5px; line-height: 1.35; color: rgba(255,255,255,.8); }

/* section divider */
.rv-div { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; padding: 0 140px; }
.rv-div .rv-lab { color: #FFC401; }
.rv-div h2 { margin: 18px auto 0 !important; font-size: 58px !important; max-width: 22ch !important; line-height: 1.08 !important; }
.rv-div p { margin: 22px auto 0; max-width: 52ch; font-size: 21px; line-height: 1.5; color: rgba(255,255,255,.8); }

/* hiring map */
.rv-map { display: grid; grid-template-columns: 1.35fr .65fr; gap: 28px; align-items: start; }
.rv-map svg { width: 100%; height: auto; max-height: 420px; display: block; }
.rv-map .arc { fill: none; stroke: #FFC401; stroke-width: 2; stroke-linecap: round; stroke-dasharray: 600; stroke-dashoffset: 600; animation: rvarc 1.6s var(--ease) forwards; animation-delay: var(--d); opacity: .9; }
@keyframes rvarc { to { stroke-dashoffset: 0; } }
.rv-map .src circle { fill: #fff; } .rv-map .src .halo { fill: rgba(255,196,1,.22); }
.rv-map .src text { font-family: var(--body); font-size: 15px; font-weight: 700; fill: #fff; }
.rv-map .src text.v { font-family: var(--mono); font-size: 12px; font-weight: 400; fill: rgba(255,255,255,.62); letter-spacing: .06em; }
.rv-map .hub circle.core { fill: #FFC401; } .rv-map .hub circle.ring { fill: none; stroke: #FFC401; stroke-width: 2; transform-origin: center; transform-box: fill-box; animation: rvping 2.4s ease-out infinite; }
@keyframes rvping { from { transform: scale(.6); opacity: .9; } to { transform: scale(2.4); opacity: 0; } }
.rv-map .hub text { font-family: var(--disp); font-size: 20px; font-weight: 800; fill: #FFC401; }
.rv-kpi { display: grid; gap: 10px; }
.rv-kpi div { border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.05); border-radius: 16px; padding: 10px 18px; animation: telpop .5s var(--ease) both; animation-delay: var(--d); }
.rv-kpi div b { display: block; font-family: var(--disp); font-weight: 800; font-size: 38px; min-height: 38px; line-height: 1; color: #fff; } .rv-kpi div b em { font-style: normal; color: #FFC401; }
.rv-kpi div small { display: block; margin-top: 6px; font-size: 15px; line-height: 1.4; color: rgba(255,255,255,.78); }

/* process + risks */
.rv-proc { display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; margin-bottom: 22px; }
.rv-proc div { background: #f3f5fb; border-radius: 14px; padding: 14px 12px; font-size: 15px; line-height: 1.3; color: #060E2B; font-weight: 600; text-align: center; animation: telpop .45s var(--ease) both; animation-delay: var(--d); position: relative; }
.rv-proc div small { display: block; margin-top: 4px; font-weight: 400; font-size: 13px; color: var(--muted); }
.rv-aq { display: grid; grid-template-columns: 330px 1fr; gap: 22px; align-items: start; }
.rv-aq .ex { background: #0C1442; color: #fff; border-radius: 22px; padding: 20px 22px 18px; box-shadow: 0 30px 60px -30px rgba(12,20,66,.55); }
.rv-aq .ex .rv-lab { color: rgba(255,255,255,.62); }
.rv-aq .ex .k { padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,.14); }
.rv-aq .ex .k:last-of-type { border-bottom: 0; }
.rv-aq .ex .k b { display: block; font-family: var(--disp); font-weight: 800; font-size: 36px; line-height: 1; color: #FFC401; }
.rv-aq .ex .k small { display: block; margin-top: 5px; font-size: 15px; line-height: 1.4; color: rgba(255,255,255,.8); }
.rv-aq .ex p { margin: 8px 0 0; padding: 12px 14px; border-radius: 12px; background: rgba(255,196,1,.12); font-size: 14.5px; line-height: 1.45; color: #fff; }
.rv-aq .qs { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.rv-aq .qs > div { display: grid; grid-template-columns: 44px 1fr; gap: 4px 12px; border-radius: 16px; padding: 16px 18px; background: #fff; border: 1.5px solid #dfe3f2; animation: telpop .5s var(--ease) both; animation-delay: var(--d); }
.rv-aq .qs .no { grid-row: span 2; font-family: var(--disp); font-weight: 800; font-size: 30px; line-height: 1; color: #1B2D93; }
.rv-aq .qs b { font-family: var(--disp); font-size: 19px; line-height: 1.28; color: #0C1442; }
.rv-aq .qs span { font-size: 14.5px; line-height: 1.4; color: #9b1c13; }
.rv-aq .qs span::before { content: 'Today: '; font-weight: 700; }
.rv-risk { display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px; }
.rv-risk div { border-radius: 16px; padding: 18px; background: #fff5f4; border: 1.5px solid #f6c9c4; animation: telpop .5s var(--ease) both; animation-delay: var(--d); }
.rv-risk div b { display: block; font-family: var(--disp); font-size: 18px; line-height: 1.25; color: #9b1c13; margin-bottom: 8px; }
.rv-risk div span { font-size: 15px; line-height: 1.45; color: #3b2a28; }

/* recommendations */
.rv-rec { display: grid; grid-template-columns: 1.15fr .85fr; gap: 34px; align-items: center; }
.rv-flow { display: grid; gap: 9px; }
.rv-flow > div { display: grid; grid-template-columns: 46px 1fr; gap: 16px; align-items: center; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.14); border-radius: 16px; padding: 11px 16px; animation: telpop .5s var(--ease) both; animation-delay: var(--d); }
.rv-flow > div i { font-style: normal; width: 46px; height: 46px; border-radius: 13px; background: #FFC401; color: #0C1442; display: grid; place-items: center; font-family: var(--disp); font-weight: 800; font-size: 20px; }
.rv-flow .t b { display: block; font-family: var(--disp); font-size: 19px; color: #fff; }
.rv-flow .t span { display: block; margin-top: 2px; font-size: 15.5px; line-height: 1.4; color: rgba(255,255,255,.78); }
.rv-flow.light > div { background: #fff; border-color: var(--border); } .rv-flow.light .t b { color: #060E2B; } .rv-flow.light .t span { color: #2b3150; } .rv-flow.light > div i { background: #0C1442; color: #FFC401; }
.rv-phones { display: flex; gap: 14px; justify-content: center; align-items: flex-end; }
.rv-phones img { width: 178px; border-radius: 30px; box-shadow: 0 30px 60px -24px rgba(0,0,0,.55); animation: telpop .6s var(--ease) both; }
.rv-phones img:nth-child(2) { width: 196px; animation-delay: .15s; } .rv-phones img:nth-child(3) { animation-delay: .3s; }
.rv-note { margin-top: 16px; font-size: 16px; line-height: 1.45; padding: 14px 18px; border-radius: 14px; background: rgba(255,196,1,.12); border: 1px solid rgba(255,196,1,.4); color: #fff; }
.rv-note b { color: #FFC401; }
.slide.light .rv-note { color: #3a2f00; background: #fff8dc; border-color: #f2d36b; } .slide.light .rv-note b { color: #6b5300; }
.rv-pic { position: relative; border-radius: 22px; overflow: hidden; min-height: 420px; background: linear-gradient(160deg, #2142B9, #0C1442); box-shadow: 0 30px 60px -28px rgba(12,20,66,.6); }
.rv-pic img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.rv-pic .cap { position: absolute; left: 0; right: 0; bottom: 0; padding: 60px 22px 18px; background: linear-gradient(0deg, rgba(6,14,43,.92), rgba(6,14,43,0)); color: #fff; font-size: 16px; line-height: 1.4; }
.rv-pic .cap b { color: #FFC401; }

/* Dubai Holding map */
.rv-dh { display: grid; grid-template-columns: .66fr 1.34fr; gap: 26px; align-items: start; }
.rv-dh .hub { background: #0C1442; color: #fff; border-radius: 22px; padding: 24px 26px; }
.rv-dh .hub .rv-lab { color: #FFC401; }
.rv-dh .hub h3 { margin: 8px 0 6px; font-family: var(--disp); font-size: 30px; line-height: 1.1; }
.rv-dh .hub .n { font-family: var(--disp); font-weight: 800; font-size: 50px; line-height: 1; color: #FFC401; margin-top: 14px; }
.rv-dh .hub p { margin: 8px 0 0; font-size: 16px; line-height: 1.45; color: rgba(255,255,255,.8); }
.rv-dh .hub .tot { margin-top: 16px; padding-top: 14px; border-top: 1px solid rgba(255,255,255,.16); display: grid; grid-template-columns: 1fr; gap: 12px; }
.rv-dh .hub .tot b { display: block; font-family: var(--disp); font-size: 26px; color: #fff; } .rv-dh .hub .tot small { font-size: 13.5px; color: rgba(255,255,255,.7); line-height: 1.35; display: block; }
.rv-dh .rv-grid .r > * { padding: 7px 0; font-size: 14.5px; }
.rv-dh .rv-grid .r > b { font-size: 15px; }
.rv-dh .rv-grid .r.next > b::before { content: '★ '; color: #d4a300; }

.rv-wave { font-style: normal; font-family: var(--mono); font-size: 11.5px; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; padding: 4px 9px; border-radius: 7px; white-space: nowrap; }
.rv-wave.live { background: rgba(61,190,123,.2); color: #138048; } .rv-wave.w1 { background: #FFC401; color: #0C1442; } .rv-wave.w2 { background: rgba(255,196,1,.35); color: #6b5300; } .rv-wave.w3 { background: #eef1fb; color: #1B2D93; } .rv-wave.ta { background: #f1f2f6; color: #6b7088; }
.rv-dh .rv-grid .r.lv > * { background: #fff8dc; }
.rv-dhnote { margin: 12px 0 0; font-size: 14px; line-height: 1.45; color: var(--muted); } .rv-dhnote b { color: #1B2D93; }
/* close */
.rv-close { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; align-items: start; }
.rv-close .col h3 { margin: 0 0 14px; font-family: var(--mono); font-size: 13px; letter-spacing: .12em; text-transform: uppercase; color: #FFC401; }
.rv-close .ask { background: #FFC401; border-radius: 20px; padding: 22px 24px; color: #0C1442; }
.rv-close .ask h4 { margin: 0 0 10px; font-family: var(--disp); font-size: 22px; line-height: 1.25; }
.rv-close .ask ul { margin: 0; padding-left: 20px; display: grid; gap: 7px; font-size: 17px; line-height: 1.4; }
.rv-close .then { margin-top: 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.rv-close .then div { border-radius: 16px; padding: 16px 18px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.16); }
.rv-close .then b { display: block; font-family: var(--mono); font-size: 12px; letter-spacing: .1em; text-transform: uppercase; color: #FFC401; margin-bottom: 6px; }
.rv-close .then span { font-size: 15.5px; line-height: 1.45; color: rgba(255,255,255,.85); }
.rv-close .sign { margin-top: 18px; font-size: 16px; color: rgba(255,255,255,.75); }
.rv-close .sign b { color: #fff; }
</style>`

const slide = (id: string, theme: SlideTheme, title: string, kick: string, h2: string, body: string, notes: string[], glow = false): SlideDef => ({
  id, theme, title,
  html: `${rvCss}${glow ? '<div class="glow"></div>' : ''}
  <div class="tel norail rv">
    <div class="tel-head"><div><span class="kick">${kick}</span><h2>${h2}</h2></div></div>
    ${body}
  </div>`,
  notes: n(notes),
})


// Attendance · daily people present, 1–30 Nov 2026 (goBetter attendance dashboard, all sites and contracts).
const NOV = [11.88, 15.32, 15.57, 15.61, 15.54, 14.98, 11.9, 12.2, 15.1, 15.36, 15.33, 15.37, 14.52, 11.49, 12.38, 15.53, 15.7, 15.65, 15.6, 15.04, 12.03, 12.33, 15.58, 15.16, 15.23, 15.25, 14.74, 11.34, 11.74, 14.67]
const attChart = (() => {
  const W = 400, H = 58, lo = 10.5, hi = 16.2
  const pt = (v: number, i: number) => [Math.round((i / (NOV.length - 1)) * W * 10) / 10, Math.round((H - ((v - lo) / (hi - lo)) * H) * 10) / 10]
  const pts = NOV.map(pt)
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ')
  const [px, py] = pts[16]
  return `<svg class="rv-att" viewBox="-4 -22 ${W + 8} ${H + 44}" role="img" aria-label="People present each day in November 2026">
    <path class="area" d="${line} L${W},${H} L0,${H} Z"/>
    <path class="ln" d="${line}"/>
    <circle cx="${px}" cy="${py}" r="5" class="pk"/><text x="${px}" y="${py - 10}" text-anchor="middle" class="pkt">15,700 · 17 Nov</text>
    <text x="0" y="${H + 18}" class="ax">1 Nov</text><text x="${W}" y="${H + 18}" text-anchor="end" class="ax">30 Nov</text>
    <text x="${W / 2}" y="${H + 18}" text-anchor="middle" class="ax">dips are weekends</text>
  </svg>`
})()

/* ---------------- Part 1 · the relationship and the live project ---------------- */

export const rvCover: SlideDef = {
  id: 'rv1', theme: 'darker', title: 'Ejadah on goBetter',
  html: `${rvCss}
  <div class="tel norail rv rv-cv"><div class="rv-cover">
    <div class="l">
      <div class="brand"><i></i>goBetter × Ejadah · Dubai Holding leadership review · December 2026</div>
      <h1 class="rv-in" style="--d:.1s">Ejadah is running<em>on goBetter now.</em></h1>
      <p class="sub rv-in" style="--d:.25s">Built with your HR, Operations and IT teams, one company, one contract and one site at a time.</p>
      <div class="stats">
        <div class="rv-in" style="--d:.4s"><b>23,277</b><small>people<br>on goBetter</small></div>
        <div class="rv-in" style="--d:.5s"><b>855</b><small>sites<br>live</small></div>
        <div class="rv-in" style="--d:.6s"><b>368</b><small>contracts<br>live</small></div>
        <div class="rv-in" style="--d:.7s"><b>1.2M</b><small>attendance logs<br>every month</small></div>
      </div>
    </div>
    <div class="pic">
      <div class="orb">
        <i class="ring r1"></i><i class="ring r2"></i><i class="ring r3"></i>
        <div class="core"><b>goBetter</b><small>one record</small></div>
        <span class="co c1"><em></em>Idama</span><span class="co c2"><em></em>Arkan</span><span class="co c3"><em></em>Shabaka (Onit)</span>
      </div>
      <img src="${IMG}rv-hero.jpg" alt="" onerror="this.remove()">
    </div>
  </div>
  <div class="rv-journey">
    <div style="--d:.6s"><b>May 2024</b><span>Your IT team’s questions on replacing time and attendance</span></div>
    <div style="--d:.75s"><b>Jul 2025</b><span>Legal and data review with your team</span></div>
    <div style="--d:.9s"><b>Dec 2025</b><span>Requirements signed off with HR and Operations</span></div>
    <div style="--d:1.05s"><b>2026</b><span>Live at Idama, Arkan and Shabaka (Onit)</span></div>
    <div class="now" style="--d:1.2s"><b>Today</b><span>Finishing the switch-off, and what comes next</span></div>
  </div></div>`,
  notes: n([
    '<b>Open slowly.</b> “Ejadah is running on goBetter now. That happened because your HR, Operations and IT teams built it with us, company by company.”',
    'Walk the line at the bottom: from your IT team’s first questions in May 2024 to three companies live today. Thank them by name if they are in the room.',
    '“Today is mostly about this project: where it stands, what is still open, and how we are handling it. At the end, two ideas based on your own hiring data.”',
    'Figures from the goBetter data, Nov 2026: 23,277 active users onboarded, 855 sites, 368 contracts, about 1.2 million attendance logs synced a month (July–November average). Confirm the go-live month.',
  ]),
}

export const rvStatus = slide('rv2', 'light', 'Overall status',
  'Part 1 · where we are together · overall status',
  'Six modules, 855 sites, every day. <em>What is live, and at what scale.</em>',
  `<div class="rv-st">
    <div class="rv-tbl">
      <div class="h rv-lab">What is live</div><div class="h rv-lab">Where</div><div class="h rv-lab">Status</div>
      ${[
        ['Contracts and sites', 'Idama · Arkan · Shabaka (Onit)', 'lv', 'Live'],
        ['Staffing requests', 'Idama · Arkan · Shabaka (Onit)', 'lv', 'Live'],
        ['Onboarding', 'Local and overseas joiners', 'lv', 'Live'],
        ['Deployment and transfers', 'Idama · Arkan · Shabaka (Onit)', 'lv', 'Live'],
        ['Attendance and month lock', 'UNIS terminals and the mobile app', 'lv', 'Live'],
        ['Reports and dashboards', '24 standard reports, scoped by site', 'lv', 'Live'],
        ['Oracle Fusion and UNIS', 'Employees in, attendance out to payroll', 'lv', 'Live'],
        ['Costing API integrations', 'Costing, employee creation, overtime', 'wip', 'Awaiting UAT'],
      ].map(([f, w, c, s], i) => `<div class="r"><b style="--d:${0.06 + i * 0.05}s">${f}</b><span style="--d:${0.06 + i * 0.05}s">${w}</span><span style="--d:${0.06 + i * 0.05}s"><em class="rv-chip ${c}">${s}</em></span></div>`).join('')}
    </div>
    <div class="rv-usage rv-in" style="--d:.3s">
      <div class="rv-lab">Ejadah on goBetter · November 2026</div>
      <div class="big"><b>23,277</b><small>active users onboarded</small></div>
      <div class="g">
        ${[['4', 'entities'], ['368', 'contracts'], ['855', 'sites'], ['17,424', 'people deployed, including 308 outsourced'], ['465', 'waiting to be deployed'], ['20,578', 'people marked attendance in November']].map(([v, l]) => `<div><b>${v}</b><small>${l}</small></div>`).join('')}
      </div>
    </div>
  </div>`,
  [
    '“This is the whole project on one page. Everything in green runs every day.”',
    'Read the big number, then sites and contracts: “23,277 people, 855 sites, 368 contracts. Every one of them set up with your teams.”',
    'All figures are from the goBetter data for November 2026.',
    'Confirm every row is live in all three companies. The costing API integrations are built and waiting for UAT sign-off; the open-challenges slide is about them.',
  ])

// Monthly adoption, Jul–Nov 2026 (goBetter data shared 4 Dec): active employees and people marking attendance.
const MONTHS: [string, number, number, number][] = [
  ['Jul', 18172, 11753, 1150330], ['Aug', 18544, 18501, 1125782], ['Sep', 19671, 19036, 1142196], ['Oct', 21965, 20877, 1236119], ['Nov', 23090, 20578, 1196642],
]
const k = (v: number) => (v / 1000).toFixed(1) + 'K'
const adoptBars = (() => {
  const W = 640, H = 300, top = 26, max = 24000, gw = W / MONTHS.length, bw = 46
  const y = (v: number) => top + (H - top) * (1 - v / max)
  return `<svg class="rv-bars" viewBox="0 0 ${W} ${H + 56}" role="img" aria-label="Active employees and people marking attendance, July to November 2026">
    ${[6000, 12000, 18000, 24000].map((g) => `<line x1="0" x2="${W}" y1="${y(g)}" y2="${y(g)}" class="grid"/><text x="0" y="${y(g) - 5}" class="gl">${g / 1000}K</text>`).join('')}
    ${MONTHS.map(([m, a, u], i) => {
      const cx = gw * i + gw / 2 + 14
      return `<g style="--d:${0.15 + i * 0.12}s">
        <rect class="ba" x="${cx - bw - 3}" y="${y(a)}" width="${bw}" height="${H - y(a)}" rx="6"/>
        <rect class="bu" x="${cx + 3}" y="${y(u)}" width="${bw}" height="${H - y(u)}" rx="6"/>
        <text x="${cx - bw / 2 - 3}" y="${y(a) - 8}" class="va">${k(a)}</text>
        <text x="${cx + bw / 2 + 3}" y="${y(u) - 8}" class="vu">${k(u)}</text>
        <text x="${cx}" y="${H + 24}" class="m">${m}</text>
        <text x="${cx}" y="${H + 46}" class="p">${Math.round((u / a) * 100)}%</text>
      </g>`
    }).join('')}
  </svg>`
})()

export const rvAdoption = slide('rv2b', 'darker', 'Adoption',
  'Part 1 · where we are together · adoption since go-live',
  'In July, 11,753 people marked attendance on goBetter. <em>In November, 20,578 did.</em>',
  `<div class="rv-ad">
    <div class="rv-in" style="--d:.05s">
      <div class="rv-leg"><span><i class="a"></i>Active employees</span><span><i class="u"></i>Marking attendance</span><span class="pc">% of active employees marking attendance</span></div>
      ${adoptBars}
    </div>
    <div>
      <div class="rv-kpi">
        <div style="--d:.2s"><b>+27<em>%</em></b><small>active employees, July to November (18,172 → 23,090)</small></div>
        <div style="--d:.3s"><b>5.85<em>M</em></b><small>attendance logs synced since July, about 1.2 million a month</small></div>
      </div>
      <div class="rv-day rv-in" style="--d:.4s">
        <div class="rv-lab">People at work each day · November</div>
        ${attChart}
        <p><b>15,300</b> on an average weekday · peak <b>15,700</b> on 17 Nov</p>
      </div>
    </div>
  </div>`,
  [
    '“This is the part we are proudest of. In July, 11,753 people marked attendance. By November it was over 20,000, out of 23,000 active employees.”',
    'July was the first month of go-live. From August, almost everyone active was marking attendance on goBetter.',
    'If asked about November at 89%: new joiners in onboarding and people on leave are active but do not mark attendance yet. Confirm this reading with Javeed before the meeting.',
  ], true)

export const rvChallenges = slide('rv3', 'light', 'Open challenges',
  'Part 1 · open challenges · full go-live and legacy shutdown',
  'Time and attendance is live. <em>Two steps remain before full go-live and switching off the legacy system.</em>',
  `<div class="rv-two">
    ${[
      ['01', 'Costing API integrations', 'Ready · waiting for UAT sign-off', 'The costing, employee-creation and overtime APIs are built and ready. They are waiting for sign-off in user acceptance testing.', 'Costing cannot run from goBetter yet. The legacy system stays on until both systems have run one month side by side.',
        ['Agree a UAT sign-off date with your team', 'Close open UAT defects together, every day', 'Run one month in both systems and reconcile the costing output', 'Switch off the legacy system once the reconciliation is signed off']],
      ['02', 'Ethical Hiring', 'Overseas flow received · HR workshop set for 10 Dec', 'We have your workflow for overseas hires. The direct-hire requirements workshop with your HR team is scheduled for 10 December.', 'The direct-hire part cannot be built yet, so the Ethical Hiring change cannot be delivered in full.',
        ['Hold the direct-hire requirements workshop with HR (10 Dec)', 'Build the overseas flow now, in parallel', 'Freeze the direct-hire requirements and sign off the solution document', 'Deliver the direct-hire flow in the next sprint after sign-off']],
    ].map(([no, h, st, status, impact, plan], i) => `<div class="cd" style="--d:${0.1 + i * 0.15}s">
      <div class="hd"><span class="no">${no}</span><div><h4>${h}</h4><em class="rv-chip wip">${st}</em></div></div>
      <div class="si"><div><b>Where it stands</b><span>${status}</span></div><div><b>What it holds up</b><span>${impact}</span></div></div>
      <div class="pl"><b class="rv-lab">Plan</b><ol>${(plan as string[]).map((x) => `<li>${x}</li>`).join('')}</ol></div>
    </div>`).join('')}
  </div>
  <div class="rv-askbar rv-in" style="--d:.5s"><b>What we ask today</b><span>Committed dates for the costing API UAT sign-off and for freezing the direct-hire requirements.</span></div>`,
  [
    'Say it plainly: “Time and attendance is live. Two things stand between us and switching off the old system, and we finish both together.”',
    'Costing APIs: the costing, employee-creation and overtime integrations are ready on our side. The step left is UAT sign-off with Noman’s team, then one month run in both systems. Say “costing API”, not payroll: goBetter does not run Ejadah’s payroll.',
    'Ethical Hiring: we have the overseas workflow and are building it now. The direct-hire requirements are the missing piece; propose a workshop date with HR in the room.',
    'Ask for both dates directly. If the sponsor is present, ask them to commit the dates.',
  ])

export const rvTrack = slide('rv4', 'light', 'Risks and support',
  'Part 1 · risks and actions',
  'What could slow us down, <em>and what each side does about it.</em>',
  `<div class="rv-trk" style="grid-template-columns:1fr">
    <div class="rv-grid sm" style="grid-template-columns:1fr 1.3fr 1.3fr">
      <div class="h rv-lab">Risk</div><div class="h rv-lab">What we do</div><div class="h rv-lab ej">What we need from you</div>
      ${[
        ['UAT sign-off slips', 'Daily joint triage to close open UAT defects.', `A committed UAT sign-off date: ${B}`],
        ['Costing output differs between systems', 'Reconcile both systems line by line; fix gaps the same week.', 'Finance sign-off on the reconciliation.'],
        ['Direct-hire requirements arrive late', 'Build the overseas flow now, so only direct hire waits.', 'Attend the 10 Dec workshop and freeze the requirements.'],
        ['Day-to-day issues build up', 'A weekly review of open issues with your team.', 'One point of contact at each company.'],
      ].map(([a, b, c], i) => `<div class="r"><b style="--d:${0.08 + i * 0.06}s">${a}</b><span style="--d:${0.08 + i * 0.06}s">${b}</span><span class="ej" style="--d:${0.08 + i * 0.06}s">${c}</span></div>`).join('')}
    </div>
  </div>
  <div class="rv-foot" style="margin-top:12px">We send a short status note every week until the legacy system is switched off.</div>`,
  [
    '“Here is what could slow us down, and what each side does about it.”',
    'Ask for the dates and names in the third column in the room.',
  ])

export const rvRequests = slide('rv6', 'light', 'New requests',
  'Part 1 · your new development requests',
  'What you have asked us to build since go-live, <em>and our plan for each.</em>',
  `<div class="rv-grid sm" style="grid-template-columns:1fr 1.15fr 1.15fr 1.15fr 1.1fr">
    <div class="h rv-lab">Request</div><div class="h rv-lab">What we know</div><div class="h rv-lab">What we are doing</div><div class="h rv-lab">Our plan</div><div class="h rv-lab ej">What we need from you</div>
    ${[
      ['Ethical Hiring · overseas hires', 'Your workflow for overseas hires is received.', 'Building it now.', `Delivered by ${B}.`, 'Review and test it with us.'],
      ['Ethical Hiring · direct hires', 'Requirements not yet shared.', 'Setting up a requirements workshop with HR.', 'Built in the next sprint after the solution document is signed off.', 'The requirements, then sign-off.'],
      [`${B}`, `Raised by ${B}. Scoped and estimated.`, 'Waiting for your approval.', `Built and live by ${B} after approval.`, 'Approval of the estimate.'],
    ].map((r, i) => `<div class="r">${r.map((c, k) => k === 0 ? `<b style="--d:${0.08 + i * 0.08}s">${c}</b>` : `<span${k === 4 ? ' class="ej"' : ''} style="--d:${0.08 + i * 0.08}s">${c}</span>`).join('')}</div>`).join('')}
  </div>
  <div class="rv-foot" style="margin-top:14px">Anything missing from this list, tell us today and we add it.</div>`,
  [
    'Ethical Hiring is the main request: the overseas part is being built, the direct-hire part waits on requirements.',
    'Fill the third row (the request waiting for approval) and the dates from Vishal before the meeting.',
  ])

/* ---------------- Part 2 · what your hiring data says ---------------- */

export const rvDivider: SlideDef = {
  id: 'rv7', theme: 'darker', title: 'Part 2',
  html: `${rvCss}<div class="glow"></div>
  <div class="tel norail rv"><div class="rv-div">
    <span class="rv-lab rv-in">Part 2 · what your own data says</span>
    <h2 class="rv-in" style="--d:.15s">Most of your frontline is recruited abroad, <em>far from the sites they will serve.</em></h2>
    <p class="rv-in" style="--d:.3s">goBetter records where each worker comes from. We looked at that first, then at how hiring works today, and only then at what would help.</p>
  </div></div>`,
  notes: n([
    '“Now a short second part. Not a product pitch: we looked at your own hiring.”',
    'The meeting mentioned about 1,000 hires a month; it is not on the slides because the data we have does not confirm it.',
  ]),
}

// Rough projection over lon -5..127, lat -3..38, on a 760 x 380 canvas.
// Counts: goBetter bulk upload of 2,520 workers, 4 Dec 2026 (nationality totals only; no personal data kept).
const P = (lon: number, lat: number) => [Math.round((lon + 5) * 5.75), Math.round((38 - lat) * 9.2)]
const DXB = P(55.3, 25.2)
const SOURCES: [string, number, number, number, number, number][] = [
  // name, lon, lat, label dx, label dy
  ['India', 77, 20, 14, 6, 910], ['Nepal', 84.5, 28.2, 12, -12, 623], ['Ghana', -1, 7.9, 14, 6, 286], ['Uganda', 32.3, 1.4, -92, -4, 252],
  ['Pakistan', 69, 30, -86, -16, 240], ['Bangladesh', 90.4, 23.7, 14, 10, 61], ['Kenya', 37.9, 0.2, 14, 6, 34], ['Philippines', 121, 13, -96, 26, 16],
]
const arc = ([x1, y1]: number[], [x2, y2]: number[]) => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - Math.max(40, Math.abs(x1 - x2) * 0.28)
  return `M${x1},${y1} Q${mx},${my} ${x2},${y2}`
}
const dots = (() => {
  let s = ''
  for (let x = 6; x < 760; x += 16) for (let y = 6; y < 380; y += 16) s += `<circle cx="${x}" cy="${y}" r="1.3"/>`
  return s
})()
const mapSvg = `<svg viewBox="0 0 760 370" role="img" aria-label="Where Ejadah's hires come from">
  <g fill="rgba(255,255,255,.08)">${dots}</g>
  ${SOURCES.map(([, lo, la], i) => `<path class="arc" style="--d:${0.3 + i * 0.12}s" d="${arc(P(lo, la), DXB)}"/>`).join('')}
  ${SOURCES.map(([nm, lo, la, dx, dy, c]) => { const [x, y] = P(lo, la); const r = 4 + Math.sqrt(c) / 2.4; return `<g class="src"><circle class="halo" cx="${x}" cy="${y}" r="${r + 6}"/><circle cx="${x}" cy="${y}" r="${Math.min(r, 9)}"/><text x="${x + dx}" y="${y + dy}">${nm}</text><text class="v" x="${x + dx}" y="${y + dy + 16}">${c.toLocaleString('en-US')} workers</text></g>` }).join('')}
  <g class="hub"><circle class="ring" cx="${DXB[0]}" cy="${DXB[1]}" r="12"/><circle class="core" cx="${DXB[0]}" cy="${DXB[1]}" r="8"/><text x="${DXB[0] - 52}" y="${DXB[1] - 22}">Dubai</text></g>
</svg>`

export const rvHiringMap = slide('rv8', 'darker', 'Where your workforce comes from',
  'Part 2 · where your workforce comes from',
  'Your workforce comes from 30 countries. <em>Most recent joiners were recruited abroad.</em>',
  `<div class="rv-map">
    <div class="rv-in" style="--d:.1s">${mapSvg}</div>
    <div class="rv-kpi">
      <div style="--d:.2s"><b>99.8<em>%</em></b><small>from outside the UAE, across 30 nationalities</small></div>
      <div style="--d:.3s"><b>83<em>%</em></b><small>of September–November joiners recruited overseas (346 of 419)</small></div>
      <div style="--d:.4s"><b>Ghana</b><small>the largest source of recent joiners (166), ahead of India (139) and Nepal (93)</small></div>
      <div style="--d:.5s"><b>48<em>%</em></b><small>are cleaners or security guards</small></div>
    </div>
  </div>
  <div class="rv-foot" style="margin-top:4px">2,520 workers in the goBetter upload of 4 Dec 2026, by nationality; plus Sri Lanka, Nigeria, Egypt and 19 more. goBetter records each worker from arrival; agency selection and pre-hiring run offline, so agencies per country are not yet tracked.</div>`,
  [
    '“goBetter records where every worker comes from. In this group of 2,520, almost everyone came from outside the UAE.”',
    'The point for Part 2: recent joiners are mostly recruited abroad (83% of September–November joiners), so interviews, waiting and induction all happen far from the site.',
    'These figures come from one upload of 2,520 workers, not the whole 23,277. Say “in this group” if asked.',
  ], true)

export const rvAgencyQs = slide('rv8b', 'light', 'Questions about hiring abroad',
  'Part 2 · what your data cannot answer yet',
  'Most new joiners come through agencies abroad. <em>Six questions your data cannot answer today.</em>',
  `<div class="rv-aq">
    <div class="ex rv-in" style="--d:.1s">
      <div class="rv-lab">One example · Ghana</div>
      <div class="k"><b>286</b><small>workers from Ghana on goBetter</small></div>
      <div class="k"><b>166</b><small>of them joined in September–November</small></div>
      <div class="k"><b>${B}</b><small>agencies hired them</small></div>
      <p>goBetter sees each worker only after they reach the camp. Everything before that, from requirement to flight, runs offline.</p>
    </div>
    <div class="qs">
      ${[
        ['Which agency sends you the best workers?', 'we hold the agency list, not how each one performs.'],
        ['Does every agency interview and select the same way?', 'each agency runs its own process.'],
        ['Do candidates know the job they will do in Dubai?', 'not checked before they fly.'],
        ['How many selected people never arrive, and why?', 'not recorded; pre-arrival steps run offline.'],
        ['How long from your requirement to the first shift?', 'the date you asked an agency is not in any system.'],
        ['Is the offline pre-hiring and onboarding work worth the effort?', 'no one can measure it yet.'],
      ].map(([q, t], i) => `<div style="--d:${0.2 + i * 0.07}s"><em class="no" style="font-style:normal">0${i + 1}</em><b>${q}</b><span>${t}</span></div>`).join('')}
    </div>
  </div>
`,
  [
    '“Take Ghana. 286 workers, 166 in the last three months alone. How many agencies sent them, and which one sends the best people?”',
    'Ask the questions; do not answer them. The point is that Ejadah knows the worker only after arrival.',
    'Fill the blank with the number of agencies behind the Ghana joiners (Javeed can pull it from agency tags; only profiles created on goBetter since go-live carry an agency).',
    'Then: “Here is how we understand the process today, and where these questions come from.”',
  ])

export const rvProcess = slide('rv9', 'light', 'How hiring works today',
  'Part 2 · how hiring works today, and where it can go wrong',
  'Hiring from abroad takes weeks between interview and first shift. <em>That is where most of the risk sits.</em>',
  `<div>
    <div class="rv-lab" style="color:var(--muted);margin-bottom:10px">How it works today · as we understand it</div>
    <div class="rv-proc">
      ${[['Agency sources', 'in the home country'], ['Interview', 'by the agency or by video'], ['Offer', 'conditional'], ['Clearance', 'UAE security'], ['Visa and ticket', 'weeks of waiting'], ['Arrival', 'camp and documents'], ['First shift', 'on site']].map(([a, b], i) => `<div style="--d:${0.05 + i * 0.05}s">${a}<small>${b}</small></div>`).join('')}
    </div>
    <div class="rv-lab" style="color:#9b1c13;margin-bottom:10px">The risks of hiring remotely</div>
    <div class="rv-risk">
      ${[
        ['Skills checked once', 'The interview happens far away, often by the agency, and is hard to repeat.'],
        ['Drop-off before arrival', 'Some people accept an offer and never arrive. The slot and the weeks are lost.'],
        ['Silence while waiting', 'Weeks pass between offer and flight with little contact from Ejadah.'],
        ['Agencies hard to compare', 'Quality and speed differ by agency and country, and are hard to see side by side.'],
        ['Day one is the first lesson', 'New joiners learn Dubai rules and Ejadah policies only after they land.'],
      ].map(([b, s], i) => `<div style="--d:${0.4 + i * 0.07}s"><b>${b}</b><span>${s}</span></div>`).join('')}
    </div>
  </div>
  <div class="rv-foot" style="margin-top:12px">Process as we understand it from working with your teams; we confirm it with HR.</div>`,
  [
    '“This is how we understand hiring works today. Correct us where it is different.”',
    'Go through the five risks briefly. Ask which one costs them most. That answer decides which recommendation to start with.',
  ])

export const rvHire = slide('rv10', 'darker', 'Recommendation 1 · Hire',
  'Part 2 · recommendation 1 · Hire',
  'One interview process, wherever the candidate is. <em>We can run it all the way to onboarding.</em>',
  `<div class="rv-rec">
    <div>
      <div class="rv-flow">
        ${[
          ['Scan a QR code', 'At an agency drive abroad, at a camp, or on a poster. No app needed.'],
          ['Short assessment', 'The same questions for every candidate for that role, in their language.'],
          ['Interview by bot', 'A structured first interview, scored the same way every time. Your recruiters decide.'],
          ['Straight into onboarding', 'Selected candidates, with documents uploaded on WhatsApp, move into the onboarding you already run on goBetter.'],
        ].map(([b, s], i) => `<div style="--d:${0.1 + i * 0.08}s"><i>${i + 1}</i><div class="t"><b>${b}</b><span>${s}</span></div></div>`).join('')}
      </div>
      <div class="rv-note"><b>Agencies use the same QR code and interview.</b> You see every candidate, from every agency, scored the same way.</div>
    </div>
    <div class="rv-phones">
      <img src="assets/product/ejadah/final/ej-wa-apply-1-en.webp" alt="">
      <img src="assets/product/ejadah/final/ej-wa-apply-2.webp" alt="">
      <img src="assets/product/ejadah/final/ej-wa-apply-3.webp" alt="">
    </div>
  </div>`,
  [
    '“Our first recommendation answers the first three risks: one way of interviewing, wherever the candidate is.”',
    'Then open the demo on the next slide.',
  ])

export const rvSkilling = slide('rv11', 'light', 'Recommendation 2 · Skilling',
  'Part 2 · recommendation 2 · Skilling before arrival',
  'Use the weeks of waiting. <em>New joiners learn Dubai and Ejadah before they land.</em>',
  `<div class="rv-rec" style="grid-template-columns:1fr 1fr">
    <div>
      <div class="rv-flow light">
        ${[
          ['Before they fly', 'Dubai culture and rules, Ejadah benefits and policies, camp life. Short lessons on the phone, in their language.'],
          ['After they land', 'Induction, safety and trade courses, with results visible before deployment.'],
          ['While they work', 'Upskilling for the next role, and refreshers when certificates expire.'],
          ['Every day', 'Announcements, surveys and a simple way to raise a grievance.'],
        ].map(([b, s], i) => `<div style="--d:${0.1 + i * 0.08}s"><i>${i + 1}</i><div class="t"><b>${b}</b><span>${s}</span></div></div>`).join('')}
      </div>
      <div class="rv-note"><b>Same app, same record.</b> Workers already have goBetter. Training results sit on the record you use for deployment.</div>
    </div>
    <div class="rv-pic rv-in" style="--d:.2s">
      <img src="${IMG}rv-prearrival.jpg" alt="" onerror="this.remove()">
      <div class="cap">Waiting for a visa becomes <b>the first week of training.</b></div>
    </div>
  </div>`,
  [
    '“The second recommendation answers the last two risks. The weeks between offer and flight become training time.”',
    'Keep it to one minute. If they want detail, the Skilling backup slides are behind the close.',
  ])

export const rvGroup = slide('rv12', 'light', 'Across Dubai Holding',
  'Part 2 · growing together · across Dubai Holding',
  'One shared platform for a connected Dubai Holding workforce, <em>growing wave by wave.</em>',
  `<div class="rv-dh">
    <div class="hub rv-in" style="--d:.05s">
      <div class="rv-lab">Live today</div>
      <h3>Ejadah</h3>
      <p>Idama · Arkan · Shabaka (Onit), deploying staff across Dubai Holding.</p>
      <div class="n">23,277</div>
      <p>people on goBetter, across 855 sites</p>
      <div class="tot">
        <div><b>~17,000–21,000</b><small>across other group companies that can join the same platform</small></div>
        <div><b>~40,000–44,000</b><small>Dubai Holding frontline, indicative</small></div>
      </div>
    </div>
    <div><div class="rv-grid sm" style="grid-template-columns:1.15fr 1.5fr .95fr .7fr">
      <div class="h rv-lab">Business line</div><div class="h rv-lab">Company</div><div class="h rv-lab">Est. workforce</div><div class="h rv-lab">Stage</div>
      ${[
        ['FM and security', 'Ejadah · Arkan · Shabaka', '23,277', 'live', 'Live'],
        ['Hospitality', 'Jumeirah', '~11,000+', 'w1', 'Wave 1'],
        ['Real estate', 'Nakheel', '~900–1,900', 'w2', 'Wave 2'],
        ['Real estate', 'Meraas', '~1,200', 'w2', 'Wave 2'],
        ['Real estate', 'Dubai Properties', '~1,200', 'w2', 'Wave 2'],
        ['Entertainment', 'Global Village, DPR and others', '~2,000–5,000', 'w3', 'Wave 3'],
        ['Asset management', 'TECOM Group', '~285', 'w3', 'Wave 3'],
        ['Asset management', 'Dubai Retail · REIT', 'Not disclosed', 'w3', 'Wave 3'],
        ['Investments, land', 'Investments · Land estates', 'Small · not disclosed', 'ta', 'To assess'],
      ].map(([l, c, w, k, st], i) => `<div class="r ${k === 'live' ? 'lv' : ''}"><b style="--d:${0.08 + i * 0.04}s">${l}</b><span style="--d:${0.08 + i * 0.04}s">${c}</span><span style="--d:${0.08 + i * 0.04}s">${w}</span><span style="--d:${0.08 + i * 0.04}s"><em class="rv-wave ${k}">${st}</em></span></div>`).join('')}
    </div>
    <p class="rv-dhnote"><b>One group-wide workforce view, on a platform that grows with the group.</b> Headcounts outside Ejadah are indicative estimates; entertainment is not split by company.</p></div>
  </div>`,
  [
    '“Ejadah already supplies people across Dubai Holding. What you built here can be reused, one wave at a time.”',
    'Wave 1 is Jumeirah, the largest workforce after Ejadah. Wave 2 is real estate, closest to how Ejadah works. Wave 3 is entertainment and asset management.',
    'Ejadah’s 23,277 is live goBetter data; everything else is an estimate. Emaar is not a subsidiary (Dubai Holding is the majority shareholder). Leave it off unless asked.',
  ])

export const rvClose: SlideDef = {
  id: 'rv13', theme: 'darker', title: 'Next steps',
  html: `${rvCss}<div class="glow"></div>
  <div class="tel norail rv">
    <div class="tel-head"><div><span class="kick">Next steps</span><h2>We finish what we started together. <em>Then we build on it.</em></h2></div></div>
    <div class="rv-close">
      <div class="col">
        <h3>Today, from you</h3>
        <div class="ask rv-in" style="--d:.1s">
          <h4>Two dates, then the people to meet them</h4>
          <ul>
            <li>A date for the costing API UAT sign-off</li>
            <li>A date to freeze the direct-hire requirements after the 10 Dec workshop</li>
            <li>Finance owners to sign off the reconciliation</li>
            <li>A point of contact for day-to-day issues</li>
          </ul>
        </div>
      </div>
      <div class="col">
        <h3>Then, when you are ready</h3>
        <div class="then">
          <div class="rv-in" style="--d:.25s"><b>Hire</b><span>Try the QR and interview flow on one upcoming drive.</span></div>
          <div class="rv-in" style="--d:.35s"><b>Skilling</b><span>Pre-arrival training for one batch waiting for visas.</span></div>
        </div>
        <div class="then" style="grid-template-columns:1fr">
          <div class="rv-in" style="--d:.45s"><b>Dubai Holding</b><span>Complete the company list together and agree the first one to follow Ejadah.</span></div>
        </div>
        <p class="sign">Thank you for building this with us. · <b>anuj.saxena@betterplace.co.in</b></p>
      </div>
    </div>
  </div>`,
  notes: n([
    'Ask for the two dates first, then the names. Stop and write them down.',
    'Hire, Skilling and the group step come after full go-live, when they are ready.',
    'Close with thanks to the teams who built this. Price, if asked: per active worker per month, proposal once scope is agreed.',
  ]),
}
