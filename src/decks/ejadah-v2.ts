import type { SlideDef } from '../lib/types'
import { icons } from './html'
import { bar, row, problemSlide, plainSlide, phoneShots, shot } from './story-kit'
import { ejadahSlides } from './ejadah'

// EJADAH V2 · founder-presented cut (Dec 2026). Nine live slides + one optional Dubai Holding slide,
// 12 slides, no appendix: every section of Rahul's original pptx repurposed. Built from the user's brief (via ChatGPT) with our own calls:
// Hire first in the story, Skilling first in the rollout, two decisions at the close, one guided Hire
// demo at /studio/ejadah (source clients/ejadah-prototype) with a static fallback on the slide.
// Status words used everywhere: Live at Ejadah · Available (live at other clients) · Proposed
// configuration · To confirm. Talk tracks in `notes` (press N).

const PROTO = 'ejadah/index.html#/app/hire?rrf=RRF-2307'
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
    <div class="note"><b>Next</b> Select, then hand over to the recruitment journey Ejadah runs today: conditional offer, security clearance, visa, ticket.</div>
  </div>
</div>`

const T = (nm: string, sub: string, tags: [string, boolean][], d: number) =>
  `<div class="t" style="--d:${d}s"><b>${nm}</b><small>${sub}</small><div class="tg">${tags.map(([t, ok]) => `<span class="${ok ? 'y' : 'n'}">${t}</span>`).join('')}</div></div>`
const boardMock = `
<div class="tm">
  ${bar('goBetter Deployment · Arkan · Global Village · Security Guard · 3 open of 25', 'Proposed check', true)}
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

/* ---------- live slides ---------- */
const live: SlideDef[] = [
  {
    id: 'ev1', theme: 'darker', title: 'The opportunity',
    notes: n([
      '<b>Open (60 s):</b> “goBetter already runs your resource requests, onboarding, deployment and attendance. You know, by site and role, how many people you need.”',
      '“Today we want to talk about the two ends of that journey: getting a qualified shortlist against each request faster, and showing that every worker is ready for the site before he is deployed.”',
      '“We will close with two decisions: a Skilling pilot, and one request or drive to scope Hire.” Point at the two cards.',
    ]),
    html: `${css}<div class="glow"></div>
    <div class="tel center" style="padding-top:0"><div class="tel-covertext" style="max-width:1020px">
      <span class="kick">goBetter × Ejadah · Idama · Arkan · Onit · December 2026</span>
      <h1>Ejadah knows who it needs. <em>Next: a qualified shortlist for every request, and proof each worker is ready.</em></h1>
      <p>goBetter runs Ejadah’s resource requests, onboarding, deployment and attendance today. Hire and Skilling extend the same record at both ends.</p>
      <div class="v2-dec">
        <div class="d" style="--d:.2s"><div class="k">Decision 1 · Skilling</div><h4>Start a pilot with one entity or cohort</h4><p>A named owner and agreed baseline measures. Skilling is the first rollout.</p></div>
        <div class="d" style="--d:.35s"><div class="k">Decision 2 · Hire</div><h4>Nominate one upcoming request or walk-in drive</h4><p>And an HR owner, so we scope Hire in parallel.</p></div>
      </div>
      <div class="v2-live">Live at Ejadah today <span>Resource requests</span><span>Onboarding</span><span>Deployment</span><span>Attendance</span></div>
    </div></div>`,
  },

  {
    ...plainSlide('ev2', 'light', 'What is live, where we fit',
      'What runs today · one workflow, from an approved request to the site',
      'Five steps already run on goBetter. <em>Hire and Skilling extend the same record at both ends.</em>',
      `<div>
        <div class="v2-flow">
          ${[
            ['Approved request', 'RRF per site and role, approved by delegation of authority.', 'live', 'Live at Ejadah'],
            ['Source &amp; screen', 'Agencies, walk-ins and referrals against the request; scorecards.', 'add', 'Hire'],
            ['Offer, clearance &amp; visa', 'Conditional offer, security clearance, visa, ticket.', 'live', 'Live at Ejadah'],
            ['Onboard', 'Documents, camp, Employee ID from Oracle Fusion.', 'live', 'Live at Ejadah'],
            ['Train &amp; certify', 'Induction, HSE and trade courses in the worker’s language.', 'add', 'Skilling'],
            ['Deploy', 'Into a role at a site, with availability checks.', 'live', 'Live at Ejadah'],
            ['Attend', 'UNIS or mobile punches, overtime, month lock.', 'live', 'Live at Ejadah'],
          ].map(([h, p, c, t], i) => `<div class="s${c === 'add' ? ' add' : ''}" data-n="${i + 1}" style="--d:${0.06 + i * 0.06}s"><h4>${h}</h4><p>${p}</p><div class="c ${c}">${t}</div></div>`).join('')}
        </div>
        <div class="tel-band light" style="margin-top:18px"><span class="bl">What does not change</span><p>Hire hands selected candidates into the <b>recruitment journey you run today</b>. Skilling feeds the <b>deployment step you use today</b>. The Oracle Fusion and UNIS integrations stay as they are.</p></div>
        <div class="v2-leg"><span><i style="background:rgba(61,190,123,.5)"></i>Live at Ejadah</span><span><i style="background:var(--yellow)"></i>Available: live at other clients, ready to switch on</span><span><i style="background:rgba(33,66,185,.35)"></i>Proposed configuration: deployment also reads training and exam results</span></div>
      </div>
      <div class="foot" style="margin-top:10px">Yellow steps are where this meeting is about. Hire comes first in the workflow; Skilling is the first rollout.</div>`),
    notes: n([
      '“This is the workflow you run today. Green is live at Ejadah. Yellow is what we add: Hire before the offer, Skilling before deployment.”',
      'Say plainly: “Nothing you already run is replaced. Hire hands over into your recruitment journey; Skilling feeds your deployment step.”',
      'Integrations and the six modules were on the previous slide.',
    ]),
  },

  problemSlide({
    id: 'ev3', theme: 'light', title: 'Hire', demo: 'Available · goBetter Hire',
    kick: 'Hire · one Arkan request',
    h2: 'Turn an approved request into a qualified shortlist, <em>with every agency and walk-in counted against it.</em>',
    qLabel: 'The problem', quote: 'The request knows the count by site and role, but only selected candidates reach the system. Agency submissions and camp walk-ins arrive on paper and email, so nobody sees progress against each open request.',
    changes: [
      { ic: icons.search, b: 'One view per request.', t: 'Agencies, walk-ins and referrals submit against the approved request, with grade and salary locked from it.' },
      { ic: icons.check, b: 'Structured scorecards.', t: 'The same interview scorecard for every candidate, so a shortlist is comparable across sources.' },
      { ic: icons.repeat, b: 'Handoff, not a new process.', t: 'Selected candidates move into the recruitment journey Ejadah already runs: offer, clearance, visa, ticket.' },
    ],
    proof: { n: 'Measure', p: 'time from an approved request to a qualified shortlist, per request and per source.' },
    vis: hireMock,
    foot: 'Hire is available (live at other clients) and not yet switched on at Ejadah. The handoff into Ejadah’s recruitment journey is configured in scoping. Demo data.',
  }),

  {
    ...plainSlide('ev4', 'darker', 'Live demo · Hire',
      'Live demo · two minutes · one request, one candidate',
      'Open RRF-2307, see who applied against it, <em>and follow one walk-in to a scorecard and a handoff.</em>',
      `<div class="v2-demo">
        <div>
          <div class="go"><div><div class="fb">Open in the browser</div><div class="u">betterplace.co.in/studio/ejadah</div></div><a href="${PROTO}" target="_blank" rel="noopener">Open the demo →</a></div>
          <ol>
            <li style="--d:.1s"><span><b>Open the request.</b> RRF-2307, Security Guard, Global Village: 25 required, 18 fulfilled.</span></li>
            <li style="--d:.18s"><span><b>Point at the sources bar.</b> Agencies and the Camp 2 walk-in, all against the same request.</span></li>
            <li style="--d:.26s"><span><b>Click Sandeep Yadav</b> in Interview. Screening answers came from WhatsApp; the no-rehire check is clear.</span></li>
            <li style="--d:.34s"><span><b>Read the scorecard.</b> 4.2 of 5, qualified for this request.</span></li>
            <li style="--d:.42s"><span><b>Select, then hand over.</b> He moves into the recruitment journey Ejadah runs today.</span></li>
          </ol>
        </div>
        <div>
          <div class="fb">Static fallback · demo data</div>
          ${shot('assets/product/ejadah/proto-hire.webp', 'goBetter Hire · RRF-2307 · Sandeep Yadav', 'Prototype · demo data', { h: '360px', pos: 'top right' })}
        </div>
      </div>
      <div class="foot" style="margin-top:8px;color:rgba(255,255,255,.6)">Prototype, demo data. The handoff is illustrative until scoped.</div>`, { glow: true }),
    notes: n([
      '<b>Before the meeting:</b> open <b>betterplace.co.in/studio/ejadah</b> in a second tab and click “Open request RRF-2307”. Keep the tab ready.',
      '<b>0:00</b> Switch tabs. Say: “This is one Arkan request: 25 guards for Global Village, 18 already filled.”',
      '<b>0:20</b> Point at the coloured bar: “Every agency and the Camp 2 walk-in submit against this same request. Grade and salary come from the request, so agencies can’t get them wrong.”',
      '<b>0:40</b> Click <b>Sandeep Yadav</b> in the Interview column. “He walked in at Camp 2 and applied on WhatsApp in Hindi.” Scroll to “How he arrived” to show the phones if asked.',
      '<b>1:10</b> Point at the scorecard: “4.2 of 5, above the bar the recruiter set for this request.”',
      '<b>1:30</b> Click <b>Select for this request</b>, reopen him, click <b>Hand over to recruitment journey</b>. Say: “From here he goes into the journey you already run: conditional offer, clearance, visa.”',
      '<b>Say once:</b> “This is a prototype with demo data; the handoff is how we would configure it with you.” Then back to the deck.',
      'If the link fails: use the screenshot on this slide and walk the same five steps.',
    ]),
  },

  {
    ...plainSlide('ev6', 'light', 'Deployment readiness',
      'Deployment · proposed configuration · Arkan',
      'Pilot a training and exam check in Arkan’s deployment workflow, <em>so supervisors see who is ready and why others wait.</em>',
      `<div style="display:grid;grid-template-columns:1.35fr .65fr;gap:18px;align-items:start">
        ${boardMock}
        <div class="v2-who">
          <div class="w" style="--d:.2s"><div class="k">Who records the result</div><p>The <b>Arkan training officer</b> enters the SIRA exam result once. Deployment reads it.</p></div>
          <div class="w" style="--d:.3s"><div class="k">Who can approve an exception</div><p>A <b>named approver</b>, for example the Arkan operations manager, with a reason.</p></div>
          <div class="w" style="--d:.4s"><div class="k">Where it is logged</div><p>On the <b>worker record</b> and in an overrides report, separate from waiting for a vacancy.</p></div>
        </div>
      </div>
      <div class="v2-st"><span class="live">Deployment · live at Ejadah</span><span class="prop">Training and exam check · proposed configuration</span><span class="conf">Exception approver · to confirm with Arkan</span></div>`),
    notes: n([
      '“Guards do induction and a week of SIRA training, with the exam on Friday. Today nothing in deployment reads that result.”',
      '“We propose to pilot a check inside the deployment step you already use: left, ready to deploy; right, waiting on a required result, and which one.”',
      'Be exact: “Deployment is live. This check is a proposed configuration for the pilot.”',
      '“The training officer records the result once. Exceptions need a named approver and a reason, and they are logged, so Finance can see waiting-for-a-result separately from waiting-for-a-vacancy.”',
    ]),
  },

]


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
.v3-ai { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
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

const liveToday: SlideDef = {
  ...plainSlide('ev2a', 'light', 'Live today',
    'Where we are today · live at Ejadah',
    'Ejadah runs its frontline on goBetter today, <em>from contract to attendance, with every approval in the system.</em>',
    `${css2}<div>
      <div class="v3-ent">
        <div class="e" style="--d:.08s"><div class="k">Integrated FM</div><h4>Idama <span>LIVE</span></h4><p>10K+ people: MEP, civil, cleaning, landscaping.</p></div>
        <div class="e" style="--d:.14s"><div class="k">Security</div><h4>Arkan <span>LIVE</span></h4><p>5,500+ SIRA-licensed guards, lifeguards, events.</p></div>
        <div class="e" style="--d:.2s"><div class="k">Maintenance</div><h4>Onit <span>LIVE</span></h4><p>Home and office maintenance, annual contracts.</p></div>
        <div class="e h" style="--d:.26s"><div class="k">One operating model</div><div class="lv">Entity <i>›</i> Contract <i>›</i> Site <i>›</i> Role</div><p style="margin-top:5px">A new contract or company is configuration, not a new system.</p></div>
      </div>
      <div class="v3-mod">
        ${[
          ['Contract &amp; site', 'Multi-site, multi-role contracts; 30- and 15-day expiry alerts.', 'BU Head approval'],
          ['Resource requests', 'Raised per site and role; live required and fulfilled counts.', 'Up to 3 levels (DoA)'],
          ['Onboarding', 'Local and overseas journeys; offer, clearance, visa, camp.', 'Employee ID from Fusion'],
          ['Deployment', 'Initial, re-deploy, transfer; role availability.', 'Inter-entity: both heads'],
          ['Attendance &amp; roster', 'UNIS every 10 minutes and mobile; regularisation.', 'OT: HR, then line manager'],
          ['Reports &amp; access', '24 standard reports, live dashboards.', 'Scoped by entity and site'],
        ].map(([h, p, a], i) => `<div class="m" style="--d:${0.3 + i * 0.05}s"><h5>${h}</h5><p>${p}</p><div class="ap">${a}</div></div>`).join('')}
      </div>
      <div class="tel-band light" style="margin-top:12px"><span class="bl">Connected</span><p><b>Oracle Fusion</b> for entities, profit centres and employees, and the monthly attendance feed to payroll. <b>UNIS biometrics</b> synced every 10 minutes with offline catch-up. Month lock by the BU Head before payroll.</p></div>
    </div>
    <div class="foot" style="margin-top:6px">Workforce figures from ejadah.com, December 2026. All six modules are live for Ejadah.</div>`),
  notes: n([
    '“This is what you run today: three companies on one platform, in one hierarchy, synced with Oracle Fusion and UNIS.”',
    '“Every step has an approval that follows your delegation of authority, and 24 standard reports cover it.”',
    'Key line for the group: “A new contract or a new company is configuration, not a new system.”',
  ]),
}

const skilling = problemSlide({
  id: 'ev5', theme: 'dark', title: 'Skilling', demo: 'Available · Skilling · first rollout',
  kick: 'Skilling · the focus area · one worker',
  h2: 'Mandatory training every worker can finish in his own language, <em>with a record the supervisor can trust.</em>',
  qLabel: 'The problem', quote: 'About 80% of the workforce is not English-first. Monthly HSE training is required for everyone, guards cannot leave their post, and completion is tracked on sheets.',
  changes: [
    { ic: icons.lang, b: 'Their language, their phone.', t: 'Assigned by trade on WhatsApp or the goBetter app, in Hindi, Urdu, Bengali or Malayalam, learnt off post.' },
    { ic: icons.play, b: 'Five minutes, then a quiz.', t: 'Short lessons from your own SOPs, picture questions, retakes and a pass mark.' },
    { ic: icons.check, b: 'A certificate on the record.', t: 'With an expiry, visible to the supervisor and to deployment.' },
  ],
  proof: { n: '88%', p: 'average course completion across our Skilling clients (client-reported).' },
  vis: phoneShots([
    { src: `${E}learn-1-home.webp`, cap: 'Assigned, in Hindi' },
    { src: `${E}learn-2-lesson.webp`, cap: 'Lesson and quiz' },
    { src: `${E}learn-3-cert.webp`, cap: 'Certificate' },
  ], 150),
  foot: 'Skilling is available (live at other clients). Nepali, Arabic, Tagalog to confirm. Authored screens; lesson photos AI-generated.',
})
;(skilling as SlideDef).notes = n([
  '“Skilling is the focus your team flagged, and our proposed first rollout.”',
  '“Imran is a landscaper at Idama. The heat-stress course arrives in Hindi, he does a five-minute lesson and a picture quiz, and the certificate lands on his record.”',
  '“Your training team asked us for exactly this in March 2024: monthly HSE for everyone, learning off post, certificates, many languages.”',
  'Languages: Hindi, Urdu, Bengali, Malayalam are live; Nepali, Arabic, Tagalog to confirm.',
])

const ai: SlideDef = {
  ...plainSlide('ev8a', 'light', 'AI capabilities',
    'AI capabilities · on the platform today, for Ejadah and for the group',
    'AI already does the reading, translating and checking. <em>Your people still make the decisions.</em>',
    `<div>
      <div class="v3-ai">
        ${[
          ['Face-match attendance', 'Punch on a phone with face match and spoof detection.', 'Events and sites without a UNIS terminal; no proxy punches.', 'The same control for hotels, events and pop-up venues.'],
          ['Training in their language', 'One course becomes many language versions, with voice.', 'Overseas hires trained in Hindi, Urdu or Bengali at camp.', 'One service and safety standard across brands.'],
          ['Document reading', 'Passport, visa and ID pages read and filled in, paperless.', 'Walk-in and overseas applicants on WhatsApp; no re-typing.', 'One document standard for every group hire.'],
          ['SOP to course', 'AI drafts a course and quiz from your SOP; you approve.', 'Heat stress, chemical handling, post orders in days.', 'A shared course library any company can reuse.'],
        ].map(([h, p, e, g], i) => `<div class="x" style="--d:${0.08 + i * 0.07}s"><h4>${h}<span>LIVE</span></h4><p>${p}</p><div class="f e"><b>For Ejadah</b>${e}</div><div class="f g"><b>For the group</b>${g}</div></div>`).join('')}
      </div>
      <div class="tel-band light" style="margin-top:12px"><span class="bl">Next on the roadmap</span><p>AI screening in Hire (<b>pilot</b> at other clients), a worker assistant that answers pay and leave questions, and AI trainers. AI reads, drafts and reminds; it never rejects a candidate or approves a deployment.</p></div>
    </div>`),
  notes: n([
    '“Four AI capabilities are live on the platform today. Each maps to a step Ejadah already runs.”',
    'Point at the green “For Ejadah” boxes, then the grey “For the group” boxes.',
    'Be exact on the roadmap: AI screening is a pilot elsewhere; the assistant and AI trainers are next. Their IT team has said the business imagines AI will do everything: keep it modest.',
  ]),
}

const valueMap: SlideDef = {
  ...plainSlide('ev9a', 'light', 'Value map',
    'Value map · what each capability adds, for Ejadah first, then for the group',
    'Each capability set up once for Ejadah <em>becomes reusable for every Dubai Holding company.</em>',
    `<div class="v3-vm">
      <div class="h">Capability</div><div class="h">For Ejadah</div><div class="h">For Dubai Holding</div><div class="h">Status</div>
      ${[
        ['Hire', 'A qualified shortlist against each request; agencies held to the request', 'A shared frontline talent pool and one no-rehire check', 'av', 'Available'],
        ['Skilling', 'Mandatory training in the worker’s language, evidence by site', 'Shared safety and service standards', 'av', 'Available · first rollout'],
        ['Deployment check', 'Deploy with every required result; exceptions logged', 'One readiness rule across companies', 'pr', 'Proposed configuration'],
        ['Vendor management', 'Agencies and vendors in one place: onboarding and performance', 'A common vendor framework', 'av', 'Available'],
        ['Payroll and invoice reconciliation', 'Agency invoices matched to attendance and payroll', 'Group-wide control of contracted-labour cost', 'av', 'Available'],
        ['AI attendance and document reading', 'Face match where no terminal; passports read on WhatsApp', 'Same controls for hotels, events and venues', 'lv', 'Live elsewhere'],
        ['India pre-departure checks', 'India-sourced hires screened before the visa; never replaces UAE clearance', 'One verification standard for India hires', 'lv', 'Live in India · option'],
      ].map(([c, e, g, cl, st], i) => `<div class="r"><b style="--d:${0.05 + i * 0.04}s">${c}</b><span style="--d:${0.05 + i * 0.04}s">${e}</span><span style="--d:${0.05 + i * 0.04}s">${g}</span><em class="${cl}" style="--d:${0.05 + i * 0.04}s">${st}</em></div>`).join('')}
    </div>
    <div class="foot" style="margin-top:8px">Scope and sequencing of each capability are confirmed in discovery. “Available” means live at other clients and ready to switch on.</div>`),
  notes: n([
    '“Read across each row: what it adds for Ejadah first, then once several group companies share it.”',
    'Vendor management and payroll reconciliation are from the team’s original value map; they are available, not in today’s ask.',
    'India checks: an option for India-sourced hires only; they never replace UAE security clearance.',
  ]),
}

const platform: SlideDef = {
  ...plainSlide('ev7', 'light', 'Platform and proof',
    'BetterPlace as a platform · and the closest proof to Ejadah',
    'One frontline platform, proven at scale, <em>with facilities safety training already running on it.</em>',
    `<div class="v3-plat">
      <div>
        <div class="v3-nums"><div><b>25M<em>+</em></b><small>Worker profiles</small></div><div><b>1,000<em>+</em></b><small>Enterprises</small></div><div><b>8</b><small>Markets, incl. UAE, KSA</small></div></div>
        <div class="v3-prods">
          ${[['goBetter', 'Requests, onboarding, deployment, attendance', 'lv', 'Live at Ejadah'], ['Hire', 'High-volume frontline hiring', 'av', 'Ready to add'], ['Skilling', 'Training in the worker’s language', 'av', 'Ready to add'], ['AI Labs', 'Face match, translation, document reading', 'av', 'Ready to add'], ['verifyBetter', 'Background checks for India-sourced hires', 'av', 'Ready to add']].map(([b, t, c, st], i) => `<div class="p" style="--d:${0.15 + i * 0.05}s"><span><b>${b}</b>${t}</span><em class="${c}">${st}</em></div>`).join('')}
        </div>
      </div>
      <div class="v2-proof" style="grid-template-columns:1fr">
        <div class="case">
          <div class="k">Closest case · facilities safety training</div>
          <h4>JLL</h4>
          <p>Safety training for vendor and sub-vendor staff across client sites, on the same Skilling platform: facilities trades, contractor staff, many sites.</p>
          <div class="pat"><b style="color:var(--yellow)">Still to prove at Ejadah:</b> Nepali, Arabic and Tagalog; learning off post in camps; SIRA results read by deployment; UAE hosting; a completion baseline by trade.</div>
        </div>
      </div>
    </div>`),
  notes: n([
    '“Ejadah uses part of what the platform does. We run 25 million worker profiles for over 1,000 enterprises in 8 markets, including the UAE and KSA.”',
    '“The closest case to you is JLL: safety training for facilities vendor staff across many sites.” No outcome numbers for JLL; offer a reference call only if Anuj confirms.',
    'Name the gaps before they do: the pilot is designed to prove the five items in yellow.',
  ]),
}

const group: SlideDef = {
  ...plainSlide('ev10', 'light', 'Across Dubai Holding',
    'Growing together · one platform for a connected Dubai Holding workforce',
    'Ejadah is the template. <em>Other Dubai Holding companies can join the same platform, if and when they choose.</em>',
    `<div>
      <div class="ej-waves">
        <div class="w now" style="--d:.1s"><div class="k">Live</div><h4>Ejadah</h4><div class="co">Idama · Arkan · Onit · 21K+</div><ul><li>Contract to attendance today</li><li>Hire and Skilling next</li><li>The template for the group</li></ul></div>
        <div class="w" style="--d:.2s"><div class="k">Wave 1 · proposed</div><h4>Hospitality</h4><div class="co">Jumeirah · est. 11K+</div><ul><li>Largest workforce outside Ejadah</li><li>Rosters, overtime, attendance at scale</li><li>Overseas hiring journey reused</li></ul></div>
        <div class="w" style="--d:.3s"><div class="k">Wave 2 · proposed</div><h4>Real estate</h4><div class="co">Nakheel · Meraas · Dubai Properties · est. 3.3–4.3K</div><ul><li>Closest fit to Ejadah’s model</li><li>Requests, deployment, attendance as configured</li></ul></div>
        <div class="w" style="--d:.4s"><div class="k">Wave 3 · proposed</div><h4>Destinations &amp; assets</h4><div class="co">Global Village · DPR · TECOM · Dubai Retail · est. 2.3–5.3K</div><ul><li>Seasonal peaks through request ramp-up</li><li>Group-level reporting</li></ul></div>
      </div>
      <div class="ej-reuse" style="grid-template-columns:repeat(4,1fr)">
        <span>4-level hierarchy and approval templates</span><span>Oracle Fusion and UNIS links</span><span>Inter-entity transfers</span><span>24-report pack</span>
        <span>Course library in many languages</span><span>Request-to-shortlist workflow</span><span>Deployment readiness rule</span><span>One no-rehire check*</span>
      </div>
      <div class="foot" style="margin-top:8px">Workforce sizes are the team’s indicative estimates, to firm up in discovery; sequencing is a proposal. *Subject to group data-sharing approval.</div>
    </div>`),
  notes: n([
    'Show this when Dubai Holding leadership is in the room; otherwise keep it short.',
    '“Ejadah is roughly half the group’s frontline. Jumeirah is the largest workforce outside Ejadah, and its shift, overtime and overseas-hiring needs map onto what is already live.”',
    'Say the estimates are indicative; discovery firms them up. Inter-entity transfers are already live inside Ejadah: the foundation for moving people across companies.',
  ]),
}

const close: SlideDef = {
  ...plainSlide('ev9', 'darker', 'How we start · decisions',
    'How we start · and the decisions for today',
    'Skilling first with one cohort, Hire scoped in parallel, <em>while the live attendance work stays the priority.</em>',
    `<div class="v3-close">
      <div class="v3-steps">
        ${[['Step 1', 'Agree scope and baseline', 'Cohort, courses, languages, measures, today’s numbers.'], ['Step 2', 'Launch Skilling with one cohort', 'Your SOPs as short courses, reviewed by your HSE team.'], ['Step 3', 'Test the deployment check', 'Results read by deployment; exceptions logged.'], ['Parallel', 'Scope Hire on one request', 'Its sources, scorecard and handoff to your journey.']].map(([k, b, t], i) => `<div class="s" style="--d:${0.1 + i * 0.07}s"><i>${k}</i><div><b>${b}</b><span>${t}</span></div></div>`).join('')}
        <div class="s" style="--d:.4s;background:rgba(255,196,1,.06)"><i>First</i><div><b>Live project first</b><span>Open attendance change requests and the UAE hosting work stay the priority; pilot staffing and dates agreed separately.</span></div></div>
      </div>
      <div class="v3-dec">
        <div class="d" style="--d:.2s"><div class="k">Decision 1 · Skilling pilot</div><h4>One entity or cohort, a named owner, agreed measures</h4><p><b>Arkan:</b> days waiting for a training or exam result, overrides tracked apart from vacancy waits. <b>Idama:</b> completion and evidence by site.</p></div>
        <div class="d" style="--d:.3s"><div class="k">Decision 2 · Hire scoping</div><h4>One upcoming request or walk-in drive, an HR owner</h4><p>Measured by time from an approved request to a qualified shortlist.</p></div>
        <div class="d" style="--d:.4s;background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.16)"><div class="k" style="color:rgba(255,255,255,.65)">For Dubai Holding leadership</div><p>An executive sponsor, discovery workshops with HR, Operations and Finance, and a group steering forum. <b>BetterPlace commits</b> a fit-gap report per company, starting from Ejadah’s configuration. · anuj.saxena@betterplace.co.in</p></div>
      </div>
    </div>`, { glow: true }),
  notes: n([
    '<b>Lead with “Live project first”.</b> Confirm team names with Rahul before the meeting.',
    'Ask the two Ejadah decisions directly and write down the answers.',
    'If Dubai Holding leadership is present, ask for the sponsor, workshops and steering forum, and state what BetterPlace commits.',
    'Price: per active worker per month; a proposal once scope is agreed. No numbers.',
  ]),
}

const byId = new Map(live.map((s) => [s.id, s]))
const pick = (id: string) => { const s = byId.get(id); if (!s) throw new Error(`ejadah-v2: missing ${id}`); return s }

export const ejadahV2Slides: SlideDef[] = [
  pick('ev1'), liveToday, pick('ev2'), pick('ev3'), pick('ev4'), skilling, pick('ev6'), ai, valueMap, platform, group, close,
]
