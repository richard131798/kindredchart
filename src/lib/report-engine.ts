import type { SynastryResult } from './bazi-engine';

export interface ReportSection {
  pageNumber: number;
  chapter: string;
  title: string;
  subtitle: string;
  body: string[];
  callout?: { label: string; text: string };
  isCalendarBump?: boolean;
  isCoachVoucher?: boolean;
}

export interface FullBlueprintReport {
  reportCode: string;
  generatedAt: string;
  engineMode: 'deterministic' | 'llm-enhanced';
  title: string;
  subtitle: string;
  sections: ReportSection[];
}

export function buildTwentyPageReport(
  syn: SynastryResult,
  includeCalendarBump = true
): FullBlueprintReport {
  const a = syn.personA;
  const b = syn.personB;
  const nameA = a.input.name || 'You';
  const nameB = b?.input.name || 'Your Ideal Partner';
  const dateLabel = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const firstHalfMonths = a.upcomingTransits.slice(0, 6);
  const secondHalfMonths = a.upcomingTransits.slice(6, 12);

  const sections: ReportSection[] = [
    {
      pageNumber: 1,
      chapter: 'COVER',
      title: syn.mode === 'couple' ? `${nameA} & ${nameB}` : `${nameA} · Personal Love Blueprint`,
      subtitle: `${syn.pairHeadline} · Resonance Index ${syn.resonanceScore}%`,
      body: [
        `Prepared exclusively from deterministic Four Pillars (BaZi) solar-term astronomy for Report #${syn.reportCode} on ${dateLabel}.`,
        `This 20-page dossier translates 3,000-year-old Eastern elemental dynamics into clear, practical relationship psychology, timing windows, and communication strategy.`,
      ],
      callout: {
        label: 'CHART VERIFICATION',
        text: `${nameA}: ${a.pillars.map((p) => `${p.label} ${p.ganZhi}`).join(' · ')}${b ? `  |  ${nameB}: ${b.pillars.map((p) => `${p.label} ${p.ganZhi}`).join(' · ')}` : ''}`,
      },
    },
    {
      pageNumber: 2,
      chapter: 'CHAPTER 01 · EXECUTIVE SUMMARY',
      title: 'The Core Magnetic Equation',
      subtitle: `${syn.dayMasterRelation.type} · ${syn.spousePalaceRelation.type}`,
      body: [
        syn.dayMasterRelation.summary,
        syn.spousePalaceRelation.summary,
        `Your overall Resonance Index of ${syn.resonanceScore}% reflects high emotional pull paired with specific timing mechanics. In Eastern synastry, scores between 70% and 86% often belong to the most memorable relationships because creative tension keeps attraction alive once both partners understand each other’s stress language.`,
      ],
    },
    {
      pageNumber: 3,
      chapter: 'CHAPTER 02 · YOUR DAY MASTER',
      title: `${nameA}: ${a.dayMaster.en} (${a.dayMaster.archetypeTitle})`,
      subtitle: a.dayMaster.archetypeTagline,
      body: [
        `Love Expression: ${a.dayMaster.loveStyle}`,
        `Core Emotional Need: ${a.dayMaster.coreNeed}`,
        `In your natal pillars, ${a.dominantElement} is your strongest active frequency (${a.elements[a.dominantElement]}%), while ${a.favorableElement} (${a.elements[a.favorableElement]}%) is your balancing element. Whenever life feels chaotic, restoring ${a.favorableElement} pacing immediately stabilizes your emotional judgment.`,
      ],
    },
    {
      pageNumber: 4,
      chapter: 'CHAPTER 02 · YOUR STRESS SIGNATURE',
      title: `How ${nameA} Reacts Under Relational Uncertainty`,
      subtitle: `Spouse Palace: ${a.spousePalace.branchEn} (${a.spousePalace.element})`,
      body: [
        `Stress Pattern: ${a.dayMaster.stressPattern}`,
        a.spousePalace.summary,
        `Hidden Stems inside your Day Branch reveal latent relational roles: ${a.spousePalace.hiddenRoles.join(', ') || 'Direct emotional clarity'}. These hidden tones explain why surface-level dating advice rarely feels tailored to you.`,
      ],
    },
    {
      pageNumber: 5,
      chapter: 'CHAPTER 03 · PARTNER PROFILE',
      title: b
        ? `${nameB}: ${b.dayMaster.en} (${b.dayMaster.archetypeTitle})`
        : `Your Ideal Elemental Counterpart (${a.favorableElement} Archetype)`,
      subtitle: b ? b.dayMaster.archetypeTagline : `Why ${a.favorableElement} energy calms your nervous system instantly`,
      body: b
        ? [
            `Love Expression: ${b.dayMaster.loveStyle}`,
            `Stress Pattern: ${b.dayMaster.stressPattern}`,
            `Core Emotional Need: ${b.dayMaster.coreNeed}`,
          ]
        : [
            `Without an active partner chart entered, your natal balance points directly toward ${a.favorableElement}-rich partners who ground your ${a.dominantElement} momentum.`,
            `Partners carrying strong ${a.favorableElement} traits help you shift out of hyper-vigilance into relaxed emotional trust.`,
          ],
    },
    {
      pageNumber: 6,
      chapter: 'CHAPTER 04 · FIVE-ELEMENT CHEMISTRY',
      title: 'The Elemental Pull & Missing-Piece Map',
      subtitle: `Combined Dominant Element vs. Balancing Element`,
      body: [
        `Combined Five-Element Profile — Wood ${syn.combinedElements.Wood}% · Fire ${syn.combinedElements.Fire}% · Earth ${syn.combinedElements.Earth}% · Metal ${syn.combinedElements.Metal}% · Water ${syn.combinedElements.Water}%.`,
        `In BaZi compatibility, chemistry is rarely created by being identical. It is created when one partner carries the exact element the other chart is starving for. The friction happens when you expect the other person to process conflict using your dominant element instead of theirs.`,
      ],
    },
    {
      pageNumber: 7,
      chapter: 'CHAPTER 04 · EMOTIONAL ECONOMY',
      title: 'Who Carries the Momentum vs. Who Sets the Pace',
      subtitle: 'Balancing pursuit and retreat before burnout starts',
      body: [
        syn.freeInsight,
        `Practical Rule: The partner with higher Fire or Wood energy naturally initiates repairs first, while the partner with higher Water or Metal energy needs quiet processing space before words feel safe. Respecting a 12–24 hour decompression buffer removes 70% of unnecessary arguments.`,
      ],
    },
    {
      pageNumber: 8,
      chapter: 'CHAPTER 05 · SPOUSE PALACE DEEP DIVE',
      title: 'Inside the House of Marriage & Intimacy',
      subtitle: `${a.spousePalace.branchEn}${b ? ` × ${b.spousePalace.branchEn}` : ''} Structural Reading`,
      body: [
        syn.spousePalaceRelation.summary,
        `Your Day Branch governs how you experience daily domestic life, trust repair, and emotional safety behind closed doors—far more accurately than a Western Sun sign, which only tracks the solar month.`,
      ],
    },
    {
      pageNumber: 9,
      chapter: 'CHAPTER 05 · ATTACHMENT & SECURITY',
      title: 'Why Conflict Repeats on the Same Script',
      subtitle: 'Decoding the invisible trigger loop',
      body: [
        `Loop Step 1 — External pressure or silence triggers ${nameA}’s ${a.dayMaster.element} alarm system.`,
        `Loop Step 2 — Attempting to resolve tension immediately feels like urgent care to ${nameA}, yet lands as emotional pressure on ${nameB}’s Spouse Palace.`,
        `Loop Step 3 — ${nameB} withdraws to avoid saying the wrong thing, which confirms ${nameA}’s worst fear of disconnection. Interrupting Step 2 breaks the entire cycle.`,
      ],
    },
    {
      pageNumber: 10,
      chapter: 'CHAPTER 06 · HIDDEN FEARS',
      title: 'Three Unspoken Fears Driving the Dynamic',
      subtitle: 'What neither partner usually says out loud',
      body: syn.hiddenFears.map((f, i) => `0${i + 1}. ${f}`),
    },
    {
      pageNumber: 11,
      chapter: 'CHAPTER 06 · TRUST ARCHITECTURE',
      title: 'How Loyalty Is Built & Broken Between You',
      subtitle: 'Micro-behaviors that register as devotion',
      body: [
        `For ${nameA} (${a.dayMaster.en}): consistency between words and follow-through matters more than grand apologies.`,
        b
          ? `For ${nameB} (${b.dayMaster.en}): emotional safety grows fastest when tough topics are raised calmly without public embarrassment or rapid-fire texting.`
          : `For your ideal partner: calm directness and unhurried presence build rapid attachment trust.`,
      ],
    },
    {
      pageNumber: 12,
      chapter: 'CHAPTER 07 · COMMUNICATION LANDMINES',
      title: 'Three Phrases That Shut Down Resonance',
      subtitle: 'And what to replace them with immediately',
      body: [
        `Landmine 1 — Cornering for instant answers during an elevated transit window.`,
        `Landmine 2 — Sending multi-paragraph emotional essays over text when tone cannot be heard.`,
        `Landmine 3 — Testing loyalty through passive distance instead of warm, grounded boundaries.`,
      ],
    },
    {
      pageNumber: 13,
      chapter: 'CHAPTER 07 · BREAKTHROUGH SCRIPTS',
      title: 'Exact 3-Step Reconnection & Boundary Scripts',
      subtitle: 'Tested low-pressure language aligned to your charts',
      body: syn.reconnectionScripts.map(
        (s, i) => `Script ${i + 1} (${s.scenario}): Avoid ${s.avoid} → Send instead: ${s.sendInstead}`
      ),
    },
    {
      pageNumber: 14,
      chapter: 'CHAPTER 08 · 10-YEAR LUCK PILLAR',
      title: 'Your Current 10-Year Destiny Cycle (DaYun)',
      subtitle: a.currentDaYun
        ? `Active Pillar since ${a.currentDaYun.startYear}: ${a.currentDaYun.ganZhi} (${a.currentDaYun.element})`
        : 'Current Decade Transition Overview',
      body: [
        a.currentDaYun
          ? `${nameA} is currently navigating a ${a.currentDaYun.element} 10-Year Luck Pillar (${a.currentDaYun.ganZhi}, active from ${a.currentDaYun.startYear}). This macro backdrop shapes which relationship qualities feel non-negotiable in this chapter of your life.`
          : `Your current decade favors deeper emotional authenticity over surface-level chemistry.`,
        `When your 10-year cycle shifts, relationships that cannot mature to match your new standard either evolve sharply or fall away to make room for alignment.`,
      ],
    },
    {
      pageNumber: 15,
      chapter: 'CHAPTER 08 · NEXT 90-DAY TURNING POINT',
      title: `Priority Alert: ${syn.turningPointWindow.windowLabel}`,
      subtitle: `${syn.turningPointWindow.trigger} · Risk Level: ${syn.turningPointWindow.riskLevel}`,
      body: [
        syn.turningPointWindow.preview,
        `Treat this 90-day window as a precision pacing test: lower reactive noise by 30%, anchor your own schedule and radiance, and hold strategic conversations for your High-Resonance dates.`,
      ],
    },
    {
      pageNumber: 16,
      chapter: 'CHAPTER 09 · 12-MONTH TIMING CALENDAR (PART 1)',
      title: 'Months 1–6: Exact Monthly Love & Energy Windows',
      subtitle: includeCalendarBump ? 'Calendar Add-On Unlocked' : 'Preview — Upgrade for Full 12-Month Calendar',
      isCalendarBump: !includeCalendarBump,
      body: firstHalfMonths.map(
        (m) => `${m.monthLabel} (${m.ganZhi} · ${m.status}): ${m.interaction} — ${m.guidance}`
      ),
    },
    {
      pageNumber: 17,
      chapter: 'CHAPTER 09 · 12-MONTH TIMING CALENDAR (PART 2)',
      title: 'Months 7–12: Commitment & Expansion Windows',
      subtitle: includeCalendarBump ? 'Calendar Add-On Unlocked' : 'Preview — Upgrade for Full 12-Month Calendar',
      isCalendarBump: !includeCalendarBump,
      body: secondHalfMonths.map(
        (m) => `${m.monthLabel} (${m.ganZhi} · ${m.status}): ${m.interaction} — ${m.guidance}`
      ),
    },
    {
      pageNumber: 18,
      chapter: 'CHAPTER 10 · PERSONAL TURNING-POINT ALERT',
      title: 'Complimentary 15-Minute Private Coach Audit Included',
      subtitle: `Voucher Code: #${syn.reportCode} · Valid for 72 Hours`,
      isCoachVoucher: true,
      body: [
        `Your chart flags an active timing transition around ${syn.turningPointWindow.windowLabel} (${syn.turningPointWindow.trigger}). While deterministic BaZi astronomy maps your exact chemistry and timing windows, no automated blueprint can read your real text threads or nuanced current stalemate.`,
        `Because you unlocked the Full Blueprint, your order includes one complimentary 15-minute asynchronous text/voice audit (normally $79) with a Senior Relationship & Eastern Chart Coach. Share your voucher code #${syn.reportCode} on our Private Coaching desk within 72 hours to receive tailored guidance on your exact next move.`,
      ],
      callout: {
        label: 'HOW TO CLAIM YOUR 15-MIN FREE AUDIT',
        text: `Visit /coaching/ or tap the Coach tab in the Kindred Chart App and quote Voucher #${syn.reportCode}.`,
      },
    },
    {
      pageNumber: 19,
      chapter: 'CHAPTER 11 · ELEMENTAL ALIGNMENT RITUALS',
      title: `Daily Practices to Replenish Your ${a.favorableElement} Element`,
      subtitle: 'Environmental, color, and pacing adjustments',
      body: [
        `Your balancing element is ${a.favorableElement}. Integrating subtle ${a.favorableElement} anchors—through morning environment cues, color accents, breath pacing, and deliberate conversation timing—steadies your nervous system during high-tension transits.`,
        `Weekly Reset Ritual: Review your Upcoming Timing Calendar every Sunday evening and pick one low-pressure gesture that honors both partners’ elemental needs.`,
      ],
    },
    {
      pageNumber: 20,
      chapter: 'APPENDIX · CULTURAL NOTE & ADVISORY',
      title: 'How to Use This Blueprint Wisely',
      subtitle: 'Eastern Wisdom Meets Conscious Choice',
      body: [
        `In classical Four Pillars philosophy, a birth chart describes the weather—never a prison sentence. Knowing when a storm window arrives allows you to steer calmly rather than react blindly.`,
        `Disclaimer: This report is provided for cultural exploration, personal reflection, and relationship coaching education only. It is not a substitute for licensed medical, psychological, legal, or financial advice.`,
      ],
    },
  ];

  return {
    reportCode: syn.reportCode,
    generatedAt: dateLabel,
    engineMode: 'deterministic',
    title: syn.mode === 'couple' ? `${nameA} & ${nameB} · Relationship Blueprint` : `${nameA} · Eastern Love Blueprint`,
    subtitle: `${syn.pairHeadline} (${syn.resonanceScore}% Resonance)`,
    sections,
  };
}
