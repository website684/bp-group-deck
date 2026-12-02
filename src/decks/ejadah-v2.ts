import type { SlideDef } from '../lib/types'
import { icons } from './html'
import { svg, bar, row, problemSlide, plainSlide, phoneShots, shot } from './story-kit'
import { ejadahSlides } from './ejadah'

// EJADAH V2 · founder-presented cut (Dec 2026). Nine live slides + one optional Dubai Holding slide,
// the V1 detail kept as an appendix. Built from the user's brief (via ChatGPT) with our own calls:
// Hire first in the story, Skilling first in the rollout, two decisions at the close, one guided Hire
// demo at /studio/ejadah (source clients/ejadah-prototype) with a static fallback on the slide.
// Status words used everywhere: Live at Ejadah · Available (live at other clients) · Proposed
// configuration · To confirm. Talk tracks in `notes` (press N).

const PROTO = 'ejadah/index.html#/app/hire?rrf=RRF-2307'
const n = (lines: string[]) => `<ul>${lines.map((l) => `<li>${l}</li>`).join('')}</ul>`
const E = 'assets/product/ejadah/final/ej-'

// V1's shared CSS lives in its cover slide; carry it over so appendix slides render the same.
const v1 = new Map(ejadahSlides.map((s) => [s.id, s]))
const cssBlocks = (v1.get('ej1')!.html.match(/<style>[\s\S]*?<\/style>/g) || []).join('')
const keep = (id: string, title?: string): SlideDef => {
  const s = v1.get(id)
  if (!s) throw new Error(`ejadah-v2: missing ${id}`)
  return { ...s, id: `x-${id}`, title: title || s.title }
}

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
      <div class="foot" style="margin-top:10px">Entities, integrations (Oracle Fusion, UNIS) and the six live modules are in the appendix.</div>`),
    notes: n([
      '“This is the workflow you run today. Green is live at Ejadah. Yellow is what we add: Hire before the offer, Skilling before deployment.”',
      'Say plainly: “Nothing you already run is replaced. Hire hands over into your recruitment journey; Skilling feeds your deployment step.”',
      'If asked about integrations: Oracle Fusion and UNIS are live; details are in the appendix.',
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
    ...plainSlide('ev5', 'darker', 'Skilling · one worker',
      'Skilling · available · one worker, Imran K. · authored screens, photos AI-generated',
      'Assigned on WhatsApp, a five-minute lesson in Hindi, a passed quiz, <em>and a certificate on his record.</em>',
      `<div>
        ${phoneShots([
          { src: `${E}learn-1-home.webp`, cap: '1 · Mandatory course on top, in Hindi' },
          { src: `${E}learn-2-lesson.webp`, cap: '2 · Short lesson, picture quiz' },
          { src: `${E}learn-3-cert.webp`, cap: '3 · Passed · certificate on his record' },
        ], 178)}
      </div>
`, { glow: true }),
    notes: n([
      '“One landscaper. The heat-stress course arrives on WhatsApp, in Hindi, on top of his app.”',
      '“A five-minute lesson and a picture quiz: which worker must stop now? He gets it right.”',
      '“The certificate lands on his worker record, with an expiry, where the supervisor and deployment can see it.”',
      'Key line: “The point is not the course. It is a usable record that the right person finished the right training.”',
      'If asked about languages: Hindi, Urdu, Bengali, Malayalam are live; Nepali, Arabic, Tagalog to confirm with product.',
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

  {
    ...plainSlide('ev7', 'light', 'The closest proof',
      'Proof · the closest case to Ejadah, and what we still need to prove',
      'Facilities safety training already runs on our platform. <em>Here is what we still need to validate at Ejadah.</em>',
      `<div class="v2-proof">
        <div class="case">
          <div class="k">Facilities · safety training</div>
          <h4>JLL</h4>
          <p>Safety training for vendor and sub-vendor staff across client sites, on the same Skilling platform.</p>
          <p>The closest match to Ejadah: facilities trades, contractor staff, many sites, mandatory safety courses.</p>
          <div class="pat"><b style="color:var(--yellow)">The same pattern elsewhere:</b> at Zepto, riders go on shift only after their training is complete.</div>
        </div>
        <div class="val">
          <div class="k">To validate in Ejadah’s environment</div>
          <div class="it"><i>01</i><span><b>Languages.</b> Hindi, Urdu, Bengali, Malayalam are live; Nepali, Arabic and Tagalog to confirm.</span></div>
          <div class="it"><i>02</i><span><b>Learning off post.</b> In camps and on staff buses, offline, never on post.</span></div>
          <div class="it"><i>03</i><span><b>Exam results.</b> Recorded by the Arkan training officer and read by deployment.</span></div>
          <div class="it"><i>04</i><span><b>Hosting.</b> New modules move with Ejadah’s goBetter tenant to UAE hosting.</span></div>
          <div class="it"><i>05</i><span><b>Baseline.</b> Completion by trade and days waiting for a result, measured before the pilot.</span></div>
        </div>
      </div>
      <div class="foot" style="margin-top:10px">Wider client results and company figures are in the appendix. We quote no outcome numbers for JLL.</div>`),
    notes: n([
      '“The closest case to you is JLL: safety training for facilities vendor staff across many client sites.”',
      'Do not quote outcome numbers for JLL; we have none approved. Offer a reference conversation only if Anuj confirms it.',
      'Then turn to the right column: “Here is what we still need to prove in your environment. The pilot is designed to answer exactly these five.”',
    ]),
  },

  {
    ...plainSlide('ev8', 'darker', 'How we start',
      'How we start · alongside the live project',
      'Skilling with one cohort first, Hire scoped in parallel, <em>while the live attendance work stays the priority.</em>',
      `<div>
        <div class="tel-band ghost" style="margin:0 0 14px"><span class="bl">Live project first</span><p>Open attendance change requests and the UAE hosting work remain the priority. Pilot staffing and timing are agreed separately with you.</p></div>
        <div class="tel-phase4">
          <div class="ph4" style="--d:.15s"><div class="w">Step 1</div><h4>Agree scope and baseline</h4><p>Pilot entity or cohort, mandatory courses, languages, the measures and today’s baseline.</p><div class="who">Joint</div></div>
          <div class="ph4" style="--d:.3s"><div class="w">Step 2</div><h4>Launch Skilling with one cohort</h4><p>Ejadah SOPs as short courses, reviewed by your HSE team; WhatsApp delivery; certificates on the record.</p><div class="who">BetterPlace</div></div>
          <div class="ph4" style="--d:.45s"><div class="w">Step 3</div><h4>Test the deployment check</h4><p>Deployment reads training and exam results; exceptions logged with a named approver.</p><div class="who">Measured</div></div>
          <div class="ph4" style="--d:.6s"><div class="w">In parallel</div><h4>Scope Hire on one request</h4><p>One upcoming request or walk-in drive, its sources, scorecard and handoff into your recruitment journey.</p><div class="who">Scoped</div></div>
        </div>
        <div class="foot" style="margin-top:12px;color:rgba(255,255,255,.6)">Dates are agreed at kick-off. Detailed timeline, security pack and hosting dependencies are in the appendix.</div>
      </div>`, { glow: true }),
    notes: n([
      '<b>Lead with the strip:</b> “Your attendance change requests and the UAE hosting move stay first. This runs with its own team.” (Confirm team names with Rahul before the meeting.)',
      'Walk the four steps. Do not give dates; say they are agreed at kick-off.',
      '“Hire is scoped in parallel on one real request, so nothing waits.”',
    ]),
  },

  {
    ...plainSlide('ev9', 'darker', 'Two decisions',
      'Two decisions for today',
      'One Skilling pilot and one Hire request. <em>That is all we need to start.</em>',
      `<div class="v2-asks">
        <div class="a" style="--d:.15s"><div class="k">Decision 1 · Skilling pilot</div><h4>One entity or cohort, one owner, agreed measures</h4>
          <ul><li><b>Pilot entity or cohort</b>, for example Arkan guards or Idama soft services.</li><li><b>A named owner</b> from training or HSE.</li><li><b>Baseline measures</b> agreed before launch.</li></ul>
          <div class="m"><b>If Arkan:</b> days waiting for a required training or exam result, with overrides tracked separately from waiting for a site vacancy. <b>If Idama:</b> course completion and evidence by site.</div></div>
        <div class="a" style="--d:.3s"><div class="k">Decision 2 · Hire scoping</div><h4>One upcoming request or walk-in drive, one HR owner</h4>
          <ul><li><b>One request or drive</b> due in the coming weeks.</li><li><b>A named HR owner</b> to map sources, scorecard and handoff.</li><li><b>Measure:</b> time from approved request to a qualified shortlist.</li></ul>
          <div class="m"><b>Contact:</b> Anuj Saxena, Director, Product · anuj.saxena@betterplace.co.in. Commercials follow in a separate proposal once scope is agreed.</div></div>
      </div>`, { glow: true }),
    notes: n([
      'Close the loop on the cover: “Two decisions.” Ask each one directly and write down the answers.',
      'If Arkan is chosen, say the measure out loud: days waiting for a result, overrides separate from vacancies.',
      'If asked about price: “Per active worker per month; a proposal once scope is agreed.” No numbers.',
    ]),
  },

  {
    ...plainSlide('ev10', 'light', 'Optional · Dubai Holding',
      'Optional · if Dubai Holding leadership is in the room',
      'What a successful Ejadah rollout makes reusable across the group, <em>set up once and offered to each company that chooses it.</em>',
      `<div>
        <div class="v2-reuse">
          <div class="r" style="--d:.1s"><span class="ic">${svg(icons.book)}</span><h4>Course library in many languages</h4><p>Safety and service courses, reviewed once, reused by any company.</p></div>
          <div class="r" style="--d:.18s"><span class="ic">${svg(icons.search)}</span><h4>Request-to-shortlist workflow</h4><p>Agency accounts, walk-in drives and one scorecard standard.</p></div>
          <div class="r" style="--d:.26s"><span class="ic">${svg(icons.lock)}</span><h4>Deployment readiness rule</h4><p>Training and exam results read before deployment, with logged exceptions.</p></div>
          <div class="r" style="--d:.34s"><span class="ic">${svg(icons.users)}</span><h4>One no-rehire check</h4><p>The group policy checked once, subject to data-sharing approval.</p></div>
          <div class="r" style="--d:.42s"><span class="ic">${svg(icons.chart)}</span><h4>Reporting by entity and site</h4><p>The same hierarchy Ejadah uses, rolled up only where the group chooses.</p></div>
        </div>
        <div class="tel-band light" style="margin-top:16px"><span class="bl">What stays with each company</span><p>Its own entities, contracts, data access and decisions. A shared standard only where the group agrees to one, and a <b>data-sharing approval before any cross-company check</b>.</p></div>
        <div class="foot" style="margin-top:10px">Expansion sequencing and company-level assumptions are in the appendix. Nothing here assumes another company’s decision.</div>
      </div>`),
    notes: n([
      '<b>Only show if Dubai Holding leadership attends.</b> Otherwise skip to the appendix or end.',
      '“Everything we set up with Ejadah becomes a template. Other companies can use it if and when they choose.”',
      'Do not name sequencing or headcounts for other companies unless asked; they are in the appendix.',
    ]),
  },
]

const divider: SlideDef = {
  ...plainSlide('evA', 'darker', 'Appendix',
    'Appendix · for questions',
    'Detail behind the meeting: <em>entities, modules, India checks, AI, data and hosting, the full status table.</em>',
    `<div class="tel-band ghost"><span class="bl">In this appendix</span><p>Live entities and integrations · six live modules · what is at stake · scale and proof · walk-in on WhatsApp · India pre-departure checks · the training team’s 2024 list · mandatory courses by trade · SOP course studio · AI capabilities · operations view · data, hosting and identity · the full status table · Dubai Holding sequencing.</p></div>`, { glow: true }),
  notes: n(['Use only to answer questions. Jump with the slide menu.']),
}

export const ejadahV2Slides: SlideDef[] = [
  ...live,
  divider,
  keep('ej2', 'A · Live entities and integrations'),
  keep('ej3', 'A · Six live modules'),
  keep('ej5', 'A · What is at stake'),
  keep('ej6', 'A · Scale and proof'),
  keep('ej8', 'A · Walk-in on WhatsApp'),
  keep('ej9', 'A · India pre-departure checks'),
  keep('ej10a', 'A · Training team’s 2024 list'),
  keep('ej11', 'A · Mandatory courses by trade'),
  keep('ej13', 'A · SOP course studio'),
  keep('ej14', 'A · AI capabilities'),
  keep('ej15', 'A · Operations view'),
  keep('ej16d', 'A · Data, hosting and identity'),
  keep('ej16', 'A · Full status table'),
  keep('ej17', 'A · Dubai Holding sequencing'),
]
