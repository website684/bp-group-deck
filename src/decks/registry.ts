import type { DeckDef, SlideDef } from '../lib/types'
import { groupSlides } from './group'
import { aiLabsSlides } from './ai-labs'
import { skillbetterSlides } from './skillbetter'
import { attendanceSlides } from './attendance'
import { payrollSlides } from './payroll'
import { verifySlides } from './verify'
import { hireOnboardSlides } from './hire-onboard'
import { hrisSlides } from './hris'
import { staffbetterSlides } from './staffbetter'
import { aasaanjobsSlides } from './aasaanjobs'
import { gigbetterSlides } from './gigbetter'
import { industryDecks } from './industries'
import { incentivesSlides } from './incentives'
import { salesStorySlides } from './sales-story'
import { mfgStorySlides } from './mfg-story'
import { gobetterSlides } from './gobetter'
import { nkStorySlides } from './nk-story'
import { nkRichStorySlides } from './nk-rich-story'
import { saelSlides } from './sael'
import { pwcClmsSlides } from './pwc-clms'
import { clmsV2Slides } from './clms-v2'
import { skillbetterV2Slides } from './skillbetter-v2'
import { clmsSlides, clmsShortSlides } from './clms'
import { jllSlides } from './jll'
import { jllCapgeminiSlides } from './jll-capgemini'
import { rilContentSlides } from './ril-content'
import { clmsPillarSlides } from './clms-pillars'
import { tataElectronicsSlides } from './tata-electronics'
import { hyundaiSlides, hyundaiBriefSlides } from './hyundai'
import { bpclAiSlides } from './bpcl-ai'
import { skhSlides } from './skh'
import { itcHotelsSlides } from './itc-hotels'
import { snabbitSlides } from './snabbit'
import { ejadahSlides } from './ejadah'
import { ejadahV2Slides } from './ejadah-v2'
import { syrmaSlides } from './syrma'
import { syrmaReviewSlides } from './syrma-review'
import { dtssLmsSlides } from './dtss-story'
import { smcLmsSlides } from './smc-story'
import { edelweissSlides } from './edelweiss'
import { rilIncentiveOsSlides } from './ril-incentive-os'

export const decks: DeckDef[] = [
  {
    id: 'edelweiss', title: 'Edelweiss Life · sales training on skillBetter + AI', group: 'story',
    tagline: 'For the sales training team: sales employees and about 6,000 advisors in their own language. Languages, a Hindi reel made for them, engagement feed, AI course drafting, live classes against their February list, AI Sales Coach on their products, the weekly view, data and DPDP, a 30-day one-zone start. Talk tracks on N. Link-only.',
    slides: edelweissSlides,
  },
  {
    id: 'ejadah-v2', title: 'goBetter × Ejadah · Dubai Holding leadership review', group: 'story',
    tagline: 'Twelve slides for the founder in Dubai: live today, where Hire and Skilling fit, Hire on one Arkan request, a two-minute demo, Skilling, the proposed deployment check, AI, value map, platform and JLL proof, Dubai Holding waves, how we start and the decisions. Every section of the original exec deck repurposed. Talk tracks on N. Link-only.',
    slides: ejadahV2Slides,
  },
  {
    id: 'ejadah', title: 'Ejadah · Hire and Skilling on goBetter', group: 'story',
    tagline: 'Cross-sell for Ejadah (Dubai Holding), live on goBetter for contracts to attendance: Hire before selection (agencies, walk-ins, scorecards), India pre-departure checks, Skilling as the focus (their 2024 brief met, mandatory by trade, no training no deployment, SOPs in their languages), AI, group waves. Presenter cues on N. Link-only.',
    slides: ejadahSlides,
  },
  {
    id: 'snabbit', title: 'Snabbit · goBetter HRMS', group: 'story',
    tagline: 'HRMS demo for Snabbit (8 Dec 2026): their 13 requirements in their numbering (onboarding with ID/PAN/bank, attendance, payroll, mid-month incentives, absconding, PIP, leave, notice, assets, partner documents, wage-change alerts, dashboards, maker-checker), then integrations, plan, commercials shape and support. Presenter cues on N. Link-only.',
    slides: snabbitSlides,
  },
  {
    id: 'itc-hotels', title: 'ITC Hotels · goBetter for one property', group: 'story',
    tagline: 'One hotel, the full associate journey: hire, verify, onboard, learn (grooming, food and fire safety), rosters with break shifts, attendance, leave, payroll, exit; GM dashboard, AI, Royal Orchid proof, one-property pilot. Presenter cues on N. Link-only.',
    slides: itcHotelsSlides,
  },
  {
    id: 'syrma-review', title: 'Syrma SGS · leadership review', group: 'story',
    tagline: 'Leadership cut (22 Dec 2026) built on the 16 Nov meeting: their eight asks with status, modules one by one, three IT slides, South then North rollout. Presenter cues on N. Link-only.',
    slides: syrmaReviewSlides,
  },
  {
    id: 'syrma', title: 'Syrma SGS · goBetter CLMS', group: 'story',
    tagline: 'CLMS for Syrma SGS: 8,250 contract workers, 14 plants across states, new plants, 48% women, customer audits. Link-only.',
    slides: syrmaSlides,
  },
  {
    id: 'smc-lms', title: 'SMC · iLearnSMC on skillBetter', group: 'story',
    tagline: 'LMS for SMC India (SIS): their iLearnSMC concept met point by point — WhatsApp delivery, 3 attempts and certificate, Bronze→Diamond tiers, six-level escalation, Blue Tree onboarding gate, sector tracks, L&D dashboards. Link-only.',
    slides: smcLmsSlides,
  },
  {
    id: 'dtss-lms', title: 'DTSS · skillBetter LMS', group: 'story',
    tagline: 'LMS for DTSS (SIS): trainers and employees on one app, AI content upgrade, site trainer sessions, certification, nudges and customer-facing training reports. Link-only.',
    slides: dtssLmsSlides,
  },
  {
    id: 'ril-incentive-os', title: 'Reliance Retail · Incentive OS', group: 'story',
    tagline: 'For the RIL SPOC who signs off adoption: the Excel chain today, one engine for four verticals, the 100% March–April pilot match, real screens, controls, system fit, data and security, and the 8-week go-live plan. Link-only.',
    slides: rilIncentiveOsSlides,
  },
  {
    id: 'skh', title: 'SKH · goBetter CLMS', group: 'story',
    tagline: 'CLMS re-cut for SKH: their numbers, the CHRO\'s four questions answered in flow, 12-hour overtime at 2x, worker voice, references and commercials. Link-only.',
    slides: skhSlides,
  },
  {
    id: 'bpcl-ai', title: 'BPCL · AI Labs use cases', group: 'story',
    tagline: 'IOWMS processes, the agents that take the chasing out of each, three agents in action, how to start, then AI Labs capabilities. Link-only.',
    slides: bpclAiSlides,
  },
  {
    id: 'hyundai', title: 'Hyundai Motor India · CLMS evaluation panel', group: 'story',
    tagline: 'Panel agenda order (23 Nov 2026): overview and clientele, the 13 feature areas with status, lifecycle slides plus float pool, structures, access, AI, integrations, security, implementation, support and licensing, then the clickable demo. Link-only.',
    slides: hyundaiSlides,
  },
  {
    id: 'hyundai-brief', title: 'Hyundai Motor India · goBetter CLMS (read-through)', group: 'story',
    tagline: 'Leave-behind for the HMIL team: one-page summary, scale and case studies, compliance by design, their asks, AI, integrations, implementation; 18-slide appendix. Link-only.',
    slides: hyundaiBriefSlides,
  },
  {
    id: 'tata-electronics', title: 'Tata Electronics · CLMS working session', group: 'story',
    tagline: 'Seven problems in lifecycle order for the Components business HR team: onboarding to first punch, absenteeism, rostering, line time, attrition, compliance reports, BI. Link-only.',
    slides: tataElectronicsSlides,
  },
  {
    id: 'group', next: 'ai-labs', title: 'The BetterPlace Group Story', group: 'story',
    tagline: 'The executive pitch in 16 slides — problem, cost, model, every product, proof and how to start. The one to open the meeting with.',
    // Executive cut: cover → problem → cost → buyer value → model → lifecycle →
    // products → AI → services → outcomes → why us → start. Deep decks carry the rest.
    slides: ['s1', 's2', 's13b', 's2b', 's5', 's6', 's7', 's8', 's8b', 's9', 's10', 's11', 's12', 's14', 's14b', 'sclose']
      .map((id) => groupSlides.find((s) => s.id === id)!),
  },
  {
    id: 'why-betterplace', next: 'group', title: 'Why BetterPlace Exists · The Story', group: 'story',
    tagline: 'The soul-of-the-company deck — the invisible workforce, one rider’s journey through everything we run, Retail Samarth, and the AI turn. Link-only; not listed on the hub.',
    slides: nkStorySlides,
  },
  {
    id: 'why-betterplace-nikhil', next: 'group', title: 'BetterPlace · The Product-Rich Nikhil Cut', group: 'story',
    tagline: 'The original Ravi story, preserved and refined: designed product screens, worker versus employer value, operating proof and the business underneath.',
    slides: nkRichStorySlides,
  },
  {
    id: 'ril-content', next: 'skillbetter', title: 'Reliance O2C · Skilling Content & Commercials', group: 'story',
    tagline: 'Content pitch for Reliance O2C: 250 trades, five formats from AI 2D to camera and SCORM, per-minute rates, software at ₹5 per user per month on the existing PO. Link-only.',
    slides: rilContentSlides,
  },
  {
    id: 'jll-capgemini', next: 'jll', title: 'JLL × Capgemini · Attendance Response', group: 'story',
    tagline: 'Response to the six requirement items for CG and WNS sites: workflow, sample reports, network backup, timeline to 15 Nov with UAT, risk assessment, data storage, hardware, liability. Link-only.',
    slides: jllCapgeminiSlides,
  },
  {
    id: 'jll', next: 'clms', title: 'JLL · Site Workforce Capabilities', group: 'story',
    tagline: 'For JLL India Work Dynamics — sign in and sign out, digitised attendance, induction, work order permits and safe work method, on the CLMS and HCM platform. Link-only.',
    slides: jllSlides,
  },
  {
    id: 'clms-pillars', next: 'pwc-clms', title: 'CLMS · The Six Capabilities', group: 'story',
    tagline: 'The campaign deck — onboarding and verification, attendance and rostering, compliance, manpower budget and productivity, worker voice, and payroll and billing reconciliation. One slide per capability, each written to double as a mailer.',
    slides: clmsPillarSlides,
  },
  {
    id: 'pwc-clms', next: 'mfg-story', title: 'CLMS 2.0 · for PwC', group: 'story',
    tagline: 'Joint proposal for PwC India — AI-driven contract-labour deployment optimisation (~30%) and time-office automation, grounded in BPCL and Reliance deployments.',
    slides: pwcClmsSlides,
  },
  {
    id: 'sael', next: 'mfg-story', title: 'SAEL · Contract Labour & Plant Compliance', group: 'story',
    tagline: 'Built for the SAEL demo — work orders, CLRA licensed strength, vendor PF/ESI reconciliation, gate passes, attendance and overtime, closing on the BPCL deployment.',
    slides: saelSlides,
  },
  {
    id: 'sales-story', next: 'mfg-story', title: 'goBetter for Sales Teams', group: 'story',
    tagline: 'The story for revenue leaders — field and retail sellers hired, trained, coached, tracked and incentivised on one platform.',
    slides: salesStorySlides,
  },
  {
    id: 'mfg-story', next: 'gobetter', title: 'goBetter for Manufacturing', group: 'story',
    tagline: 'The story for plant leaders — contract labour sourced, verified, gate-passed, attended, paid, kept compliant and safety-trained on one platform.',
    slides: mfgStorySlides,
  },
  {
    id: 'ai-labs', next: 'skillbetter', title: 'AI Labs', group: 'ai',
    tagline: 'The flagship. Build an AI worker in 10 minutes — the studio, the agent roster, deterministic workflows, in-chat apps, pricing and live proof.',
    slides: aiLabsSlides,
  },
  {
    id: 'gobetter', next: 'ai-labs', title: 'goBetter · The Full Suite', group: 'product',
    tagline: 'All eight software modules in one deck — hire, onboard, verify, attend, payroll, incentives, LMS and the HRIS core they share.',
    slides: gobetterSlides,
  },
  {
    id: 'skillbetter-v2', title: 'skillBetter LMS v2', group: 'product',
    tagline: 'Follow a learner through a course, then prepare and review a cohort as the training manager.',
    slides: skillbetterV2Slides,
  },
  {
    id: 'skillbetter', next: 'hire-onboard', title: 'skillBetter · LMS', group: 'product',
    tagline: '88% completion vs 25% industry — translation in 15 minutes, reels, gamification, proctored assessments, admin console.',
    slides: skillbetterSlides,
  },
  {
    id: 'hire-onboard', next: 'verify', title: 'Hire & Onboard', group: 'product',
    tagline: 'Full ATS + digital onboarding: WhatsApp-apply, AI screening, 10-minute self-onboarding straight into payroll.',
    slides: hireOnboardSlides,
  },
  {
    id: 'verify', next: 'clms', title: 'verifyBetter · BGV', group: 'product',
    tagline: 'India’s first digital frontline BGV — 50K cases/day, <24hr TAT, red/yellow/green portfolio view.',
    slides: verifySlides,
  },
  {
    id: 'clms-v2', title: 'goBetter CLMS v2', group: 'product',
    tagline: 'Follow one contractor from work order and gate clearance through payroll and invoice review.',
    slides: clmsV2Slides,
  },
  {
    id: 'clms', next: 'attendance', title: 'goBetter CLMS · Contract Labour', group: 'product',
    tagline: 'For companies with contract workers: Reliance and BPCL, the labour codes, the 100% compliance check, a feature map, each module with its smaller features, tax and pay questions, security, what is live and how to start.',
    slides: clmsSlides,
  },
  {
    id: 'clms-short', next: 'clms', title: 'goBetter CLMS · 20-minute version', group: 'product',
    tagline: 'For a leadership call: 19 slides from the full CLMS deck. Press N for presenter cues.',
    slides: clmsShortSlides,
  },
  {
    id: 'attendance', next: 'payroll', title: 'Attendance · manageBetter', group: 'product',
    tagline: 'Face-verified, geo-fenced, spoof-proof attendance with rostering, approvals and a policy engine.',
    slides: attendanceSlides,
  },
  {
    id: 'incentives', next: 'hris', title: 'goBetter Incentives', group: 'product',
    tagline: 'Every sale rewarded, every rupee explained — AI-built schemes, live earnings in the associate’s pocket, disputes that close themselves.',
    slides: incentivesSlides,
  },
  {
    id: 'payroll', next: 'incentives', title: 'Payroll & Compliance', group: 'product',
    tagline: 'Never inherit a vendor’s PF/ESI liability — challan OCR, worker-by-worker reconciliation, audit-ready.',
    slides: payrollSlides,
  },
  {
    id: 'hris', next: 'staffbetter', title: 'goBetter HRIS Core', group: 'product',
    tagline: 'One worker record every module reads — employee master, 360° profiles, embedded BI.',
    slides: hrisSlides,
  },
  {
    id: 'staffbetter', next: 'aasaanjobs', title: 'staffBetter · Managed Staffing', group: 'services',
    tagline: 'Full-time frontline staffing with employer-of-record compliance — deployed in 24–72 hours from the verified 25M+ pool.',
    slides: staffbetterSlides,
  },
  {
    id: 'aasaanjobs', next: 'gigbetter', title: 'Aasaanjobs · Staffing Solutions', group: 'services',
    tagline: 'The India staffing brand — 23,000+ outsourced manpower, 25+ cities, >95% client retention. Recruitment, onboarding and payroll end to end.',
    slides: aasaanjobsSlides,
  },
  {
    id: 'gigbetter', next: 'ai-labs', title: 'gigBetter · On-demand Gig', group: 'services',
    tagline: 'Outcome-billed gig deployment in under 24 hours — GPS + photo proof on every task, <4% no-shows.',
    slides: gigbetterSlides,
  },
  ...industryDecks,
]

export function getDeck(id: string): DeckDef | undefined {
  return decks.find((d) => d.id === id)
}

/** Modules that can be stitched into a custom flow */
export const COMPOSABLE = ['ai-labs', 'skillbetter', 'hire-onboard', 'verify', 'attendance', 'payroll', 'incentives', 'hris', 'staffbetter', 'aasaanjobs', 'gigbetter']

export function composeCustom(mods: string[]): SlideDef[] {
  const opening = groupSlides.filter((s) => ['s1', 's2', 's3', 's5'].includes(s.id))
  const closing = groupSlides.filter((s) => ['s13', 's15', 'sclose'].includes(s.id))
  const middle = mods
    .filter((m) => COMPOSABLE.includes(m))
    .flatMap((m) => getDeck(m)?.slides ?? [])
  // de-dupe by id in case module decks share group slides
  const seen = new Set<string>()
  return [...opening, ...middle, ...closing].filter((s) => {
    if (seen.has(s.id)) return false
    seen.add(s.id)
    return true
  })
}

export function buildCustomDeck(mods: string[]): DeckDef {
  return {
    id: 'custom',
    title: 'Custom flow',
    tagline: 'Stitched for this meeting',
    group: 'story',
    slides: composeCustom(mods),
  }
}
