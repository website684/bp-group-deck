import type { SlideDef } from '../lib/types'
import { icons } from './html'
import { bar, row, problemSlide, plainSlide, phoneShots, shot } from './story-kit'
import { ejadahSlides } from './ejadah'

// EJADAH V2 · status-first cut (4 Dec 2026 review, presented by Pravin): what is live, what is pending, your
// requests, then Hire and Skilling. Earlier: founder-presented cut (Dec 2026). Nine live slides + one optional Dubai Holding slide,
// 12 slides, no appendix: every section of Rahul's original pptx repurposed. Built from the user's brief (via ChatGPT) with our own calls:
// Hire first in the story, Skilling first in the rollout, two decisions at the close, one guided Hire
// demo at /studio/ejadah (source clients/ejadah-prototype) with a static fallback on the slide.
// Status words: Live at Ejadah · Ready to switch on · Set up in the pilot. Confident framing: the
// capabilities work today (user, 2 Dec 2026); the pilot configures them for Ejadah. Talk tracks on N.

const PROTO = 'ejadah/index.html#/app/hire?intro=1&t=0'
// Deep links into the prototype's guided tour (step numbers match clients/ejadah-prototype/src/tour.tsx)
const demoLink = (hash: string, label = 'Show in the demo') => `<a class="v2-dl" href="ejadah/index.html#${hash}" target="_blank" rel="noopener">▶ ${label}</a>`
const n = (lines: string[]) => `<ul>${lines.map((l) => `<li>${l}</li>`).join('')}</ul>`
const E = 'assets/product/ejadah/final/ej-'

// V1's shared CSS lives in its cover slide; carry it over (story classes used here).
const v1 = new Map(ejadahSlides.map((s) => [s.id, s]))
const cssBlocks = (v1.get('ej1')!.html.match(/<style>[\s\S]*?<\/style>/g) || []).join('')
const css = `${cssBlocks}<style>
.v2-dec { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 22px; }
.v2-dec .d { border-radius: 16px; padding: 16px 18px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.14); animation: telpop .5s var(--ease) both; animation-delay: var(--d); }
.v2-dec .d .k { font-family: var(--mono); font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: var(--yellow); }
.v2-dec .d h4 { margin: 6px 0 4px; font-family: var(--disp); font-size: 1.15rem; color: #fff; }
.v2-dec .d p { margin: 0; font-size: .88rem; line-height: 1.45; color: rgba(255,255,255,.75); }
.v2-live { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin-top: 18px; font-family: var(--mono); font-size: 11px; letter-spacing: .06em; color: rgba(255,255,255,.55); text-transform: uppercase; }
.v2-live span { background: rgba(61,190,123,.16); color: #7ee6ac; border-radius: 999px; padding: 4px 10px; text-transform: none; letter-spacing: 0; font-family: var(--font); font-size: 12.5px; font-weight: 600; }
.v2-flow { display: grid; grid-template-columns: repeat(7, 1fr); gap: 10px; position: relative; padding-top: 30px; }
.v2-flow::before { content: ""; position: absolute; left: 4%; right: 4%; top: 12px; height: 2px; background: linear-gradient(90deg, var(--navy), var(--teal)); }
.v2-flow .s { border-radius: 16px; padding: 18px 14px 14px; background: #fff; border: 1px solid var(--border); position: relative; min-height: 210px; display: flex; flex-direction: column; animation: telpop .5s var(--ease) both; animation-delay: var(--d); }
.v2-flow .s::before { content: attr(data-n); position: absolute; top: -30px; left: 50%; transform: translateX(-50%); width: 26px; height: 26px; border-radius: 50%; background: var(--navy); color: #fff; font-family: var(--mono); font-size: 11px; font-weight: 700; display: grid; place-items: center; box-shadow: 0 0 0 4px #fff; }
.v2-flow .s.add { border: 2px solid var(--yellow); background: #fffbea; } .v2-flow .s.add::before { background: var(--yellow); color: var(--ink); }
.v2-flow .s h4 { margin: 0; font-family: var(--disp); font-size: 1.05rem; color: var(--ink); line-height: 1.2; }
.v2-flow .s p { margin: 8px 0 0; font-size: .8rem; line-height: 1.42; color: var(--text); flex: 1; }
.v2-flow .s .c { margin-top: 10px; font-family: var(--mono); font-size: 10.5px; letter-spacing: .05em; text-transform: uppercase; padding: 5px 6px; border-radius: 7px; text-align: center; font-weight: 700; }
.v2-flow .s .c.live { background: rgba(61,190,123,.18); color: #1a8f52; } .v2-flow .s .c.add { background: var(--yellow); color: var(--ink); }
.v2-leg { display: flex; gap: 16px; flex-wrap: wrap; margin-top: 14px; font-size: .82rem; color: var(--text); }
.v2-leg i { display: inline-block; width: 11px; height: 11px; border-radius: 3px; margin-right: 6px; vertical-align: -1px; }
.v2-src { display: flex; height: 12px; border-radius: 6px; overflow: hidden; margin: 6px 0 6px; }
.v2-src i { display: block; height: 100%; animation: telgrow .8s var(--ease) both; transform-origin: left; }
.v2-srcl { display: flex; gap: 10px; flex-wrap: wrap; font-size: 11px; color: var(--muted); margin-bottom: 10px; }
.v2-srcl i { display: inline-block; width: 9px; height: 9px; border-radius: 2px; margin-right: 4px; vertical-align: -1px; }
.v2-sc { display: grid; grid-template-columns: 1fr 90px 30px; gap: 8px; align-items: center; font-size: 11.5px; color: var(--ink); padding: 4px 0; }
.v2-sc .b { height: 7px; border-radius: 4px; background: var(--surface); overflow: hidden; } .v2-sc .b i { display: block; height: 100%; background: #6f7428; animation: telgrow .8s var(--ease) both; transform-origin: left; }
.v2-demo { display: grid; grid-template-columns: .9fr 1.1fr; gap: 26px; align-items: start; }
.v2-demo .go { border-radius: 16px; padding: 16px 18px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.14); margin-bottom: 12px; display: flex; gap: 14px; align-items: center; }
.v2-demo .go .u { font-family: var(--mono); font-size: 12.5px; color: var(--yellow); }
.v2-demo .go a { margin-left: auto; font-family: var(--disp); font-weight: 700; font-size: .9rem; color: var(--ink); background: var(--yellow); border-radius: 10px; padding: 10px 14px; text-decoration: none; white-space: nowrap; }
.v2-demo ol { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 7px; counter-reset: s; }
.v2-demo li { counter-increment: s; display: grid; grid-template-columns: 26px 1fr; gap: 10px; align-items: start; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.12); border-radius: 12px; padding: 9px 13px; font-size: .84rem; line-height: 1.42; color: rgba(255,255,255,.85); animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.v2-demo li::before { content: counter(s); font-family: var(--disp); font-weight: 800; color: var(--yellow); font-size: 1.1rem; }
.v2-demo li b { color: #fff; }
.v2-demo .fb { font-family: var(--mono); font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; color: rgba(255,255,255,.55); margin-bottom: 6px; }
.v2-board { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.v2-board .col h5 { margin: 0 0 8px; font-family: var(--mono); font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; }
.v2-board .col.ok h5 { color: #1a8f52; } .v2-board .col.wait h5 { color: #9a5b00; }
.v2-board .t { border: 1px solid var(--border); border-radius: 10px; padding: 9px 11px; margin-bottom: 7px; background: #fff; animation: telpop .4s var(--ease) both; animation-delay: var(--d); }
.v2-board .col.ok .t { border-left: 4px solid #3dbe7b; } .v2-board .col.wait .t { border-left: 4px solid #f0a020; }
.v2-board .t b { display: block; font-size: 12.5px; color: var(--ink); } .v2-board .t small { display: block; font-size: 11px; color: var(--muted); line-height: 1.35; margin-top: 2px; }
.v2-board .t .tg { display: flex; gap: 4px; flex-wrap: wrap; margin-top: 5px; }
.v2-board .t .tg span { font-size: 10.5px; font-weight: 600; border-radius: 999px; padding: 2px 7px; }
.v2-board .t .tg .y { background: rgba(61,190,123,.16); color: #1a8f52; } .v2-board .t .tg .n { background: rgba(255,196,1,.28); color: #7a5f00; }
.v2-who { display: grid; gap: 10px; }
.v2-who .w { border-radius: 14px; padding: 12px 15px; background: #fff; border: 1px solid var(--border); animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.v2-who .w .k { font-family: var(--mono); font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--navy); }
.v2-who .w p { margin: 4px 0 0; font-size: .86rem; line-height: 1.45; color: var(--text); } .v2-who .w p b { color: var(--ink); }
.v2-st { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 12px; }
.v2-st span { font-family: var(--mono); font-size: 10.5px; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; padding: 5px 9px; border-radius: 8px; }
.v2-st .live { background: rgba(61,190,123,.18); color: #1a8f52; } .v2-st .prop { background: rgba(33,66,185,.1); color: var(--navy); } .v2-st .conf { background: rgba(255,196,1,.3); color: #7a5f00; }
.v2-proof { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; align-items: start; }
.v2-proof .case { border-radius: 18px; padding: 20px 22px; background: linear-gradient(150deg, #1B2D93, #0b1437); color: #fff; }
.v2-proof .case .k { font-family: var(--mono); font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: var(--yellow); }
.v2-proof .case h4 { margin: 8px 0 6px; font-family: var(--disp); font-size: 1.5rem; }
.v2-proof .case p { margin: 0 0 8px; font-size: .9rem; line-height: 1.5; color: rgba(255,255,255,.82); }
.v2-proof .case .pat { margin-top: 12px; padding-top: 12px; border-top: 1px solid rgba(255,255,255,.15); font-size: .82rem; color: rgba(255,255,255,.7); }
.v2-proof .val { border-radius: 18px; padding: 18px 20px; background: #fff; border: 1px solid var(--border); }
.v2-proof .val .k { font-family: var(--mono); font-size: 11px; letter-spacing: .1em; text-transform: uppercase; color: var(--navy); margin-bottom: 6px; }
.v2-proof .val .it { display: grid; grid-template-columns: 24px 1fr; gap: 8px; padding: 8px 0; border-top: 1px solid var(--border); font-size: .86rem; line-height: 1.42; color: var(--text); }
.v2-proof .val .it:first-of-type { border-top: 0; } .v2-proof .val .it i { font-style: normal; font-family: var(--mono); font-weight: 700; color: var(--navy); }
.v2-proof .val .it b { color: var(--ink); }
.v2-asks { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.v2-asks .a { border-radius: 18px; padding: 18px 20px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.14); animation: telpop .5s var(--ease) both; animation-delay: var(--d); }
.v2-asks .a .k { font-family: var(--mono); font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: var(--yellow); }
.v2-asks .a h4 { margin: 6px 0 10px; font-family: var(--disp); font-size: 1.25rem; color: #fff; }
.v2-asks .a li { font-size: .88rem; line-height: 1.5; color: rgba(255,255,255,.85); margin-bottom: 6px; } .v2-asks .a ul { margin: 0; padding-left: 18px; } .v2-asks .a li b { color: #fff; }
.v2-asks .a .m { margin-top: 10px; padding: 10px 12px; border-radius: 10px; background: rgba(255,196,1,.1); border: 1px dashed rgba(255,196,1,.45); font-size: .8rem; line-height: 1.45; color: rgba(255,255,255,.82); } .v2-asks .a .m b { color: var(--yellow); }
.v2-reuse { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; }
.v2-reuse .r { border-radius: 16px; padding: 16px; background: #fff; border: 1px solid var(--border); animation: telpop .45s var(--ease) both; animation-delay: var(--d); display: flex; flex-direction: column; gap: 8px; }
.v2-reuse .r .ic { width: 34px; height: 34px; border-radius: 9px; background: var(--surface); color: var(--navy); display: grid; place-items: center; }
.v2-reuse .r .ic svg { width: 17px; height: 17px; stroke: currentColor; fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.v2-reuse .r h4 { margin: 0; font-family: var(--disp); font-size: .98rem; color: var(--ink); line-height: 1.25; } .v2-reuse .r p { margin: 0; font-size: .8rem; line-height: 1.42; color: var(--text); }
#ev5 .ph-row { gap: 34px; }
.v2-dl { display: inline-block; margin-left: 10px; font-family: var(--mono); font-size: 10.5px; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; color: var(--ink); background: var(--yellow); border-radius: 999px; padding: 4px 10px; text-decoration: none; white-space: nowrap; vertical-align: 1px; }
</style>`

/* ---------- mocks (demo data) ---------- */
const SRC: [string, number, string][] = [['Al Noor Manpower', 3, '#5f6420'], ['Gulf Star Recruitment', 2, '#9aa13a'], ['Himalaya HR, Kathmandu', 2, '#c9cf7a'], ['Walk-in · Camp 2', 4, '#ff9518'], ['Referral', 1, '#8a8f99']]
const hireMock = `
<div class="tm">
  ${bar('goBetter Hire · RRF-2307 · Security Guard · Arkan events · Global Village', 'Available')}
  <div class="tm-body">
    <div class="tm-kpis" style="margin-top:0;grid-template-columns:repeat(4,1fr)">
      <div><div class="n">25</div><div class="l">Required</div></div>
      <div><div class="n">18</div><div class="l">Fulfilled</div></div>
      <div><div class="n">12</div><div class="l">Candidates</div></div>
      <div><div class="n" style="color:#5f6420">4</div><div class="l">Qualified</div></div>
    </div>
    <div class="v2-src" style="margin-top:12px">${SRC.map(([, v, c], i) => `<i style="width:${(v / 12) * 100}%;background:${c};animation-delay:${0.2 + i * 0.08}s"></i>`).join('')}</div>
    <div class="v2-srcl">${SRC.map(([s, v, c]) => `<span><i style="background:${c}"></i>${s} · ${v}</span>`).join('')}</div>
    <div class="tm-rows">
      ${row('Sandeep Yadav · walk-in, Camp 2 · scorecard 4.2 of 5', 'Held a SIRA licence before · cancelled visa, in the UAE · no-rehire check clear', 'Qualified', 'g')}
    </div>
    <div style="margin:8px 2px 4px">
      ${[['Posture and presentation', 4.0], ['Communication (English)', 4.2], ['Scenario test', 4.4], ['Punctuality and fitness', 4.1]].map(([k, v], i) => `<div class="v2-sc"><span>${k}</span><span class="b"><i style="width:${(Number(v) / 5) * 100}%;animation-delay:${0.4 + i * 0.1}s"></i></span><b>${Number(v).toFixed(1)}</b></div>`).join('')}
    </div>
    <div class="note"><b>Next</b> Select him, then hand over to your recruitment process: offer, clearance, visa, ticket.</div>
  </div>
</div>`

const T = (nm: string, sub: string, tags: [string, boolean][], d: number) =>
  `<div class="t" style="--d:${d}s"><b>${nm}</b><small>${sub}</small><div class="tg">${tags.map(([t, ok]) => `<span class="${ok ? 'y' : 'n'}">${t}</span>`).join('')}</div></div>`
const boardMock = `
<div class="tm">
  ${bar('goBetter Deployment · Arkan · Global Village · Security Guard · 3 open of 25', 'Pilot setup', true)}
  <div class="tm-body">
    <div class="v2-board">
      <div class="col ok"><h5>Ready to deploy</h5>
        ${T('Arjun Pillai · joined 10 Nov', 'All required results recorded', [['Induction', true], ['SIRA exam passed Fri 27 Nov', true], ['Post orders', true], ['Heat stress', true]], 0.2)}
        ${T('Joseph Okello · joined 13 Nov', 'Cleared yesterday by the training officer', [['Induction', true], ['SIRA exam passed Fri 27 Nov', true], ['Post orders', true]], 0.3)}
      </div>
      <div class="col wait"><h5>Waiting on a required result</h5>
        ${T('Bikash Thapa · 12 days under training', 'Waiting on a result, not on a vacancy', [['Induction', true], ['SIRA exam Fri 4 Dec · result pending', false]], 0.35)}
        ${T('Shahid Iqbal · 14 days under training', 'Two results open', [['SIRA exam Fri 4 Dec · result pending', false], ['Post orders', false]], 0.45)}
        ${T('Dil Bahadur Gurung · 8 days', 'Exam booked', [['SIRA exam booked Fri 11 Dec', false], ['Heat stress', false]], 0.55)}
      </div>
    </div>
  </div>
</div>`

/* ---------- slides that carry the original deck's content ---------- */
const css2 = `<style>
.v3-ent { display: grid; grid-template-columns: repeat(3, 1fr) 1.25fr; gap: 10px; }
.v3-ent .e { background: #fff; border: 1px solid var(--border); border-radius: 14px; padding: 12px 14px; animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.v3-ent .e .k { font-family: var(--mono); font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
.v3-ent .e h4 { margin: 2px 0 2px; font-family: var(--disp); font-size: 1.1rem; color: var(--ink); display: flex; justify-content: space-between; align-items: center; }
.v3-ent .e h4 span { font-family: var(--mono); font-size: 10px; background: rgba(61,190,123,.18); color: #1a8f52; padding: 2px 7px; border-radius: 999px; }
.v3-ent .e p { margin: 0; font-size: .8rem; color: var(--text); line-height: 1.4; }
.v3-ent .e.h { background: var(--surface); }
.v3-ent .e.h .lv { display: flex; gap: 4px; align-items: center; flex-wrap: wrap; margin-top: 6px; font-size: .82rem; font-weight: 700; color: var(--navy); }
.v3-ent .e.h .lv i { font-style: normal; color: var(--muted); }
.v3-mod { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; margin-top: 10px; }
.v3-mod .m { background: #fff; border: 1px solid var(--border); border-radius: 12px; padding: 11px 12px; display: flex; flex-direction: column; gap: 4px; animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.v3-mod .m h5 { margin: 0; font-family: var(--disp); font-size: .9rem; color: var(--ink); line-height: 1.2; }
.v3-mod .m p { margin: 0; font-size: .74rem; color: var(--text); line-height: 1.38; flex: 1; }
.v3-mod .m .ap { font-family: var(--mono); font-size: 10px; color: var(--navy); background: var(--surface); border-radius: 6px; padding: 4px 6px; line-height: 1.3; }
.v3-ai { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
.v3-ai .x { background: #fff; border: 1px solid var(--border); border-radius: 14px; padding: 14px 15px; display: flex; flex-direction: column; gap: 6px; animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.v3-ai .x h4 { margin: 0; font-family: var(--disp); font-size: 1rem; color: var(--ink); display: flex; justify-content: space-between; gap: 6px; align-items: center; }
.v3-ai .x h4 span { font-family: var(--mono); font-size: 10px; padding: 2px 7px; border-radius: 999px; background: rgba(61,190,123,.18); color: #1a8f52; white-space: nowrap; }
.v3-ai .x > p { margin: 0; font-size: .8rem; color: var(--text); line-height: 1.4; }
.v3-ai .x .f { border-radius: 9px; padding: 7px 9px; font-size: .76rem; line-height: 1.38; }
.v3-ai .x .f b { display: block; font-family: var(--mono); font-size: 9.5px; letter-spacing: .08em; text-transform: uppercase; margin-bottom: 2px; }
.v3-ai .x .f.e { background: #f4f5e4; color: #3d4115; } .v3-ai .x .f.e b { color: #5f6420; }
.v3-ai .x .f.g { background: var(--surface); color: var(--text); } .v3-ai .x .f.g b { color: var(--navy); }
.v3-vm { display: grid; grid-template-columns: 1.05fr 1.6fr 1.4fr .95fr; gap: 0 12px; align-items: center; }
.v3-vm .h { font-family: var(--mono); font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; color: var(--muted); padding-bottom: 7px; border-bottom: 1px solid var(--border); }
.v3-vm .r { display: contents; }
.v3-vm .r > * { padding: 7px 0; border-bottom: 1px solid var(--border); font-size: .8rem; line-height: 1.38; color: var(--text); animation: telpop .4s var(--ease) both; animation-delay: var(--d); }
.v3-vm .r b { font-family: var(--disp); font-size: .9rem; color: var(--ink); }
.v3-vm .r em { font-style: normal; font-family: var(--mono); font-size: 10px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; padding: 4px 7px; border-radius: 7px; justify-self: start; line-height: 1.3; }
.v3-vm em.av { background: rgba(255,196,1,.3); color: #7a5f00; } .v3-vm em.pr { background: rgba(33,66,185,.1); color: var(--navy); } .v3-vm em.lv { background: rgba(61,190,123,.18); color: #1a8f52; }
.v3-plat { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; align-items: start; }
.v3-prods { display: grid; gap: 7px; margin-top: 12px; }
.v3-prods .p { display: grid; grid-template-columns: 1fr auto; gap: 10px; align-items: center; background: #fff; border: 1px solid var(--border); border-radius: 11px; padding: 9px 12px; font-size: .82rem; color: var(--text); animation: telpop .4s var(--ease) both; animation-delay: var(--d); }
.v3-prods .p b { color: var(--ink); font-family: var(--disp); margin-right: 6px; }
.v3-prods .p em { font-style: normal; font-family: var(--mono); font-size: 10px; font-weight: 700; text-transform: uppercase; padding: 3px 8px; border-radius: 999px; white-space: nowrap; }
.v3-prods .p em.lv { background: rgba(61,190,123,.18); color: #1a8f52; } .v3-prods .p em.av { background: rgba(255,196,1,.3); color: #7a5f00; }
.v3-nums { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.v3-nums div { background: var(--navy); border-radius: 12px; padding: 12px 14px; color: #fff; }
.v3-nums b { display: block; font-family: var(--disp); font-size: 1.7rem; line-height: 1; } .v3-nums b em { font-style: normal; color: var(--yellow); }
.v3-small b { font-size: 1.15rem !important; } .v3-small div { padding: 9px 11px !important; }
.v3-nums small { font-family: var(--mono); font-size: 10px; letter-spacing: .08em; text-transform: uppercase; color: rgba(255,255,255,.7); }
.v3-close { display: grid; grid-template-columns: .9fr 1.1fr; gap: 18px; align-items: start; }
.v3-steps { display: grid; gap: 7px; }
.v3-steps .s { display: grid; grid-template-columns: 70px 1fr; gap: 10px; align-items: start; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.12); border-radius: 12px; padding: 9px 12px; animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.v3-steps .s i { font-style: normal; font-family: var(--mono); font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--yellow); padding-top: 2px; }
.v3-steps .s b { display: block; color: #fff; font-size: .9rem; } .v3-steps .s span { color: rgba(255,255,255,.72); font-size: .78rem; line-height: 1.4; }
.v3-dec { display: grid; gap: 10px; }
.v3-dec .d { border-radius: 14px; padding: 13px 15px; background: rgba(255,196,1,.08); border: 1px solid rgba(255,196,1,.4); animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.v3-dec .d .k { font-family: var(--mono); font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; color: var(--yellow); }
.v3-dec .d h4 { margin: 4px 0 4px; color: #fff; font-family: var(--disp); font-size: 1.05rem; }
.v3-dec .d p { margin: 0; font-size: .8rem; line-height: 1.45; color: rgba(255,255,255,.8); } .v3-dec .d p b { color: #fff; }
</style>`

/* ---------- slides (copy rewritten in plain spoken English, 2 Dec 2026) ---------- */

const liveToday: SlideDef = {
  ...plainSlide('ev2a', 'light', 'What runs today',
    'Backup · what Ejadah runs on goBetter today',
    'Three Ejadah companies already run their frontline staff <em>on goBetter.</em>',
    `${css2}<div>
      <div class="v3-ent">
        <div class="e" style="--d:.08s"><div class="k">Facilities management</div><h4>Idama <span>LIVE</span></h4><p>10,000+ people in MEP, civil works, cleaning and landscaping.</p></div>
        <div class="e" style="--d:.14s"><div class="k">Security</div><h4>Arkan <span>LIVE</span></h4><p>5,500+ SIRA-licensed guards, plus lifeguards and event teams.</p></div>
        <div class="e" style="--d:.2s"><div class="k">Maintenance</div><h4>Shabaka (Onit) <span>LIVE</span></h4><p>Home and office maintenance and annual contracts.</p></div>
        <div class="e h" style="--d:.26s"><div class="k">How it is organised</div><div class="lv">Company <i>›</i> Contract <i>›</i> Site <i>›</i> Role</div><p style="margin-top:5px">Adding a contract or a company is a setup change, not a new system.</p></div>
      </div>
      <div class="v3-mod">
        ${[
          ['Contracts and sites', 'Contracts across sites and roles, with expiry alerts.', 'Approved by the BU Head'],
          ['Staffing requests', 'Raised per site and role, with live needed and filled counts.', 'Up to 3 approval levels'],
          ['Onboarding', 'Local and overseas joiners: offer, clearance, visa, camp.', 'Employee ID comes from Fusion'],
          ['Deployment', 'First postings, moves and transfers between companies.', 'Transfers approved by both heads'],
          ['Attendance', 'UNIS terminals every 10 minutes, plus the mobile app.', 'Overtime: HR, then line manager'],
          ['Reports', '24 standard reports and live dashboards.', 'Managers see only their own sites'],
        ].map(([h, p, a], i) => `<div class="m" style="--d:${0.3 + i * 0.05}s"><h5>${h}</h5><p>${p}</p><div class="ap">${a}</div></div>`).join('')}
      </div>
      <div class="tel-band light" style="margin-top:12px"><span class="bl">Connected</span><p>Oracle Fusion sends companies and employees to goBetter and gets monthly attendance back for payroll. UNIS punches come in every 10 minutes. The BU Head locks the month before payroll runs.</p></div>
    </div>
    <div class="foot" style="margin-top:6px">Headcounts from ejadah.com, December 2026.</div>`),
  notes: n([
    '<b>Keep this to about 30 seconds.</b> It is here because your team wanted leadership to see the live rollout.',
    '“This is what you run today. Idama, Arkan and Shabaka (Onit), set up company by company, contract by contract, site by site.”',
    '“Each step has the approvals your delegation of authority asks for, and there are 24 standard reports on top.”',
    '“Adding a company later is a setup change. That matters for the group conversation at the end.”',
  ]),
}

/* ---------- status-first cut (4 Dec 2026 review: 80% what is live, 20% Hire and Skilling) ---------- */
// Blank number slots are deliberate: fill them from Javeed's usage report before the meeting.
const css3 = `<style>
.v4-st { display: grid; grid-template-columns: 1.15fr .85fr; gap: 22px; align-items: start; margin-top: 4px; }
.v4-tbl { display: grid; grid-template-columns: 1.25fr 1.5fr auto; gap: 0 12px; align-items: center; }
.v4-tbl .h { font-family: var(--mono); font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; color: rgba(255,255,255,.55); padding-bottom: 7px; border-bottom: 1px solid rgba(255,255,255,.16); }
.v4-tbl .r { display: contents; }
.v4-tbl .r > * { padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,.1); font-size: .84rem; line-height: 1.35; color: rgba(255,255,255,.78); animation: telpop .4s var(--ease) both; animation-delay: var(--d); }
.v4-tbl .r b { font-family: var(--disp); font-size: .95rem; color: #fff; }
.v4-tbl .r em { font-style: normal; font-family: var(--mono); font-size: 10px; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; padding: 4px 8px; border-radius: 7px; justify-self: start; white-space: nowrap; }
.v4-tbl em.lv { background: rgba(61,190,123,.2); color: #7ee6ac; } .v4-tbl em.wip { background: rgba(255,196,1,.18); color: var(--yellow); }
.v4-nums { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.v4-nums div { border: 1.5px dashed rgba(255,255,255,.28); border-radius: 14px; padding: 14px 15px 12px; min-height: 92px; display: flex; flex-direction: column; justify-content: space-between; animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.v4-nums b { font-family: var(--disp); font-size: 2rem; line-height: 1; color: var(--yellow); min-height: 2rem; }
.v4-nums small { font-family: var(--mono); font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; color: rgba(255,255,255,.7); line-height: 1.35; }
.v4-cap { font-family: var(--mono); font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; color: rgba(255,255,255,.55); margin-bottom: 8px; }
.v4-pend { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; align-items: start; }
.v4-chain { display: grid; gap: 8px; }
.v4-chain .c { display: grid; grid-template-columns: 34px 1fr auto; gap: 12px; align-items: start; background: #fff; border: 1px solid var(--border); border-radius: 14px; padding: 12px 14px; animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.v4-chain .c i { font-style: normal; width: 34px; height: 34px; border-radius: 10px; background: var(--navy); color: var(--yellow); display: grid; place-items: center; font-family: var(--disp); font-weight: 700; }
.v4-chain .c h4 { margin: 0 0 3px; font-family: var(--disp); font-size: 1rem; color: var(--ink); }
.v4-chain .c p { margin: 0; font-size: .8rem; color: var(--text); line-height: 1.4; }
.v4-chain .c em { font-style: normal; font-family: var(--mono); font-size: 10px; font-weight: 700; text-transform: uppercase; padding: 3px 8px; border-radius: 999px; white-space: nowrap; background: var(--surface); color: var(--navy); }
.v4-chain .c.end { background: var(--navy); border-color: var(--navy); } .v4-chain .c.end h4 { color: #fff; } .v4-chain .c.end p { color: rgba(255,255,255,.75); } .v4-chain .c.end i { background: var(--yellow); color: var(--navy); }
.v4-who { display: grid; gap: 10px; }
.v4-who .w { border-radius: 14px; padding: 12px 15px; border: 1px solid var(--border); background: #fff; animation: telpop .45s var(--ease) both; animation-delay: var(--d); }
.v4-who .w.ej { background: #f4f5e4; border-color: #dfe2b4; }
.v4-who .w .k { font-family: var(--mono); font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; color: var(--navy); margin-bottom: 6px; } .v4-who .w.ej .k { color: #5f6420; }
.v4-who ul { margin: 0; padding-left: 18px; display: grid; gap: 5px; } .v4-who li { font-size: .82rem; line-height: 1.4; color: var(--text); }
.v4-blank { display: inline-block; min-width: 64px; border-bottom: 1.5px dashed var(--muted); height: 1em; vertical-align: -2px; }
.v4-req { display: grid; grid-template-columns: 1.6fr 1fr .9fr .9fr; gap: 0 14px; align-items: center; }
.v4-req .h { font-family: var(--mono); font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; color: var(--muted); padding-bottom: 8px; border-bottom: 1px solid var(--border); }
.v4-req .r { display: contents; }
.v4-req .r > * { padding: 11px 0; border-bottom: 1px solid var(--border); font-size: .86rem; line-height: 1.38; color: var(--text); min-height: 1.4em; animation: telpop .4s var(--ease) both; animation-delay: var(--d); }
.v4-req .r b { font-family: var(--disp); font-size: .95rem; color: var(--ink); }
</style>`

const blank = '<span class="v4-blank"></span>'

const status: SlideDef = {
  ...plainSlide('ev0', 'darker', 'Ejadah on BetterPlace',
    'goBetter × Ejadah · status · December 2026',
    'Ejadah is live on BetterPlace. <em>Here is what runs, and how much it is used.</em>',
    `${css}${css3}<div class="v4-st">
      <div>
        <div class="v4-cap">What is live, and where</div>
        <div class="v4-tbl">
          <div class="h">Feature</div><div class="h">Where</div><div class="h">Status</div>
          ${[
            ['Contracts and sites', 'Idama · Arkan · Shabaka (Onit)', 'lv', 'Live'],
            ['Staffing requests', 'Idama · Arkan · Shabaka (Onit)', 'lv', 'Live'],
            ['Onboarding', 'Local and overseas joiners, all three companies', 'lv', 'Live'],
            ['Deployment and transfers', 'Idama · Arkan · Shabaka (Onit)', 'lv', 'Live'],
            ['Attendance and month lock', 'UNIS terminals and the mobile app', 'lv', 'Live'],
            ['Reports and dashboards', '24 standard reports, scoped by site', 'lv', 'Live'],
            ['Oracle Fusion and UNIS', 'Companies and employees in, attendance out to payroll', 'lv', 'Live'],
            ['Costing integration', 'Last integration before legacy switch-off', 'wip', 'In progress'],
          ].map(([f, w, c, s], i) => `<div class="r"><b style="--d:${0.06 + i * 0.04}s">${f}</b><span style="--d:${0.06 + i * 0.04}s">${w}</span><em class="${c}" style="--d:${0.06 + i * 0.04}s">${s}</em></div>`).join('')}
        </div>
      </div>
      <div>
        <div class="v4-cap">Usage since go-live</div>
        <div class="v4-nums">
          ${['Workers on goBetter', 'Sites live', 'Staffing requests raised', 'Joiners onboarded', 'Attendance punches a month', 'HR and manager users'].map((l, i) => `<div style="--d:${0.3 + i * 0.06}s"><b></b><small>${l}</small></div>`).join('')}
        </div>
      </div>
    </div>`, { glow: true }),
  notes: n([
    '<b>Open here.</b> “Ejadah is live on BetterPlace. This is what runs today and how much your teams use it.”',
    'Read two or three numbers on the right, not all six. Fill the blanks from the latest usage report before the meeting.',
    'Confirm with the delivery team that every row is live in all three companies; change the “Where” column if any company is still on legacy for a module.',
    'One thing is still in progress: the costing integration. The next slide covers it.',
  ]),
}

const pending: SlideDef = {
  ...plainSlide('evP', 'light', 'What is pending',
    'What is still pending · legacy switch-off',
    'The legacy system is still running. <em>Here is what switching it off waits on, and who does what.</em>',
    `<div class="v4-pend">
      <div class="v4-chain">
        ${[
          ['1', 'Costing integration', 'The last integration still open. Costs need to flow from goBetter before legacy can stop.', 'BetterPlace'],
          ['2', 'Two months of report checks', 'Your teams check goBetter reports against live data for two full months.', 'Together'],
          ['3', 'Changes from HR hiring', 'HR is still working out what changes its hiring process needs. Legacy stays on until these are known and built.', 'Ejadah'],
        ].map(([k, h, p, w], i) => `<div class="c" style="--d:${0.08 + i * 0.08}s"><i>${k}</i><div><h4>${h}</h4><p>${p}</p></div><em>${w}</em></div>`).join('')}
        <div class="c end" style="--d:.34s"><i>✓</i><div><h4>Legacy switched off</h4><p>Target date: ${blank}</p></div></div>
      </div>
      <div class="v4-who">
        <div class="w" style="--d:.2s"><div class="k">What we will do</div><ul>
          <li>Finish and test the costing integration by ${blank}.</li>
          <li>Run the report checks with your team and fix any gap the same week.</li>
          <li>Scope and build the HR hiring changes once they are shared.</li>
          <li>Send a weekly status note to ${blank} until switch-off.</li>
        </ul></div>
        <div class="w ej" style="--d:.3s"><div class="k">What we need from Ejadah</div><ul>
          <li>A costing owner to agree the data and sign off the test.</li>
          <li>One person in HR and one in Finance to sign off each report.</li>
          <li>The list of HR hiring changes by ${blank}.</li>
          <li>A switch-off date, once the reports match.</li>
        </ul></div>
      </div>
    </div>`),
  notes: n([
    'Say it plainly: “Go-live is done. The legacy system is still on, for three reasons.”',
    'Fill the dates and the status-note recipient before the meeting.',
    'Ask for the three names on the right in the room. This is the main thing we need from them today.',
  ]),
}

const requests: SlideDef = {
  ...plainSlide('evR', 'light', 'Your new requests',
    'Your new development requests',
    'What you have asked us to build since go-live, <em>and where each one stands.</em>',
    `<div class="v4-req">
      <div class="h">Request</div><div class="h">Raised by</div><div class="h">Status</div><div class="h">Target date</div>
      ${[
        ['Attendance change requests', '', '', ''],
        ['Move to UAE hosting', '', '', ''],
        ['', '', '', ''],
        ['', '', '', ''],
        ['', '', '', ''],
      ].map(([a, b, c, d], i) => `<div class="r"><b style="--d:${0.06 + i * 0.05}s">${a || blank}</b><span style="--d:${0.06 + i * 0.05}s">${b || blank}</span><span style="--d:${0.06 + i * 0.05}s">${c || blank}</span><span style="--d:${0.06 + i * 0.05}s">${d || blank}</span></div>`).join('')}
    </div>
    <div class="foot" style="margin-top:12px">Updated ${blank}. Anything not on this list, tell us today and we add it.</div>`),
  notes: n([
    'Fill this from the change-request tracker before the meeting: request, who raised it, status, date.',
    'Go through it line by line. Ask: “Is anything missing?”',
  ]),
}

const fit: SlideDef = {
  ...plainSlide('ev2', 'light', 'Where Hire and Skilling fit',
    'What comes next · Hire and Skilling',
    'Hire adds sourcing and screening to approved requests. <em>Skilling adds training results before deployment.</em>',
    `<div>
      <div class="v2-flow">
        ${[
          ['Approved request', 'Raised per site and role, signed off by your approval rules.', 'live', 'Live at Ejadah'],
          ['Source and screen', 'Agency, walk-in and referral candidates, interviewed and scored.', 'add', 'Hire'],
          ['Offer, clearance, visa', 'Conditional offer, security clearance, visa and ticket.', 'live', 'Live at Ejadah'],
          ['Onboard', 'Documents, camp, and an Employee ID from Oracle Fusion.', 'live', 'Live at Ejadah'],
          ['Train', 'Induction, safety and trade courses in a supported language.', 'add', 'Skilling'],
          ['Deploy', 'Posting to a site, with role availability checked.', 'live', 'Live at Ejadah'],
          ['Attend', 'UNIS or mobile punches, overtime and the month lock.', 'live', 'Live at Ejadah'],
        ].map(([h, p, c, t], i) => `<div class="s${c === 'add' ? ' add' : ''}" data-n="${i + 1}" style="--d:${0.06 + i * 0.06}s"><h4>${h}</h4><p>${p}</p><div class="c ${c}">${t}</div></div>`).join('')}
      </div>
      <div class="tel-band light" style="margin-top:18px"><span class="bl">What stays the same</span><p>Selected candidates go into the <b>recruitment process you already run</b>. Training results feed the <b>deployment step you already use</b>. Fusion and UNIS stay as they are.</p></div>
      <div class="v2-leg"><span><i style="background:rgba(61,190,123,.5)"></i>Live at Ejadah</span><span><i style="background:var(--yellow)"></i>Ready to switch on</span><span><i style="background:rgba(33,66,185,.35)"></i>Pilot: deployment also checks training results</span></div>
    </div>
    <div class="foot" style="margin-top:10px">The highlighted steps are today’s focus.</div>`),
  notes: n([
    '“Green is what you run today. The two yellow steps are what we are proposing.”',
    '“Hire sits before the offer. Skilling sits before deployment. Nothing you run today gets replaced.”',
  ]),
}

const hire = problemSlide({
  id: 'ev3', theme: 'light', title: 'Hire', demo: 'Available · goBetter Hire',
  kick: 'Backup · Hire · one Arkan staffing request',
  h2: 'See every candidate for an approved request, <em>from application to shortlist.</em>',
  qLabel: 'Today', quote: 'The request shows how many people a site needs. Candidates from agencies and walk-ins arrive on paper and by email, and only the ones selected get entered, so nobody can see how close a request is to a shortlist.',
  changes: [
    { ic: icons.search, b: 'One list per request.', t: 'Agencies, walk-ins and referrals apply against the request. Grade and salary come from the request, so agencies cannot send the wrong ones.' },
    { ic: icons.check, b: 'The same scorecard for everyone.', t: 'Interviewers score every candidate the same way, so an agency candidate and a walk-in can be compared.' },
    { ic: icons.repeat, b: 'Your process takes over.', t: 'Selected candidates move into the recruitment process you already run: offer, clearance, visa, ticket.' },
  ],
  proof: { n: 'To measure', p: 'days from an approved request to a shortlist, by request and by source.' },
  vis: hireMock,
  foot: `Hire is ready to switch on for Ejadah. We connect the handover to your recruitment process during setup. Sample data. ${demoLink('/app/hire?rrf=RRF-2307&t=1')}`,
})
;(hire as SlideDef).notes = n([
  '“Take one request. Arkan needs 25 guards for Global Village and has filled 18.”',
  '“Every candidate for that request is in one list, whether they came from an agency, the Camp 2 walk-in or a referral.”',
  '“Everyone is scored the same way. When someone is selected, your recruitment team takes over as they do today.”',
  'What we would measure: days from approved request to shortlist.',
])

const demo: SlideDef = {
  ...plainSlide('ev4', 'darker', 'Live demo',
    'Live demo · two minutes',
    'One Arkan request and one walk-in candidate, <em>from application to handover.</em>',
    `<div class="v2-demo">
      <div>
        <div class="go"><div><div class="fb">Demo link</div><div class="u">betterplace.co.in/studio/ejadah</div></div><a href="${PROTO}" target="_blank" rel="noopener">Start the guided demo →</a></div>
        <ol>
          <li style="--d:.1s"><span><b>The request.</b> RRF-2307, security guards for Global Village. 25 needed, 18 filled.</span></li>
          <li style="--d:.18s"><span><b>One candidate.</b> Sandeep applied on WhatsApp at the Camp 2 walk-in. His interview score is 4.2 out of 5.</span></li>
          <li style="--d:.26s"><span><b>The handover.</b> Once he is selected, he moves into your recruitment process. We set this step up with you during scoping.</span></li>
        </ol>
        <div class="tel-band ghost" style="margin-top:12px"><span class="bl">The point</span><p>Your recruiters see every candidate for a request in one place, scored the same way.</p></div>
      </div>
      <div>
        <div class="fb">If the link does not open</div>
        ${shot('assets/product/ejadah/proto-hire.webp', 'goBetter Hire · RRF-2307 · Sandeep Yadav', 'Prototype · demo data', { h: '360px', pos: 'top right' })}
      </div>
    </div>
    <div class="foot" style="margin-top:8px;color:rgba(255,255,255,.6)">Prototype with demo data.</div>`, { glow: true }),
  notes: n([
    '<b>Before the meeting:</b> click “Start the guided demo” on this slide (or open betterplace.co.in/studio/ejadah and press “Start the guided tour”). It opens in a new tab; the Next button does every click.',
    '<b>0:00</b> Switch tabs, press Next. “This is one Arkan request: 25 guards for Global Village, 18 filled.”',
    '<b>0:20</b> “The coloured bar shows where candidates came from. Agencies and the Camp 2 walk-in, all against this one request.”',
    '<b>0:40</b> Press Next. “Sandeep walked in at Camp 2 and applied on WhatsApp in Hindi. These are his answers, and his interview score: 4.2 out of 5.”',
    '<b>1:20</b> Press Next twice. “The recruiter selects him, and he goes into the recruitment process you run today.”',
    '<b>Say this:</b> “During setup we connect this handover to your recruitment process.” Then come back to the deck.',
    'If the link fails, use the screenshot on the slide and say the same three things.',
  ]),
}

const skilling = problemSlide({
  id: 'ev5', theme: 'dark', title: 'Skilling', demo: 'Ready to switch on · first step',
  kick: 'Backup · Skilling · where we start',
  h2: 'Workers complete assigned training in a supported language. <em>Supervisors can see the result.</em>',
  qLabel: 'Today', quote: 'Many workers read Hindi, Urdu or Bengali before English. Safety training has to reach guards who cannot leave their post, and completion is tracked on paper.',
  changes: [
    { ic: icons.lang, b: 'On their phone, in their language.', t: 'Courses arrive on WhatsApp or in the goBetter app, in Hindi, Urdu, Bengali or Malayalam. Workers do them off shift.' },
    { ic: icons.play, b: 'Short lessons, then a quiz.', t: 'Five-minute lessons built from your own procedures, a picture quiz, a pass mark and retakes.' },
    { ic: icons.check, b: 'A certificate the supervisor can see.', t: 'It sits on the worker’s record with an expiry date, and deployment can check it.' },
  ],
  proof: { n: 'To measure', p: 'completion and certificates by site, compared with today’s paper records.' },
  vis: phoneShots([
    { src: `${E}learn-1-home.webp`, cap: 'Assigned, in Hindi' },
    { src: `${E}learn-2-lesson.webp`, cap: 'Lesson and quiz' },
    { src: `${E}learn-3-cert.webp`, cap: 'Certificate' },
  ], 150),
  foot: `Courses in Hindi, Urdu, Bengali, Malayalam, Nepali, Arabic, Tagalog and English. Sample screens. ${demoLink('/app/skilling?view=worker&t=6')}`,
})
;(skilling as SlideDef).notes = n([
  '“Your team told us skilling matters most, so this is what we would start with.”',
  '“Imran is a landscaper at Idama. The heat-stress course comes to his phone in Hindi. He does a five-minute lesson and a short quiz, and the certificate goes on his record.”',
  '“In March 2024 your training team asked for this: monthly safety training for everyone, training guards can do off post, certificates, and several languages.”',
  'If asked about languages: Hindi, Urdu, Bengali, Malayalam, Nepali, Arabic, Tagalog and English.',
])

const deploy: SlideDef = {
  ...plainSlide('ev6', 'light', 'Deployment check',
    'Backup · Deployment · Arkan pilot',
    'Pilot a training check before Arkan deploys a guard.',
    `<div style="display:grid;grid-template-columns:1.35fr .65fr;gap:18px;align-items:start">
      ${boardMock}
      <div class="v2-who">
        <div class="w" style="--d:.2s"><div class="k">Who records the result</div><p>The <b>Arkan training officer</b> enters each SIRA exam result once. Deployment reads it.</p></div>
        <div class="w" style="--d:.3s"><div class="k">Exceptions</div><p>Record <b>the approver and the reason</b> for each exception.</p></div>
        <div class="w" style="--d:.4s"><div class="k">What we measure</div><p>Days waiting for a result, <b>kept separate</b> from days waiting for a vacancy.</p></div>
      </div>
    </div>
    <div class="v2-st"><span class="live">Deployment · live at Ejadah</span><span class="prop">Training check · switched on in the pilot</span><span class="conf">Exception approver · named by Arkan</span>${demoLink('/app/ready?t=8')}</div>`),
  notes: n([
    '“Guards do a week of induction, then a week of SIRA training, with the exam on a Friday. Deployment does not check that result today.”',
    '“In the pilot, the deployment screen you already use would show two lists: ready to deploy, and waiting on a result.”',
    '“Deployment is live today. The pilot switches on this check.”',
    '“When someone deploys a guard without the result, the system records who approved it and why.”',
  ]),
}

const ai: SlideDef = {
  ...plainSlide('ev8a', 'light', 'Backup · AI',
    'Backup · AI already on the platform',
    'AI translates courses and drafts them from your procedures. <em>Your people make the decisions.</em>',
    `<div>
      <div class="v3-ai">
        ${[
          ['Translated courses', 'One course in several languages, with voice-over.', 'Overseas joiners trained in Hindi, Urdu or Bengali at camp.', 'One safety and service standard across companies.'],
          ['Courses from your procedures', 'Drafts a course and quiz from a procedure. Your HSE team approves it.', 'Heat stress, chemical handling, post orders.', 'A course library other companies can reuse.'],
        ].map(([h, p, e, g], i) => `<div class="x" style="--d:${0.08 + i * 0.07}s"><h4>${h}<span>LIVE</span></h4><p>${p}</p><div class="f e"><b>For Ejadah</b>${e}</div><div class="f g"><b>For the group</b>${g}</div></div>`).join('')}
      </div>
      <div class="tel-band light" style="margin-top:12px"><span class="bl">Coming next</span><p>AI screening for Hire is being piloted with other clients. A worker assistant for pay and leave questions comes after that. AI never rejects a candidate or approves a deployment.</p></div>
    </div>`),
  notes: n([
    '“These two run on the platform today. Each one helps with something your teams already do.”',
    '“The green boxes are for Ejadah. The grey ones are what the group would get.”',
    'Keep AI modest: it translates and drafts. People decide.',
  ]),
}

const valueMap: SlideDef = {
  ...plainSlide('ev9a', 'light', 'Backup · What each piece adds',
    'Backup · what each piece adds · Ejadah first, then the group',
    'What we set up for Ejadah <em>can be reused by other Dubai Holding companies.</em>',
    `<div class="v3-vm">
      <div class="h">Piece</div><div class="h">For Ejadah</div><div class="h">For Dubai Holding</div><div class="h">Status</div>
      ${[
        ['Hire', 'A shortlist against each request; agencies work to the request', 'One talent pool and one no-rehire check', 'av', 'Ready to switch on'],
        ['Skilling', 'Assigned training in a supported language, with records by site', 'One safety and service standard', 'av', 'Ready · first step'],
        ['Training check before deployment', 'Guards deployed once required results are in; exceptions recorded', 'One readiness rule', 'pr', 'Pilot setup'],
        ['Vendor management', 'Agencies and vendors onboarded and rated in one place', 'One way of working with vendors', 'av', 'Ready to switch on'],
      ].map(([c, e, g, cl, st], i) => `<div class="r"><b style="--d:${0.05 + i * 0.04}s">${c}</b><span style="--d:${0.05 + i * 0.04}s">${e}</span><span style="--d:${0.05 + i * 0.04}s">${g}</span><em class="${cl}" style="--d:${0.05 + i * 0.04}s">${st}</em></div>`).join('')}
    </div>
    <div class="foot" style="margin-top:8px">We agree scope and order with you in discovery.</div>`),
  notes: n([
    '“Read each row left to right: what it does for Ejadah, then what it means if other companies use it too.”',
    'Vendor management comes from your team’s first deck. It is available but not part of today’s conversation.',
  ]),
}

const platform: SlideDef = {
  ...plainSlide('ev7', 'light', 'The closest example',
    'Backup · the closest example · JLL',
    'JLL already runs facilities safety training on Skilling. <em>Here is what we set up for Ejadah.</em>',
    `<div class="v3-plat" style="grid-template-columns:1.25fr .75fr">
      <div class="v2-proof" style="grid-template-columns:1fr">
        <div class="case" style="padding:22px 26px">
          <div class="k">Facilities · safety training</div>
          <h4 style="font-size:1.8rem">JLL</h4>
          <p>JLL trains vendor and subcontractor staff across its client sites on Skilling. Facilities trades, contract staff and many sites: the closest match to Ejadah.</p>
          <div class="pat"><b style="color:var(--yellow)">What the pilot sets up at Ejadah</b>
            <ul style="margin:8px 0 0;padding-left:18px;line-height:1.6">
              <li>Courses in Hindi, Urdu, Bengali, Nepali, Arabic and Tagalog</li>
              <li>Training in camps and off shift, never on post</li>
              <li>SIRA exam results feeding deployment</li>
              <li>Hosted in the UAE, with your goBetter setup</li>
              <li>A baseline by trade, so you see the change</li>
            </ul></div>
        </div>
      </div>
      <div>
        <div class="v3-nums v3-small"><div><b>25M<em>+</em></b><small>Worker profiles</small></div><div><b>1,000<em>+</em></b><small>Companies</small></div><div><b>8</b><small>Countries</small></div></div>
        <div class="v3-prods">
          ${[['goBetter', 'Live at Ejadah', 'lv'], ['Hire', 'Ready to add', 'av'], ['Skilling', 'Ready to add', 'av'], ['AI Labs', 'Ready to add', 'av'], ['verifyBetter', 'Ready to add', 'av']].map(([b, st, c], i) => `<div class="p" style="--d:${0.15 + i * 0.05}s"><span><b>${b}</b></span><em class="${c}">${st}</em></div>`).join('')}
        </div>
      </div>
    </div>`),
  notes: n([
    '“The closest example to you is JLL. They train vendor and subcontractor staff on safety across many client sites, on the same Skilling platform.”',
    'Quote no numbers for JLL. Offer a reference call only if Anuj has confirmed it.',
    '“And here is what we set up for you in the pilot.”',
    'If asked about BetterPlace: 25 million worker profiles, more than 1,000 companies, 8 countries including the UAE and Saudi Arabia.',
  ]),
}

const group: SlideDef = {
  ...plainSlide('ev10', 'light', 'Backup · Across Dubai Holding',
    'Backup · across Dubai Holding · show if group leadership attends',
    'Ejadah can be the template <em>for other Dubai Holding companies that want it.</em>',
    `<div>
      <div class="ej-waves">
        <div class="w now" style="--d:.1s"><div class="k">Live</div><h4>Ejadah</h4><div class="co">Idama · Arkan · Shabaka (Onit) · 21,000+</div><ul><li>Staffing to attendance today</li><li>Hire and Skilling next</li><li>The template for others</li></ul></div>
        <div class="w" style="--d:.2s"><div class="k">Wave 1</div><h4>Hospitality</h4><div class="co">Jumeirah · about 11,000+</div><ul><li>Largest workforce after Ejadah</li><li>Shifts, overtime, attendance</li><li>Same overseas hiring steps</li></ul></div>
        <div class="w" style="--d:.3s"><div class="k">Wave 2</div><h4>Real estate</h4><div class="co">Nakheel · Meraas · Dubai Properties · about 3,300 to 4,300</div><ul><li>Closest to how Ejadah works</li><li>Requests, deployment, attendance as set up</li></ul></div>
        <div class="w" style="--d:.4s"><div class="k">Wave 3</div><h4>Destinations and assets</h4><div class="co">Global Village · DPR · TECOM · Dubai Retail · about 2,300 to 5,300</div><ul><li>Seasonal peaks</li><li>Group-level reporting</li></ul></div>
      </div>
      <div class="ej-reuse" style="grid-template-columns:repeat(4,1fr)">
        <span>Company, contract, site, role setup</span><span>Fusion and UNIS connections</span><span>Transfers between companies</span><span>24 standard reports</span>
        <span>Courses in several languages</span><span>Request-to-shortlist steps</span><span>Training check before deployment</span><span>One no-rehire check*</span>
      </div>
      <div class="foot" style="margin-top:8px">Headcounts are our estimates; we firm them up in discovery. *With group approval to share data.</div>
    </div>`),
  notes: n([
    '<b>Backup.</b> If Dubai Holding leadership is in the room, show this straight after the close. Otherwise only if asked.',
    '“Ejadah is about half the group’s frontline. Jumeirah is the next largest, and its shifts, overtime and overseas hiring look a lot like what you run.”',
    '“Transfers between companies already work inside Ejadah, so the group step is configuration.”',
  ]),
}

const close: SlideDef = {
  ...plainSlide('ev9', 'darker', 'Next steps',
    'Next steps',
    'Finish the switch-off first. <em>Then add Hire and Skilling when you are ready.</em>',
    `${css3}<div class="v3-close">
      <div class="v3-steps">
        ${[['Now', 'Costing integration', `Finished and tested by ${blank}.`], ['Next 2 months', 'Report checks on live data', 'Your HR and Finance sign off each report.'], ['After that', 'Legacy switched off', 'Once reports match and the HR hiring changes are built.'], ['Alongside', 'Your new requests', 'Tracked on the list you just saw, with dates.']].map(([k, b, t], i) => `<div class="s" style="--d:${0.1 + i * 0.07}s"><i>${k}</i><div><b>${b}</b><span>${t}</span></div></div>`).join('')}
      </div>
      <div class="v3-dec">
        <div class="d" style="--d:.2s"><div class="k">What we need from you today</div><h4>A costing owner, report sign-off names in HR and Finance, and a date for the HR hiring changes.</h4></div>
        <div class="d" style="--d:.3s;background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.16)"><div class="k">Capability 1 · Skilling</div><p>Training in the worker’s language, with results before deployment. We can start with one team when you choose.</p></div>
        <div class="d" style="--d:.38s;background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.16)"><div class="k">Capability 2 · Hire</div><p>A shortlist against each approved staffing request, from agencies and walk-ins. We can scope it on one upcoming request.</p></div>
        <p style="margin:2px 2px 0;font-size:.8rem;line-height:1.45;color:rgba(255,255,255,.72)">anuj.saxena@betterplace.co.in</p>
      </div>
    </div>`, { glow: true }),
  notes: n([
    'Lead with the left side: the switch-off comes first, and we say so before they do.',
    'Ask for the three names on the yellow box, then stop and write them down.',
    'Mention Hire and Skilling in one line each. If they want to see more, the backup slides and the demo are behind this one.',
    'Price, if asked: per active worker per month, proposal once scope is agreed.',
  ]),
}

// Presented (4 Dec review): status, pending, requests, then Hire and Skilling in two slides, then next steps.
// Backup behind the close: the detail on what runs today, then the Hire and Skilling depth, then the group.
export const ejadahV2Slides: SlideDef[] = [status, pending, requests, fit, demo, close, liveToday, hire, skilling, deploy, platform, group, valueMap, ai]
