import { Solar } from 'lunar-typescript';

export type ElementName = 'Wood' | 'Fire' | 'Earth' | 'Metal' | 'Water';
export type Polarity = 'Yang' | 'Yin';

export type RelationshipStage = 'spark' | 'distance' | 'reconnect' | 'longterm';

export interface BirthInput {
  name: string;
  date: string; // YYYY-MM-DD
  time?: string; // HH:MM
  unknownTime?: boolean;
  gender?: 'female' | 'male' | 'other';
  stage?: RelationshipStage;
  utcOffsetHours?: number;
  longitude?: number;
}

export interface PillarDetail {
  label: 'Year' | 'Month' | 'Day' | 'Hour';
  domain: string;
  stemZh: string;
  branchZh: string;
  ganZhi: string;
  stemEn: string;
  branchEn: string;
  stemElement: ElementName;
  branchElement: ElementName;
  polarity: Polarity;
  tenGodZh: string;
  tenGodEn: string;
  naYin: string;
  hiddenStems: { zh: string; en: string; element: ElementName; tenGodEn: string }[];
  isUnknown?: boolean;
}

export interface MonthlyTransit {
  monthLabel: string;
  yearMonth: string;
  ganZhi: string;
  element: ElementName;
  status: 'High Resonance' | 'Caution Window' | 'Steady Flow';
  interaction: string;
  guidance: string;
}

export interface PersonalChart {
  input: BirthInput;
  pillars: PillarDetail[];
  dayMaster: {
    zh: string;
    en: string;
    element: ElementName;
    polarity: Polarity;
    archetypeTitle: string;
    archetypeTagline: string;
    loveStyle: string;
    stressPattern: string;
    coreNeed: string;
  };
  spousePalace: {
    branchZh: string;
    branchEn: string;
    element: ElementName;
    hiddenRoles: string[];
    summary: string;
  };
  elements: Record<ElementName, number>;
  dominantElement: ElementName;
  favorableElement: ElementName;
  currentDaYun: { startYear: number; ganZhi: string; element: ElementName } | null;
  upcomingTransits: MonthlyTransit[];
}

export interface SynastryResult {
  reportCode: string;
  mode: 'couple' | 'solo';
  personA: PersonalChart;
  personB?: PersonalChart;
  resonanceScore: number;
  pairHeadline: string;
  pairSubheadline: string;
  dayMasterRelation: {
    type: 'Harmonizing Combine' | 'Nurturing Flow' | 'Magnetic Tension' | 'Mirror Resonance';
    summary: string;
  };
  spousePalaceRelation: {
    type: 'Six-Harmony Bond' | 'Clash Friction' | 'Trine Flow' | 'Steady Ground';
    summary: string;
  };
  combinedElements: Record<ElementName, number>;
  freeInsight: string;
  hiddenFears: string[];
  turningPointWindow: {
    windowLabel: string;
    trigger: string;
    riskLevel: 'Elevated' | 'Moderate' | 'Opportune';
    preview: string;
  };
  reconnectionScripts: { scenario: string; avoid: string; sendInstead: string }[];
}

export interface DailyEnergySnapshot {
  dateLabel: string;
  dayGanZhi: string;
  dayElement: ElementName;
  clarityScore: number;
  headline: string;
  summary: string;
  guardrails: { ok: boolean; text: string }[];
}

const STEM_META: Record<
  string,
  { en: string; element: ElementName; polarity: Polarity; archetype: string; tagline: string; loveStyle: string; stressPattern: string; coreNeed: string }
> = {
  甲: {
    en: 'Yang Wood',
    element: 'Wood',
    polarity: 'Yang',
    archetype: 'The Steadfast Oak',
    tagline: 'Direct, loyal, and protective — you build love like shelter.',
    loveStyle: 'You show devotion through visible reliability, long-term planning, and standing firmly beside the people you choose.',
    stressPattern: 'When hurt, you stiffen emotionally and turn silent or overly principled instead of admitting vulnerability.',
    coreNeed: 'Respect for your integrity and a partner who matches your honesty without playing mind games.',
  },
  乙: {
    en: 'Yin Wood',
    element: 'Wood',
    polarity: 'Yin',
    archetype: 'The Woven Vine',
    tagline: 'Graceful, perceptive, and deeply adaptable in intimacy.',
    loveStyle: 'You bond through subtle emotional attunement, creating warmth and harmony while quietly anchoring the relationship.',
    stressPattern: 'Under tension, you over-accommodate until silent resentment suddenly makes you detach.',
    coreNeed: 'Consistent reassurance and a partner strong enough to hold space without making you carry all emotional labor.',
  },
  丙: {
    en: 'Yang Fire',
    element: 'Fire',
    polarity: 'Yang',
    archetype: 'The Radiant Sun',
    tagline: 'Magnetic, generous, and unmistakably warm when invested.',
    loveStyle: 'You love openly and vividly, bringing momentum, optimism, and fierce loyalty to your inner circle.',
    stressPattern: 'When met with ambiguity or coldness, your heat spikes quickly—pushing for immediate clarity that can overwhelm quieter partners.',
    coreNeed: 'Reciprocated warmth, emotional transparency, and appreciation rather than passive distance.',
  },
  丁: {
    en: 'Yin Fire',
    element: 'Fire',
    polarity: 'Yin',
    archetype: 'The Hearth Candle',
    tagline: 'Intimate, intuitive, and laser-focused on emotional nuance.',
    loveStyle: 'You remember every small detail and create intense one-on-one devotion that feels unmistakable and soulful.',
    stressPattern: 'You sense subtle shifts in tone immediately and can spiral internally before verifying what your partner actually meant.',
    coreNeed: 'Deep emotional exclusivity, gentle pacing, and spoken affirmation when life gets busy.',
  },
  戊: {
    en: 'Yang Earth',
    element: 'Earth',
    polarity: 'Yang',
    archetype: 'The Mountain Anchor',
    tagline: 'Grounded, patient, and built for enduring commitment.',
    loveStyle: 'You express love through steady presence, dependability, and protecting the emotional stability of the partnership.',
    stressPattern: 'Change and sudden emotional turbulence make you dig in your heels, appearing immovable even when you care deeply.',
    coreNeed: 'Loyalty, calm communication, and time to process major relationship decisions without ultimatums.',
  },
  己: {
    en: 'Yin Earth',
    element: 'Earth',
    polarity: 'Yin',
    archetype: 'The Nurturing Garden',
    tagline: 'Thoughtful, devoted, and quietly magnetic.',
    loveStyle: 'You nurture growth in your partner through practical care, deep listening, and creating a safe emotional sanctuary.',
    stressPattern: 'You absorb your partner’s moods as your own responsibility, leading to quiet overthinking and self-doubt.',
    coreNeed: 'A partner who notices your quiet effort and offers clear, grounded commitment in return.',
  },
  庚: {
    en: 'Yang Metal',
    element: 'Metal',
    polarity: 'Yang',
    archetype: 'The Forged Blade',
    tagline: 'Decisive, fiercely loyal, and allergic to half-measures.',
    loveStyle: 'Once committed, you defend your relationship decisively and express care through action and problem-solving.',
    stressPattern: 'Under emotional conflict, you default to blunt logic or abrupt walls—protecting pride at the cost of softness.',
    coreNeed: 'Direct communication without passive-aggression, plus genuine admiration for your strength.',
  },
  辛: {
    en: 'Yin Metal',
    element: 'Metal',
    polarity: 'Yin',
    archetype: 'The Refined Jewel',
    tagline: 'Discerning, charismatic, and deeply sensitive beneath polish.',
    loveStyle: 'You bring taste, depth, and high standards to intimacy, valuing elegance, emotional intelligence, and mutual pride.',
    stressPattern: 'Criticism or perceived carelessness cuts deeper than you show, often causing cool withdrawal rather than confrontation.',
    coreNeed: 'Attentiveness, refined respect, and a partner who cherishes your sensitivity without bruising your pride.',
  },
  壬: {
    en: 'Yang Water',
    element: 'Water',
    polarity: 'Yang',
    archetype: 'The Deep Ocean',
    tagline: 'Expansive, insightful, and driven by emotional freedom.',
    loveStyle: 'You bring adventure, sharp intuition, and intellectual electricity that keeps a relationship alive and evolving.',
    stressPattern: 'Feeling controlled or boxed into rigid routines triggers sudden distance—even when your feelings are still genuine.',
    coreNeed: 'Trust, breathing room, and an intellectually vibrant partner who flows rather than micromanages.',
  },
  癸: {
    en: 'Yin Water',
    element: 'Water',
    polarity: 'Yin',
    archetype: 'The Quiet Mist',
    tagline: 'Empathic, private, and profoundly perceptive.',
    loveStyle: 'You read beneath the surface effortlessly, offering soulful intimacy and gentle, unspoken understanding.',
    stressPattern: 'When stress peaks, you retreat inward to regulate alone—which partners frequently misread as losing interest.',
    coreNeed: 'Low-pressure emotional safety, patience during quiet seasons, and gentle honesty.',
  },
};

const BRANCH_META: Record<string, { en: string; zodiac: string; element: ElementName; spouseTone: string }> = {
  子: { en: 'Rat (Zi)', zodiac: 'Rat', element: 'Water', spouseTone: 'quick-minded, emotionally fluid, and drawn to mental spark' },
  丑: { en: 'Ox (Chou)', zodiac: 'Ox', element: 'Earth', spouseTone: 'steady, loyal, slow to open up, and deeply committed once bonded' },
  寅: { en: 'Tiger (Yin)', zodiac: 'Tiger', element: 'Wood', spouseTone: 'passionate, independent, and energized by forward momentum' },
  卯: { en: 'Rabbit (Mao)', zodiac: 'Rabbit', element: 'Wood', spouseTone: 'affectionate, aesthetic, sensitive to tone, and harmony-seeking' },
  辰: { en: 'Dragon (Chen)', zodiac: 'Dragon', element: 'Earth', spouseTone: 'ambitious, magnetic, proud, and protective of shared vision' },
  巳: { en: 'Snake (Si)', zodiac: 'Snake', element: 'Fire', spouseTone: 'intense, private, strategic, and deeply selective in trust' },
  午: { en: 'Horse (Wu)', zodiac: 'Horse', element: 'Fire', spouseTone: 'expressive, lively, romantic, and allergic to stagnation' },
  未: { en: 'Goat (Wei)', zodiac: 'Goat', element: 'Earth', spouseTone: 'warm, nurturing, nostalgic, and deeply attuned to home comfort' },
  申: { en: 'Monkey (Shen)', zodiac: 'Monkey', element: 'Metal', spouseTone: 'witty, adaptable, restless under routine, and playful' },
  酉: { en: 'Rooster (You)', zodiac: 'Rooster', element: 'Metal', spouseTone: 'detail-oriented, candid, refined, and high-standard in devotion' },
  戌: { en: 'Dog (Xu)', zodiac: 'Dog', element: 'Earth', spouseTone: 'protective, principled, loyal, and guarded until trust is proven' },
  亥: { en: 'Pig (Hai)', zodiac: 'Pig', element: 'Water', spouseTone: 'generous, romantic, forgiving, and craving soulful closeness' },
};

const SHISHEN_EN: Record<string, string> = {
  比肩: 'Companion (Equal Drive)',
  劫财: 'Rival Energy (Bold Passion)',
  食神: 'Artisan Flow (Warmth & Ease)',
  伤官: 'Expressive Spark (Intensity)',
  偏财: 'Indirect Wealth (Spontaneity)',
  正财: 'Direct Wealth (Stability)',
  七杀: 'Seven Killings (Magnetic Edge)',
  正官: 'Direct Officer (Commitment)',
  偏印: 'Indirect Resource (Intuition)',
  正印: 'Direct Resource (Emotional Safety)',
};

const WU_XING_MAP: Record<string, ElementName> = {
  木: 'Wood',
  火: 'Fire',
  土: 'Earth',
  金: 'Metal',
  水: 'Water',
};

const SIX_CLASHES: Record<string, string> = {
  子: '午', 午: '子', 丑: '未', 未: '丑', 寅: '申', 申: '寅',
  卯: '酉', 酉: '卯', 辰: '戌', 戌: '辰', 巳: '亥', 亥: '巳',
};

const SIX_HARMONIES: Record<string, string> = {
  子: '丑', 丑: '子', 寅: '亥', 亥: '寅', 卯: '戌', 戌: '卯',
  辰: '酉', 酉: '辰', 巳: '申', 申: '巳', 午: '未', 未: '午',
};

const TRINE_GROUPS: string[][] = [
  ['申', '子', '辰'],
  ['寅', '午', '戌'],
  ['巳', '酉', '丑'],
  ['亥', '卯', '未'],
];

const STEM_COMBINES: Record<string, string> = {
  甲: '己', 己: '甲', 乙: '庚', 庚: '乙', 丙: '辛', 辛: '丙',
  丁: '壬', 壬: '丁', 戊: '癸', 癸: '戊',
};

const GENERATES: Record<ElementName, ElementName> = {
  Wood: 'Fire',
  Fire: 'Earth',
  Earth: 'Metal',
  Metal: 'Water',
  Water: 'Wood',
};

const CONTROLS: Record<ElementName, ElementName> = {
  Wood: 'Earth',
  Earth: 'Water',
  Water: 'Fire',
  Fire: 'Metal',
  Metal: 'Wood',
};

function isTrine(a: string, b: string): boolean {
  return a !== b && TRINE_GROUPS.some((g) => g.includes(a) && g.includes(b));
}

function parseDateAndTime(dateStr: string, timeStr?: string, unknownTime?: boolean) {
  const parts = (dateStr || '1994-07-18').split('-').map((n) => parseInt(n, 10));
  const y = Number.isFinite(parts[0]) && parts[0] >= 1900 && parts[0] <= 2035 ? parts[0] : 1994;
  const m = Number.isFinite(parts[1]) && parts[1] >= 1 && parts[1] <= 12 ? parts[1] : 7;
  const d = Number.isFinite(parts[2]) && parts[2] >= 1 && parts[2] <= 31 ? parts[2] : 18;
  let hh = 12;
  let mm = 0;
  if (!unknownTime && timeStr && /^\d{1,2}:\d{2}/.test(timeStr)) {
    const [h, min] = timeStr.split(':').map((n) => parseInt(n, 10));
    if (Number.isFinite(h) && h >= 0 && h <= 23) hh = h;
    if (Number.isFinite(min) && min >= 0 && min <= 59) mm = min;
  }
  return { y, m, d, hh, mm };
}

function buildPillar(
  label: PillarDetail['label'],
  domain: string,
  ganZhi: string,
  tenGodZh: string,
  naYin: string,
  hideGans: string[],
  hideShiShens: string[],
  isUnknown = false
): PillarDetail {
  const stemZh = ganZhi.charAt(0) || '甲';
  const branchZh = ganZhi.charAt(1) || '子';
  const sm = STEM_META[stemZh] || STEM_META['甲'];
  const bm = BRANCH_META[branchZh] || BRANCH_META['子'];
  const hiddenStems = (hideGans || []).map((hg, i) => {
    const hMeta = STEM_META[hg] || STEM_META['甲'];
    const ssZh = hideShiShens?.[i] || '';
    return {
      zh: hg,
      en: hMeta.en,
      element: hMeta.element,
      tenGodEn: SHISHEN_EN[ssZh] || ssZh || 'Latent Support',
    };
  });
  return {
    label,
    domain,
    stemZh: isUnknown ? '—' : stemZh,
    branchZh: isUnknown ? '' : branchZh,
    ganZhi: isUnknown ? '3-Pillar' : ganZhi,
    stemEn: isUnknown ? 'Optional' : sm.en,
    branchEn: isUnknown ? 'Birth time omitted' : bm.en,
    stemElement: sm.element,
    branchElement: bm.element,
    polarity: sm.polarity,
    tenGodZh: isUnknown ? '' : tenGodZh,
    tenGodEn: isUnknown ? '3-Pillar Mode' : SHISHEN_EN[tenGodZh] || (label === 'Day' ? 'Day Master (Core Self)' : tenGodZh),
    naYin: isUnknown ? '' : naYin,
    hiddenStems: isUnknown ? [] : hiddenStems,
    isUnknown,
  };
}

export function calculatePersonalChart(input: BirthInput): PersonalChart {
  const { y, m, d, hh, mm } = parseDateAndTime(input.date, input.time, input.unknownTime);
  const solar = Solar.fromYmdHms(y, m, d, hh, mm, 0);
  const lunar = solar.getLunar();
  const ec = lunar.getEightChar();

  const yearPillar = buildPillar(
    'Year',
    'Social Aura',
    ec.getYear(),
    ec.getYearShiShenGan(),
    ec.getYearNaYin(),
    ec.getYearHideGan(),
    ec.getYearShiShenZhi()
  );
  const monthPillar = buildPillar(
    'Month',
    'Career & Drive',
    ec.getMonth(),
    ec.getMonthShiShenGan(),
    ec.getMonthNaYin(),
    ec.getMonthHideGan(),
    ec.getMonthShiShenZhi()
  );
  const dayPillar = buildPillar(
    'Day',
    'Spouse Palace',
    ec.getDay(),
    '日主',
    ec.getDayNaYin(),
    ec.getDayHideGan(),
    ec.getDayShiShenZhi()
  );
  const hourPillar = buildPillar(
    'Hour',
    'Inner Desires',
    ec.getTime(),
    ec.getTimeShiShenGan(),
    ec.getTimeNaYin(),
    ec.getTimeHideGan(),
    ec.getTimeShiShenZhi(),
    Boolean(input.unknownTime)
  );

  const pillars = [yearPillar, monthPillar, dayPillar, hourPillar];

  // Deterministic Five-Element distribution (weighted: Month branch = seasonal ruler)
  const rawEl: Record<ElementName, number> = { Wood: 0, Fire: 0, Earth: 0, Metal: 0, Water: 0 };
  const weights = [1.0, 1.45, 1.25, input.unknownTime ? 0 : 1.0];
  pillars.forEach((p, idx) => {
    const w = weights[idx];
    if (!w) return;
    rawEl[p.stemElement] += 10 * w;
    rawEl[p.branchElement] += 12 * w;
    p.hiddenStems.forEach((h, hIdx) => {
      rawEl[h.element] += (hIdx === 0 ? 5 : 2.5) * w;
    });
  });

  const maxRaw = Math.max(...Object.values(rawEl), 1);
  const elements = {} as Record<ElementName, number>;
  (Object.keys(rawEl) as ElementName[]).forEach((k) => {
    elements[k] = Math.max(12, Math.min(96, Math.round((rawEl[k] / maxRaw) * 86 + 8)));
  });

  const sortedEls = (Object.keys(rawEl) as ElementName[]).sort((a, b) => rawEl[b] - rawEl[a]);
  const dominantElement = sortedEls[0];
  const favorableElement = sortedEls[sortedEls.length - 1];

  const dmMeta = STEM_META[dayPillar.stemZh] || STEM_META['丙'];
  const spMeta = BRANCH_META[dayPillar.branchZh] || BRANCH_META['午'];

  // Current 10-year Luck Pillar (DaYun)
  let currentDaYun: PersonalChart['currentDaYun'] = null;
  try {
    const yun = ec.getYun(input.gender === 'male' ? 1 : 0);
    const daYuns = yun.getDaYun();
    const nowYear = new Date().getFullYear();
    const active = daYuns.filter((dy) => dy.getStartYear() <= nowYear && dy.getGanZhi()).pop() || daYuns[1];
    if (active && active.getGanZhi()) {
      const gz = active.getGanZhi();
      const el = (STEM_META[gz.charAt(0)] || STEM_META['甲']).element;
      currentDaYun = { startYear: active.getStartYear(), ganZhi: gz, element: el };
    }
  } catch {
    currentDaYun = null;
  }

  // Deterministic next 12 monthly transits against user's Spouse Palace
  const upcomingTransits: MonthlyTransit[] = [];
  const startDate = new Date();
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  for (let i = 0; i < 12; i++) {
    const dt = new Date(startDate.getFullYear(), startDate.getMonth() + i, 15);
    const ms = Solar.fromYmdHms(dt.getFullYear(), dt.getMonth() + 1, 15, 12, 0, 0);
    const mGz = ms.getLunar().getEightChar().getMonth();
    const mStem = mGz.charAt(0);
    const mBranch = mGz.charAt(1);
    const mEl = (STEM_META[mStem] || STEM_META['甲']).element;

    let status: MonthlyTransit['status'] = 'Steady Flow';
    let interaction = `${mEl} seasonal energy`;
    let guidance = 'Good month for steady habits, low-drama quality time, and quiet alignment.';

    if (SIX_CLASHES[dayPillar.branchZh] === mBranch) {
      status = 'Caution Window';
      interaction = `Spouse Palace Clash (${dayPillar.branchZh} ↔ ${mBranch})`;
      guidance = 'Heightened emotional sensitivity and schedule friction. Avoid ultimatums; let tension cool 48 hours before serious talks.';
    } else if (SIX_HARMONIES[dayPillar.branchZh] === mBranch || isTrine(dayPillar.branchZh, mBranch)) {
      status = 'High Resonance';
      interaction = `Spouse Palace Harmony (${dayPillar.branchZh} + ${mBranch})`;
      guidance = 'Peak window for deepening trust, honest reconciliation, travel together, or defining the next commitment milestone.';
    } else if (mEl === favorableElement) {
      status = 'High Resonance';
      interaction = `Favorable ${favorableElement} Support`;
      guidance = 'Your chart receives balancing energy—conversations feel noticeably lighter and misunderstandings clear faster.';
    }

    upcomingTransits.push({
      monthLabel: `${monthNames[dt.getMonth()]} ${dt.getFullYear()}`,
      yearMonth: `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}`,
      ganZhi: mGz,
      element: mEl,
      status,
      interaction,
      guidance,
    });
  }

  return {
    input,
    pillars,
    dayMaster: {
      zh: dayPillar.stemZh,
      en: dmMeta.en,
      element: dmMeta.element,
      polarity: dmMeta.polarity,
      archetypeTitle: dmMeta.archetype,
      archetypeTagline: dmMeta.tagline,
      loveStyle: dmMeta.loveStyle,
      stressPattern: dmMeta.stressPattern,
      coreNeed: dmMeta.coreNeed,
    },
    spousePalace: {
      branchZh: dayPillar.branchZh,
      branchEn: spMeta.en,
      element: spMeta.element,
      hiddenRoles: dayPillar.hiddenStems.map((h) => h.tenGodEn),
      summary: `Your Spouse Palace sits in ${spMeta.en} (${spMeta.element}), indicating an inner draw toward partners who are ${spMeta.spouseTone}.`,
    },
    elements,
    dominantElement,
    favorableElement,
    currentDaYun,
    upcomingTransits,
  };
}

function makeReportCode(a: PersonalChart, b?: PersonalChart): string {
  const seed = `${a.input.date}|${b?.input.date || 'solo'}|${a.dayMaster.zh}|${b?.dayMaster.zh || ''}`;
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const num = (Math.abs(h) % 8999) + 1000;
  return `B${num}`;
}

function buildStageScripts(
  stage: RelationshipStage,
  relType: SynastryResult['dayMasterRelation']['type'],
  nameB: string,
  cautionElement: ElementName
): { scenario: string; avoid: string; sendInstead: string }[] {
  const bank: Record<RelationshipStage, Record<SynastryResult['dayMasterRelation']['type'], { scenario: string; avoid: string; sendInstead: string }[]>> = {
    spark: {
      'Harmonizing Combine': [
        { scenario: `Deepening momentum with ${nameB} after a strong first few dates`, avoid: '"I feel like we’re soulmates—are you seeing anyone else?"', sendInstead: `"I had an unexpectedly grounded time with you last night. Let’s do something unhurried next week when your schedule clears."` },
        { scenario: `Checking reciprocity without rushing exclusivity`, avoid: 'Double-texting if replies slow down for 12 hours.', sendInstead: `"Busy week on my end too—let’s catch up over a real conversation Thursday instead of texting in fragments."` },
        { scenario: `Setting your relational standard early`, avoid: 'Accepting last-minute 10 PM invitations to stay agreeable.', sendInstead: `"Tonight’s already spoken for, though I’d love to see you Saturday afternoon if you’re free."` },
      ],
      'Nurturing Flow': [
        { scenario: `Keeping early warmth mutual so you don’t over-give`, avoid: 'Organizing every date and emotional check-in yourself.', sendInstead: `"I picked the last spot—your turn to surprise me with somewhere you actually love this weekend."` },
        { scenario: `Handling a brief dip in texting speed`, avoid: '"Did I say something wrong yesterday?"', sendInstead: `"Hope your week is treating you gently—no rush to text, catch me when you come up for air."` },
        { scenario: `Transitioning from casual banter to real depth`, avoid: 'Interrogating their past relationship history over text.', sendInstead: `"I’m really enjoying our rhythm—curious what a genuinely good year looks like for you right now."` },
      ],
      'Magnetic Tension': [
        { scenario: `Channeling high chemistry into trust instead of push-pull games`, avoid: 'Matching perceived coolness with artificial silence for 4 days.', sendInstead: `"You’re intriguing to read—I prefer straightforward plans over guessing games, so tell me when you’re free for a proper drink."` },
        { scenario: `Cooling down an early misunderstanding`, avoid: 'Sending a 3-paragraph explanation analyzing their tone.', sendInstead: `"Text flattens tone—let’s leave it light tonight and laugh about it in person."` },
        { scenario: `Testing emotional availability early`, avoid: 'Hoping intense spark automatically turns into reliability.', sendInstead: `"Chemistry is easy to spot with us; what matters to me is follow-through. Let’s lock in Friday by tomorrow noon."` },
      ],
      'Mirror Resonance': [
        { scenario: `Preventing early ego competition with ${nameB}`, avoid: 'Subtly trying to prove who cares less.', sendInstead: `"I don’t play cool when I actually enjoy someone’s company—let’s plan something fun next week."` },
        { scenario: `Slowing down an overly intense first month`, avoid: 'Spending 6 straight nights together then burning out.', sendInstead: `"Loved this weekend—I’m taking two quiet evenings to reset so I can bring my best energy to Friday."` },
        { scenario: `Aligning expectations cleanly`, avoid: 'Assuming they share your exact timeline because you think alike.', sendInstead: `"We click fast, which is rare. I’m dating with real intention this year—curious where your head is at."` },
      ],
    },
    distance: {
      'Harmonizing Combine': [
        { scenario: `Breaking a 48-hour quiet spell during a ${cautionElement} transit`, avoid: '"Are you pulling away from me? Just tell me the truth."', sendInstead: `"I can tell this week has been heavy on your plate. Take space tonight—no pressure to perform, let’s reset tomorrow."` },
        { scenario: `Naming distance calmly without triggering guilt`, avoid: 'Listing every missed call from the past two weeks.', sendInstead: `"I feel closest to you when we’re in steady contact. Let’s find a rhythm this week that doesn’t feel stretched for either of us."` },
        { scenario: `Reopening warmth after a tense evening`, avoid: 'Demanding an immediate apology before bedtime.', sendInstead: `"We’re on the same side even when our timing slips—wishing you a calm morning, let’s talk fresh after work."` },
      ],
      'Nurturing Flow': [
        { scenario: `Stepping back from over-functioning when ${nameB} goes quiet`, avoid: 'Sending three check-in messages trying to fix their mood.', sendInstead: `"I’m giving you breathing room to sort through this week—reach out when you’re ready for something light."` },
        { scenario: `Protecting your energy without punishing them`, avoid: 'Passive-aggressive one-word replies.', sendInstead: `"I’m unplugging for the evening to recharge with friends—let’s connect tomorrow once we’ve both had a breather."` },
        { scenario: `Inviting clear reciprocity`, avoid: '"I do everything for us and you barely notice."', sendInstead: `"I love showing up for you, and I feel most secure when plans feel mutual—let’s pick a night you can take the lead on."` },
      ],
      'Magnetic Tension': [
        { scenario: `Interrupting the pursuit-retreat spiral with ${nameB}`, avoid: '"Why do you shut down every single time things get real?"', sendInstead: `"I noticed we both hit overload earlier. I’m stepping back from the heavy talk tonight—let’s revisit calmly once the static clears."` },
        { scenario: `Sending a low-pressure warmth anchor after 3 days of space`, avoid: 'Asking "Where do we stand?" over text.', sendInstead: `"Passed that spot we joked about last month—no heavy talk needed, just hope your week is easing up."` },
        { scenario: `Holding a calm boundary around inconsistent effort`, avoid: 'Issuing an emotional ultimatum at midnight.', sendInstead: `"I value what we share too much for hot-and-cold guessing. When you’re ready for steady pacing, I’m open to talking."` },
      ],
      'Mirror Resonance': [
        { scenario: `Breaking a stubborn silence standoff`, avoid: 'Waiting to see who caves first out of pride.', sendInstead: `"Neither of us enjoys backing down, so I’ll go first—I care more about us than winning yesterday’s point. Coffee tomorrow?"` },
        { scenario: `De-escalating mutual defensiveness`, avoid: 'Re-arguing exact wording from two days ago.', sendInstead: `"Let’s drop the courtroom replay—tell me the one thing you actually needed from me in that moment."` },
        { scenario: `Resetting weekly cadence`, avoid: 'Letting logistical friction pile up silently.', sendInstead: `"Let’s protect one phone-free evening this week just to remember why we actually like each other."` },
      ],
    },
    reconnect: {
      'Harmonizing Combine': [
        { scenario: `Opening a calm door after silence without desperation`, avoid: '"I can’t stop thinking about you, please give us another chance."', sendInstead: `"Hope life has been kind to you lately. I’ve had a lot of clarity these past weeks—open to a relaxed coffee if you’re ever up for it."` },
        { scenario: `Responding to a brief breadcrumb text from ${nameB}`, avoid: 'Instantly dumping months of unprocessed feelings.', sendInstead: `"Good to hear from you—things have been steady and full on my side. How has your month been treating you?"` },
        { scenario: `Addressing what changed before restarting`, avoid: 'Pretending the old conflict pattern never happened.', sendInstead: `"I still value our bond, and I only want to revisit it if we both handle stress differently than before."` },
      ],
      'Nurturing Flow': [
        { scenario: `Re-establishing dignity after over-investing previously`, avoid: 'Apologizing for having normal emotional needs.', sendInstead: `"Looking back, I realized I moved too fast trying to smooth everything over. Wishing you genuine peace this season."` },
        { scenario: `Inviting a grounded first meetup`, avoid: 'Agreeing to late-night ambiguous hangouts.', sendInstead: `"I’d enjoy catching up over a daytime walk next week—no heavy agenda, just honest conversation."` },
        { scenario: `Evaluating whether ${nameB} is truly ready`, avoid: 'Accepting vague promises without concrete behavior.', sendInstead: `"Words are easy between us; let’s see how steady things feel over the next 30 days before labeling anything."` },
      ],
      'Magnetic Tension': [
        { scenario: `Reopening contact during a favorable timing window`, avoid: 'Sending a midnight emotional wall of text.', sendInstead: `"Something made me smile about our trip today—zero pressure, just sending warm thoughts your way."` },
        { scenario: `Holding composure when ${nameB} tests your reaction`, avoid: 'Snapping back sarcastically or over-explaining.', sendInstead: `"I hear you. I’m in a much calmer headspace now, so I’m happy to talk when it feels mutual and respectful."` },
        { scenario: `Setting the condition for real reconciliation`, avoid: 'Jumping straight back into the old push-pull loop.', sendInstead: `"Our chemistry was never the question—our conflict pacing was. If we try again, we build clear cool-down rules from day one."` },
      ],
      'Mirror Resonance': [
        { scenario: `Softening pride after a heated breakup`, avoid: 'Waiting for them to admit 100% fault.', sendInstead: `"With a bit of distance, I can see my half of the stubbornness clearly. No expectations—just wanted to leave things with warmth."` },
        { scenario: `Testing mutual openness`, avoid: 'Subtle social-media mind games.', sendInstead: `"If you’re open to a straightforward catch-up next week without old scorecards, let me know."` },
        { scenario: `Rebuilding fresh footing`, avoid: 'Relitigating the breakup in the first 20 minutes.', sendInstead: `"Let’s treat this as meeting the updated versions of each other rather than replaying last year."` },
      ],
    },
    longterm: {
      'Harmonizing Combine': [
        { scenario: `Refreshing romance during a routine ${cautionElement} quarter`, avoid: '"We feel like roommates lately."', sendInstead: `"I miss having you all to myself without logistics—let’s block Saturday evening completely off-grid."` },
        { scenario: `Navigating a major financial or relocation decision`, avoid: 'Pushing for agreement when both are exhausted.', sendInstead: `"Let’s each write our top 2 non-negotiables and review them Sunday morning over coffee with zero rush."` },
        { scenario: `Pre-empting an active Spouse Palace clash month`, avoid: 'Ignoring rising fatigue until a small chore triggers a blowout.', sendInstead: `"Next month is packed for both of us—let’s agree now to give each other extra grace and a 24-hour pause before big talks."` },
      ],
      'Nurturing Flow': [
        { scenario: `Rebalancing invisible household or emotional labor`, avoid: 'Keeping quiet until resentment boils over.', sendInstead: `"I want to keep feeling warm and generous with you, which means I need us to split two recurring weekly tasks differently."` },
        { scenario: `Asking for emotional presence after a hard day`, avoid: 'Hoping they magically guess what you need.', sendInstead: `"I don’t need solutions tonight—just 15 minutes of you listening and holding space would mean everything."` },
        { scenario: `Deepening long-term alignment`, avoid: 'Treating check-ins like performance reviews.', sendInstead: `"What’s one small thing I could do this month that would make life feel 20% lighter for you?"` },
      ],
      'Magnetic Tension': [
        { scenario: `Stopping recurring power struggles in long-term commitment`, avoid: 'Escalating volume when your partner goes quiet.', sendInstead: `"I’m pausing right now because I love us more than this argument. Let’s take 30 minutes and come back calmer."` },
        { scenario: `Repairing quickly after a sharp comment`, avoid: 'Letting icy silence linger for three days.', sendInstead: `"My tone crossed the line earlier. You matter more than my point—can we reset tonight?"` },
        { scenario: `Aligning future milestones`, avoid: 'Assuming resistance means lack of love.', sendInstead: `"I know big transitions feel heavy for you; let’s break the next 90 days into one simple step we both feel good about."` },
      ],
      'Mirror Resonance': [
        { scenario: `Breaking mutual stubbornness in marriage/long-term partnership`, avoid: 'Keeping an unspoken ledger of past compromises.', sendInstead: `"We’re both strong-willed, which is why we work—let’s pick the solution that protects our peace, not our ego."` },
        { scenario: `Creating healthy individuality inside a close bond`, avoid: 'Taking solo recharge needs personally.', sendInstead: `"Take Sunday afternoon totally for yourself—I’ll do the same and we’ll meet for dinner energized."` },
        { scenario: `Quarterly partnership alignment`, avoid: 'Waiting for a crisis to talk about shared direction.', sendInstead: `"Let’s take an hour this weekend to map what we want the next six months to feel like together."` },
      ],
    },
  };
  return bank[stage]?.[relType] || bank.distance['Magnetic Tension'];
}

export function calculateSynastry(inputA: BirthInput, inputB?: BirthInput): SynastryResult {
  const personA = calculatePersonalChart(inputA);
  const mode: 'couple' | 'solo' = inputB ? 'couple' : 'solo';
  const stage: RelationshipStage = inputA.stage || 'distance';

  if (!inputB) {
    const caution = personA.upcomingTransits.slice(0, 4).find((t) => t.status === 'Caution Window') || personA.upcomingTransits[1];
    const score = 74 + ((personA.elements[personA.favorableElement] % 12));
    return {
      reportCode: makeReportCode(personA),
      mode: 'solo',
      personA,
      resonanceScore: Math.min(89, score),
      pairHeadline: `${personA.dayMaster.en} — ${personA.dayMaster.archetypeTitle}`,
      pairSubheadline: `${personA.dayMaster.archetypeTagline}`,
      dayMasterRelation: {
        type: 'Mirror Resonance',
        summary: personA.dayMaster.loveStyle,
      },
      spousePalaceRelation: {
        type: 'Steady Ground',
        summary: personA.spousePalace.summary,
      },
      combinedElements: personA.elements,
      freeInsight: `${personA.input.name || 'Your'} ${personA.dayMaster.en} (${personA.dayMaster.zh}) Day Master brings unmistakable ${personA.dayMaster.element} intensity into intimacy. ${personA.dayMaster.stressPattern} Because your chart currently runs lowest on ${personA.favorableElement}, you instinctively magnetize partners who carry strong ${personA.favorableElement} traits—creating instant spark that requires deliberate pacing.`,
      hiddenFears: [
        `Giving more emotional clarity than you receive, then feeling forced to shrink your standards to keep the peace.`,
        `Mistaking intense early chemistry during a ${personA.dominantElement} surge for long-term relational safety.`,
        `Repeating the same stress-response loop whenever your Spouse Palace (${personA.spousePalace.branchEn}) enters a seasonal clash.`,
      ],
      turningPointWindow: {
        windowLabel: caution.monthLabel,
        trigger: caution.interaction,
        riskLevel: caution.status === 'Caution Window' ? 'Elevated' : 'Opportune',
        preview: caution.guidance,
      },
      reconnectionScripts: buildStageScripts(stage, 'Mirror Resonance', 'your partner', caution.element),
    };
  }

  const personB = calculatePersonalChart(inputB);
  const stemA = personA.dayMaster.zh;
  const stemB = personB.dayMaster.zh;
  const elA = personA.dayMaster.element;
  const elB = personB.dayMaster.element;
  const spA = personA.spousePalace.branchZh;
  const spB = personB.spousePalace.branchZh;

  let score = 68;
  let dmRel: SynastryResult['dayMasterRelation'];

  if (STEM_COMBINES[stemA] === stemB) {
    score += 14;
    dmRel = {
      type: 'Harmonizing Combine',
      summary: `${personA.dayMaster.en} and ${personB.dayMaster.en} form a rare Heavenly Stem Combination (${stemA}+${stemB})—creating unmistakable magnetic recognition and strong long-term pull.`,
    };
  } else if (GENERATES[elA] === elB || GENERATES[elB] === elA) {
    score += 10;
    const giver = GENERATES[elA] === elB ? personA.input.name || 'You' : personB.input.name || 'Your partner';
    const receiver = GENERATES[elA] === elB ? personB.input.name || 'your partner' : personA.input.name || 'you';
    dmRel = {
      type: 'Nurturing Flow',
      summary: `${giver} naturally feeds ${receiver}’s elemental momentum (${elA} ↔ ${elB}), creating warmth and natural support—provided the giver doesn’t quietly burn out.`,
    };
  } else if (CONTROLS[elA] === elB || CONTROLS[elB] === elA) {
    score += 5;
    dmRel = {
      type: 'Magnetic Tension',
      summary: `${elA} and ${elB} sit in a creative-control polarity: intensely attractive on good days, yet prone to power struggles and emotional retreat when stress spikes.`,
    };
  } else {
    score += 7;
    dmRel = {
      type: 'Mirror Resonance',
      summary: `Shared ${elA} wiring creates rapid mutual understanding and aligned instincts, though neither of you enjoys backing down first after an argument.`,
    };
  }

  let spRel: SynastryResult['spousePalaceRelation'];
  if (SIX_HARMONIES[spA] === spB) {
    score += 7;
    spRel = {
      type: 'Six-Harmony Bond',
      summary: `Your Spouse Palaces (${spA} + ${spB}) lock in a classic Six-Harmony bond—indicating natural domestic rhythm and deep emotional stickiness.`,
    };
  } else if (SIX_CLASHES[spA] === spB) {
    score -= 3;
    spRel = {
      type: 'Clash Friction',
      summary: `Your Spouse Palaces (${spA} ↔ ${spB}) sit in direct opposition. Attraction stays electric, but small misunderstandings escalate fast unless you establish deliberate cool-down rules.`,
    };
  } else if (isTrine(spA, spB)) {
    score += 6;
    spRel = {
      type: 'Trine Flow',
      summary: `Your Spouse Palaces (${spA} & ${spB}) harmonize in a Trine alliance—supporting easy recovery after conflict and aligned lifestyle goals.`,
    };
  } else {
    score += 2;
    spRel = {
      type: 'Steady Ground',
      summary: `Your Spouse Palaces (${spA} & ${spB}) interact without structural clash, letting timing cycles and communication habits steer the long-term outcome.`,
    };
  }

  // Bonus if Partner B supplies Person A's missing element
  if (personB.dominantElement === personA.favorableElement) score += 4;
  if (personA.dominantElement === personB.favorableElement) score += 3;
  score = Math.max(63, Math.min(89, score));

  const combinedElements = {} as Record<ElementName, number>;
  (['Wood', 'Fire', 'Earth', 'Metal', 'Water'] as ElementName[]).forEach((el) => {
    combinedElements[el] = Math.round((personA.elements[el] + personB.elements[el]) / 2);
  });

  const nameA = personA.input.name || 'You';
  const nameB = personB.input.name || 'Your partner';
  const caution =
    personA.upcomingTransits.slice(0, 5).find((t) => t.status === 'Caution Window') ||
    personB.upcomingTransits.slice(0, 5).find((t) => t.status === 'Caution Window') ||
    personA.upcomingTransits[1];

  return {
    reportCode: makeReportCode(personA, personB),
    mode: 'couple',
    personA,
    personB,
    resonanceScore: score,
    pairHeadline: `${personA.dayMaster.en} × ${personB.dayMaster.en} — ${dmRel.type}`,
    pairSubheadline: `${personA.dayMaster.archetypeTitle} meets ${personB.dayMaster.archetypeTitle}. ${spRel.type} in the Spouse Palace.`,
    dayMasterRelation: dmRel,
    spousePalaceRelation: spRel,
    combinedElements,
    freeInsight: `${nameA}’s ${personA.dayMaster.en} (${personA.dayMaster.zh}) Day Master naturally seeks ${personA.dayMaster.coreNeed.toLowerCase()} Meanwhile, ${nameB}’s ${personB.dayMaster.en} (${personB.dayMaster.zh}) processes tension differently: ${personB.dayMaster.stressPattern} That exact polarity explains why the moments you try hardest to fix things can accidentally push ${nameB} further into a defensive shell.`,
    hiddenFears: [
      `${nameB} privately worries about failing your emotional expectations—so pulling back feels safer to their ${personB.dayMaster.element} nervous system than risking another heated talk.`,
      `${nameA}’s biggest hidden trigger is ambiguity: when ${nameB} goes quiet, your ${personA.dayMaster.element} instinct escalates pursuit right when lowering pressure would pull them back.`,
      `During ${caution.monthLabel} (${caution.interaction}), external work or family stress can spill directly into your Spouse Palace unless boundaries are framed calmly.`,
    ],
    turningPointWindow: {
      windowLabel: caution.monthLabel,
      trigger: caution.interaction,
      riskLevel: caution.status === 'Caution Window' ? 'Elevated' : 'Moderate',
      preview: caution.guidance,
    },
    reconnectionScripts: buildStageScripts(stage, dmRel.type, nameB, caution.element),
  };
}

export function calculateDailyEnergy(chart: PersonalChart, now = new Date()): DailyEnergySnapshot {
  const solar = Solar.fromYmdHms(now.getFullYear(), now.getMonth() + 1, now.getDate(), 12, 0, 0);
  const ec = solar.getLunar().getEightChar();
  const dayGz = ec.getDay();
  const stem = dayGz.charAt(0);
  const branch = dayGz.charAt(1);
  const el = (STEM_META[stem] || STEM_META['水']).element;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dateLabel = `${days[now.getDay()]} · ${months[now.getMonth()]} ${now.getDate()}`;

  let score = 78;
  let headline = `${el} & ${chart.favorableElement} Alignment Day`;
  let summary = `Today’s ${el} pillar softens friction around your ${chart.dayMaster.en} Day Master. Prioritize concise warmth over heavy relationship audits.`;

  if (SIX_CLASHES[chart.spousePalace.branchZh] === branch) {
    score = 68;
    headline = `Spouse Palace Sensitivity (${el} Day)`;
    summary = `Today’s branch clashes with your ${chart.spousePalace.branchEn} Spouse Palace. Keep texts light and postpone big relationship talks by 24 hours.`;
  } else if (SIX_HARMONIES[chart.spousePalace.branchZh] === branch || el === chart.favorableElement) {
    score = 89;
    headline = `High-Resonance ${el} Window`;
    summary = `Today directly supports your favorable ${chart.favorableElement} element. Emotional conversations land softly and invitations get warmer responses.`;
  }

  return {
    dateLabel,
    dayGanZhi: dayGz,
    dayElement: el,
    clarityScore: score,
    headline,
    summary,
    guardrails: [
      { ok: true, text: 'Keep text check-ins light, grounded, and under two sentences.' },
      { ok: true, text: `Lean into ${chart.favorableElement} pacing: calm presence beats over-explaining.` },
      { ok: false, text: 'Avoid revisiting unresolved past arguments late at night.' },
    ],
  };
}

export const DAY_MASTER_ARTICLES = Object.entries(STEM_META).map(([zh, meta]) => {
  const slug = meta.en.toLowerCase().replace(/\s+/g, '-') + '-day-master-in-love';
  return {
    zh,
    slug,
    ...meta,
    bestMatches:
      meta.element === 'Wood'
        ? ['Yin Water', 'Yang Fire', 'Yin Earth']
        : meta.element === 'Fire'
          ? ['Yang Wood', 'Yin Metal', 'Yang Earth']
          : meta.element === 'Earth'
            ? ['Yang Fire', 'Yin Metal', 'Yang Wood']
            : meta.element === 'Metal'
              ? ['Yang Earth', 'Yin Water', 'Yin Wood']
              : ['Yang Metal', 'Yin Wood', 'Yang Fire'],
  };
});
