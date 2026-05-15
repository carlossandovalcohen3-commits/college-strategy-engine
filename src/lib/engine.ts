import { UNIVERSITIES, type University, type Region, type Climate, type Setting, type Size } from "./universities";

export interface Profile {
  name?: string;
  gpa: number;
  sat?: number | null;
  interests: string[];
  regions: Region[];   // empty = any
  climate: Climate | "Any";
  setting: Setting | "Any";
  size: Size | "Any";
  major?: string;      // what they want to study (free text)
  maxCost?: number;    // max annual cost in USD
}

export interface Match {
  uni: University;
  score: number;
  tier: "Reach" | "Target" | "Likely";
  gpaGap: number;
  satGap: number;
  matchedInterests: string[];
  reasons: string[];
}

const GPA_PENALTY_PER_TENTH = 7;
const SAT_PENALTY_PER_50 = 5;
const INTEREST_BONUS = 9;
const REGION_PENALTY = 18;
const PREF_PENALTY = 8; // climate/setting/size mismatch
const ABOVE_BONUS_PER_TENTH = 2.5;

export function score(uni: University, p: Profile): { score: number; matched: string[]; reasons: string[]; gpaGap: number; satGap: number } {
  let s = 100;
  const reasons: string[] = [];

  // GPA
  const gpaGap = +(uni.reqGpa - p.gpa).toFixed(2);
  if (gpaGap > 0) {
    s -= (gpaGap / 0.1) * GPA_PENALTY_PER_TENTH;
  } else {
    s += Math.min(8, (Math.abs(gpaGap) / 0.1) * ABOVE_BONUS_PER_TENTH);
    reasons.push("GPA at or above median");
  }

  // SAT (only if provided)
  let satGap = 0;
  if (p.sat && p.sat > 0) {
    satGap = uni.reqSat - p.sat;
    if (satGap > 0) s -= (satGap / 50) * SAT_PENALTY_PER_50;
    else reasons.push("Test scores in range");
  }

  // Region
  if (p.regions.length > 0 && !p.regions.includes(uni.region)) {
    s -= REGION_PENALTY;
  } else if (p.regions.length > 0) {
    reasons.push(`Located in your preferred region (${uni.region})`);
  }

  // Climate / setting / size
  if (p.climate !== "Any" && p.climate !== uni.climate) s -= PREF_PENALTY;
  if (p.setting !== "Any" && p.setting !== uni.setting) s -= PREF_PENALTY;
  if (p.size !== "Any" && p.size !== uni.size) s -= PREF_PENALTY * 0.6;

  // Interest overlap
  const matched = p.interests.filter((i) => uni.topInterests.includes(i));
  s += matched.length * INTEREST_BONUS;
  if (matched.length >= 2) reasons.push(`Strong interest fit: ${matched.slice(0, 3).join(", ")}`);

  // Acceptance modifier (small): more selective schools harder to crack
  s -= (1 - uni.acceptance) * 6;

  const final = Math.max(0, Math.min(99, Math.round(s * 10) / 10));
  return { score: final, matched, reasons, gpaGap, satGap };
}

export function tierFor(score: number): Match["tier"] {
  if (score >= 70) return "Likely";
  if (score >= 45) return "Target";
  return "Reach";
}

export function rankMatches(p: Profile, limit = 8): Match[] {
  return UNIVERSITIES.map((uni) => {
    const r = score(uni, p);
    return {
      uni,
      score: r.score,
      tier: tierFor(r.score),
      gpaGap: r.gpaGap,
      satGap: r.satGap,
      matchedInterests: r.matched,
      reasons: r.reasons,
    } as Match;
  })
    .filter((match) => !p.maxCost || match.uni.costOfAttendance <= p.maxCost)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function generateRoadmap(uni: University, p: Profile) {
  const matched = p.interests.filter((i) => uni.topInterests.includes(i));
  const focus = matched[0] || p.interests[0] || "your strongest interest";
  const gap = +(uni.reqGpa - p.gpa).toFixed(2);

  let academic: string;
  if (gap > 0.3) {
    academic = `Your GPA is ${gap.toFixed(2)} below ${uni.name}'s typical admit. Build a clear upward trend in junior/senior year — particularly in courses tied to ${focus}. Consider one additional honors or AP in that lane to anchor the narrative.`;
  } else if (gap > 0) {
    academic = `You're within striking distance (gap: ${gap.toFixed(2)}). Lock in the highest possible junior-year GPA and pair it with one signature project in ${focus} that you can write about with specificity.`;
  } else {
    academic = `Your GPA is at or above the ${uni.name} median — you're academically credible. Differentiate now: a tangible outcome in ${focus} (publication, competition, shipped product, leadership scale) is what tips a competitive file.`;
  }

  const essay = `Open with a sensory, specific moment from your work in ${focus}. Then connect it to ${uni.name}'s identity — "${uni.vibe}" — and to one named program: ${uni.strengths[0]}. Admissions readers reward students who can name what they want from the school, not just praise it.`;

  const ec = `Aim for depth over breadth in ${focus}. One sustained, escalating commitment beats five surface-level clubs. Look for a role where the outcome is measurable: people led, dollars raised, code shipped, audience reached.`;

  const timeline = [
    { phase: "Next 90 days", task: `Pick one ${focus} project with a public, dated outcome. Put it on the calendar.` },
    { phase: "3–6 months", task: `Draft a personal statement linking ${focus} to ${uni.strengths[0]} at ${uni.name}.` },
    { phase: "6–9 months", task: "Line up two recommenders who can speak to your trajectory, not just your grades." },
    { phase: "Final stretch", task: `Tailor the "Why ${uni.name}" supplement: name 2 courses, 1 professor, 1 club. Be specific.` },
  ];

  return { academic, essay, ec, timeline, focus };
}
