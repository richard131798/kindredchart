import { RICH_DAY_MASTERS, type RichDayMaster } from './day-masters-rich';

export interface CompatibilityPair {
  slug: string;
  stemA: RichDayMaster;
  stemB: RichDayMaster;
  relationType: 'Heavenly Stem Combine' | 'Nurturing Flow' | 'Magnetic Tension' | 'Mirror Resonance';
  baselineScore: number;
  headline: string;
  shortDesc: string;
  uniqueIntro: string;
  scenario: string;
  strengths: string[];
  tableRows: { dimension: string; personAView: string; personBView: string; alignmentTip: string }[];
  script: string;
  faqs: { q: string; a: string }[];
}

const STEM_COMBINE_PAIRS: Record<string, string> = {
  甲: '己', 己: '甲', 乙: '庚', 庚: '乙', 丙: '辛', 辛: '丙',
  丁: '壬', 壬: '丁', 戊: '癸', 癸: '戊',
};

const GENERATES: Record<string, string> = {
  Wood: 'Fire', Fire: 'Earth', Earth: 'Metal', Metal: 'Water', Water: 'Wood',
};

const CONTROLS: Record<string, string> = {
  Wood: 'Earth', Earth: 'Water', Water: 'Fire', Fire: 'Metal', Metal: 'Wood',
};

function stemSlug(en: string): string {
  return en.toLowerCase().replace(/\s+/g, '-');
}

function buildPair(a: RichDayMaster, b: RichDayMaster): CompatibilityPair {
  const slug = `${stemSlug(a.en)}-and-${stemSlug(b.en)}`;
  let relationType: CompatibilityPair['relationType'] = 'Mirror Resonance';
  let baselineScore = 76;

  if (STEM_COMBINE_PAIRS[a.zh] === b.zh) {
    relationType = 'Heavenly Stem Combine';
    baselineScore = 88;
  } else if (GENERATES[a.element] === b.element || GENERATES[b.element] === a.element) {
    relationType = 'Nurturing Flow';
    baselineScore = 84;
  } else if (CONTROLS[a.element] === b.element || CONTROLS[b.element] === a.element) {
    relationType = 'Magnetic Tension';
    baselineScore = 78;
  } else {
    relationType = 'Mirror Resonance';
    baselineScore = a.zh === b.zh ? 75 : 79;
  }

  const feedsDirection =
    GENERATES[a.element] === b.element
      ? `${a.en} naturally fuels ${b.en}`
      : GENERATES[b.element] === a.element
        ? `${b.en} naturally supports ${a.en}`
        : `${a.en} and ${b.en} balance each other through deliberate polarity`;

  const headline = `${a.en} (${a.zh}) and ${b.en} (${b.zh}) Compatibility`;
  const shortDesc = `${a.en} & ${b.en} BaZi love compatibility (${baselineScore}% baseline · ${relationType}): chemistry triggers, conflict rules, and scripts.`.slice(0, 155);

  const uniqueIntro =
    relationType === 'Heavenly Stem Combine'
      ? `Pairing ${a.en} (${a.archetype}) with ${b.en} (${b.archetype}) triggers one of the 5 rare Heavenly Stem Combinations (${a.zh}+${b.zh}) in classical Zi-Ping BaZi—producing an ${baselineScore}% baseline resonance marked by rapid mutual recognition and strong domestic pull.`
      : relationType === 'Nurturing Flow'
        ? `When ${a.en} (${a.archetype}) meets ${b.en} (${b.archetype}), ${feedsDirection} in an ${baselineScore}% productive five-element cycle. Attraction feels supportive early on, provided neither partner quietly shoulders 80% of the emotional labor.`
        : relationType === 'Magnetic Tension'
          ? `${a.en} (${a.archetype}) paired with ${b.en} (${b.archetype}) creates classic ${a.element}-meets-${b.element} creative tension (${baselineScore}% baseline fit): electric physical and intellectual pull on calm weeks, paired with predictable pursuit-or-withdrawal spikes during stressful 30-day transits.`
          : `Two ${a.element} Day Masters—${a.en} (${a.archetype}) and ${b.en} (${b.archetype})—share instinctive shorthand (${baselineScore}% baseline fit). You decode each other’s motives within days, though pride standoffs can stretch past 48 hours unless one person breaks the tie calmly.`;

  const scenario =
    `During a high-pressure work month, ${a.en}’s instinct (${a.stressPattern.toLowerCase()}) collides directly with ${b.en}’s reflex (${b.stressPattern.toLowerCase()}). Recognizing this structural split within the first 24 hours prevents a temporary mood dip from turning into a 3-week silence.`;

  const strengths = [
    `${a.en} contributes ${a.element} momentum: ${a.tagline}`,
    `${b.en} anchors the bond with ${b.element} energy: ${b.tagline}`,
    `Baseline classical fit sits at ${baselineScore}% (${relationType}), shifting ±12% based on both partners’ Spouse Palace Day Branches.`,
    `Healthy pacing rule: limit heated text exchanges to 2 lines and schedule calm repair talks within 24–48 hours.`,
    `Even without an exact partner birth hour, 3-Pillar synastry preserves 75% of the ${a.zh}×${b.zh} compatibility structure.`,
  ];

  const tableRows = [
    {
      dimension: 'Core Emotional Need',
      personAView: a.coreNeed,
      personBView: b.coreNeed,
      alignmentTip: 'Confirm weekly cadence every Sunday',
    },
    {
      dimension: 'Stress Response',
      personAView: a.stressPattern,
      personBView: b.stressPattern,
      alignmentTip: 'Agree on a 24-hour cool-down buffer',
    },
    {
      dimension: 'Love Expression',
      personAView: a.loveStyle,
      personBView: b.loveStyle,
      alignmentTip: 'Translate effort into the other’s language',
    },
    {
      dimension: 'Elemental Polarity',
      personAView: `${a.polarity} ${a.element} (${a.zh})`,
      personBView: `${b.polarity} ${b.element} (${b.zh})`,
      alignmentTip: `${relationType} · ${baselineScore}% fit`,
    },
  ];

  const script =
    relationType === 'Magnetic Tension'
      ? `"I love our ${a.element}-meets-${b.element} spark, and I can tell we both hit overload today. Let’s pause the heavy talk tonight and reconnect fresh tomorrow evening."`
      : relationType === 'Nurturing Flow'
        ? `"I really appreciate how naturally we support each other—this weekend let’s keep plans light and equal so neither of us feels stretched thin."`
        : relationType === 'Heavenly Stem Combine'
          ? `"What we share feels genuinely rare—let’s protect one phone-free evening this week to stay in rhythm before schedules get busy."`
          : `"We both think fast and hold strong standards, so let me drop the ego first: you matter more to me than winning yesterday’s point."`;

  const faqs = [
    {
      q: `Are ${a.en} (${a.zh}) and ${b.en} (${b.zh}) compatible for marriage in BaZi?`,
      a: `${a.en} and ${b.en} carry an ${baselineScore}% baseline ${relationType} fit. Long-term marriage durability also depends on whether your Day Branches (Spouse Palaces) form a Six-Harmony or Six-Clash across your 10-year Luck Pillars.`,
    },
    {
      q: `What causes the biggest conflict between ${a.en} and ${b.en}?`,
      a: `Friction typically appears when ${a.en}’s stress reflex meets ${b.en}’s protective coping style during a 30-day seasonal clash month. Using a 24-hour decompression buffer removes most avoidable escalation.`,
    },
    {
      q: `How can I check our exact ${a.en} × ${b.en} Spouse Palace score?`,
      a: `Enter both birth dates into our free Four Pillars synastry calculator to inspect your exact Day Branches, Five-Element balance, and next 90-day relationship turning point.`,
    },
  ];

  return {
    slug,
    stemA: a,
    stemB: b,
    relationType,
    baselineScore,
    headline,
    shortDesc,
    uniqueIntro,
    scenario,
    strengths,
    tableRows,
    script,
    faqs,
  };
}

export const COMPATIBILITY_PAIRS: CompatibilityPair[] = [];
for (const a of RICH_DAY_MASTERS) {
  for (const b of RICH_DAY_MASTERS) {
    COMPATIBILITY_PAIRS.push(buildPair(a, b));
  }
}
