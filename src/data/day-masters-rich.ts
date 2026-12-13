import { DAY_MASTER_ARTICLES } from '../lib/bazi-engine';

export interface RichDayMaster {
  zh: string;
  slug: string;
  en: string;
  element: string;
  polarity: string;
  archetype: string;
  tagline: string;
  uniqueIntro: string;
  scenario: string;
  loveStyle: string;
  stressPattern: string;
  coreNeed: string;
  signals: string[];
  copyScript: string;
  compatibilityRows: {
    partnerElement: string;
    dynamic: string;
    score: string;
    trigger: string;
    pacingRule: string;
  }[];
  faqs: { q: string; a: string }[];
  bestMatches: string[];
}

const UNIQUE_DETAILS: Record<
  string,
  Pick<RichDayMaster, 'uniqueIntro' | 'scenario' | 'signals' | 'copyScript' | 'faqs'>
> = {
  甲: {
    uniqueIntro:
      'Born on a Jia Wood (甲) day stem, you approach intimacy like an architect rather than a tourist: you measure compatibility by long-term reliability, moral backbone, and whether someone keeps their word 18 months in.',
    scenario:
      'When a partner cancels plans twice in one month without clear notice, a Yang Wood Day Master rarely throws a dramatic scene—instead, you quietly downgrade trust by 40% and become noticeably formal until respect is explicitly rebuilt.',
    signals: [
      'Shows affection through protective logistics, problem-solving, and long-horizon planning rather than daily flattery.',
      'Requires at least 24 hours of solo decompression after a blunt disagreement before warmth naturally returns.',
      'Feels deepest attraction toward partners who display independent competence alongside emotional softness.',
      'Tends to over-shoulder financial or household stability when a partner hesitates during stressful seasons.',
      'Reaches commitment decisions decisively once values align, typically within 6 to 12 months of dating.',
    ],
    copyScript:
      'I care about us enough to be straightforward: last-minute shifts throw off my footing. Let’s lock a time this weekend when we can both be 100% present.',
    faqs: [
      {
        q: 'Which BaZi Day Master matches best with Yang Wood (甲)?',
        a: 'Yin Earth (己) forms a classical Heavenly Stem Combination with Yang Wood, creating strong domestic grounding. Yin Water (癸) and Yang Fire (丙) also complement Yang Wood’s steady drive.',
      },
      {
        q: 'Why do Yang Wood partners go cold during relationship conflict?',
        a: 'Yang Wood relies on structure and dignity. When an argument turns personal or chaotic, withdrawing into silence is a self-protective boundary rather than sudden indifference.',
      },
      {
        q: 'How does the Spouse Palace affect a Yang Wood chart?',
        a: 'Because 6 of the 60 Jia-Zi pillars carry Yang Wood (Jia-Zi, Jia-Xu, Jia-Shen, Jia-Wu, Jia-Chen, Jia-Yin), your exact Day Branch determines whether you crave calm domesticity or adventurous momentum.',
      },
    ],
  },
  乙: {
    uniqueIntro:
      'A Yi Wood (乙) Day Master reads emotional micro-shifts faster than almost any other stem in classical BaZi—noticing a 5-second pause in a partner’s voice or a subtle drop in texting warmth before a single word of conflict is spoken.',
    scenario:
      'During an uneasy week with a stressed partner, Yin Wood instinctively smooths over tension and adapts plans three times in a row, until silent exhaustion tips over into an unexpected boundary reset.',
    signals: [
      'Builds deep intimacy through attentiveness, aesthetic warmth, and remembering personal nuances others overlook.',
      'Thrives beside decisive partners who initiate clear plans rather than forcing constant guessing.',
      'Absorbs relational ambiguity internally for 2–4 weeks before expressing frustration all at once.',
      'Values consistent small gestures over rare grand romantic performances.',
      'Naturally unlocks higher relationship satisfaction when practicing direct 1-sentence boundaries early.',
    ],
    copyScript:
      'I love supporting you through busy weeks, and I feel closest when we keep one protected evening together—does Thursday or Saturday work better for you?',
    faqs: [
      {
        q: 'Who is the strongest BaZi match for Yin Wood (乙)?',
        a: 'Yang Metal (庚) forms a direct Heavenly Stem Combination with Yin Wood, offering decisive structure. Yang Fire (丙) and Yin Water (癸) also energize Yin Wood’s relational warmth.',
      },
      {
        q: 'Why does Yin Wood struggle with emotionally unavailable partners?',
        a: 'Yin Wood’s natural adaptability makes it easy to over-accommodate inconsistent pacing. Setting clear 48-hour reciprocity standards protects your emotional bandwidth.',
      },
      {
        q: 'How many Yin Wood pillars exist in the 60-pillar BaZi cycle?',
        a: 'Six distinct Day Pillars carry Yin Wood (Yi-Chou, Yi-Hai, Yi-You, Yi-Wei, Yi-Si, Yi-Mao), each carrying a different Spouse Palace element and conflict tempo.',
      },
    ],
  },
  丙: {
    uniqueIntro:
      'Bing Fire (丙) operates like noon sunlight in intimacy: radiant, generous, and impossible to misread. When you invest in someone, your enthusiasm elevates the entire room—and lukewarm reciprocity feels instantly unmistakable.',
    scenario:
      'After an exhilarating first 60 days, if a quieter partner slows down texting during a work crunch, Yang Fire feels an immediate spike of urgency to resolve the silence tonight rather than waiting 24 hours.',
    signals: [
      'Brings vivid warmth, loyalty, and contagious momentum to dating and long-term partnerships.',
      'Needs open transparency and visible appreciation rather than cryptic hints or emotional games.',
      'Processes conflict quickly—prefers clearing the air in 15 minutes over multi-day cold shoulders.',
      'Radiates peak magnetism when anchored by personal creative or career goals outside the relationship.',
      'Benefits sharply from a 12-hour cooling buffer before sending emotionally charged texts.',
    ],
    copyScript:
      'I can feel we’re both stretched thin today. Take tonight to recharge—no heavy talk needed, let’s catch up fresh tomorrow evening.',
    faqs: [
      {
        q: 'Which Day Master creates the strongest spark with Yang Fire (丙)?',
        a: 'Yin Metal (辛) forms a classical Heavenly Stem Combination with Yang Fire, blending radiance with refined poise. Yang Wood (甲) feeds Yang Fire steadily, while Yin Water (癸) brings magnetic tension.',
      },
      {
        q: 'What is Yang Fire’s biggest blind spot in love?',
        a: 'Mistaking a partner’s slower processing speed for lack of care. Giving Water- or Metal-dominant partners 24 hours to regroup prevents avoidable escalation.',
      },
      {
        q: 'How accurate is a 3-pillar BaZi reading for Yang Fire?',
        a: 'Even without an exact birth hour, the Year, Month, and Day pillars capture 100% of your Day Master and Spouse Palace structure for relationship synastry.',
      },
    ],
  },
  丁: {
    uniqueIntro:
      'Ding Fire (丁) is candlelight rather than floodlight: focused, intimate, and intensely perceptive in one-on-one devotion. You rarely spread affection thinly, preferring one soulful connection over ten casual admirers.',
    scenario:
      'When a partner switches from affectionate paragraphs to brief 3-word replies for 48 hours, Yin Fire immediately scans the last five conversations for a hidden shift—even when the real trigger is purely work fatigue.',
    signals: [
      'Notices tone shifts, phrasing changes, and subtle body language within seconds.',
      'Creates unforgettable emotional depth, thoughtful rituals, and fierce one-on-one loyalty.',
      'Requires emotional exclusivity and spoken clarity during ambiguous relationship transitions.',
      'Burns brightest when paired with steady, grounded communicators who never Weaponize silence.',
      'Avoids spiraling by asking one calm verification question instead of assuming the worst.',
    ],
    copyScript:
      'Quick gut check—things felt a little quieter between us the last two days. Are you just buried in work, or is anything weighing on your mind about us?',
    faqs: [
      {
        q: 'Which BaZi stems harmonize best with Yin Fire (丁)?',
        a: 'Yang Water (壬) combines directly with Yin Fire in classical BaZi, creating electric devotion. Yang Wood (甲) provides enduring emotional fuel that keeps Yin Fire feeling secure.',
      },
      {
        q: 'Why do Yin Fire charts experience intense relationship timing shifts?',
        a: 'Yin Fire is finely calibrated to seasonal Water and Wood transits. Knowing your 90-day Spouse Palace windows helps separate temporary weather from structural mismatch.',
      },
      {
        q: 'How can Yin Fire prevent overthinking in new relationships?',
        a: 'Anchor your judgment to observed 30-day behavioral consistency rather than single-day texting speed.',
      },
    ],
  },
  戊: {
    uniqueIntro:
      'Wu Earth (戊) enters love with the gravity of a mountain range: unhurried, deeply loyal, and uninterested in fleeting drama. Once you decide someone belongs in your inner circle, your steadiness becomes their safest harbor.',
    scenario:
      'When a partner pushes for rapid emotional declarations in week three, Yang Earth instinctively slows down—not out of apathy, but because your word carries permanent weight once spoken.',
    signals: [
      'Demonstrates devotion through consistency, protection, and showing up during hard seasons.',
      'Prefers calm, solution-oriented talks over sudden emotional ultimatums.',
      'Takes longer to open the inner vault—typically 3 to 6 months—but stays extraordinarily faithful afterward.',
      'Can unintentionally appear stoic when stressed, making more expressive partners feel shut out.',
      'Thrives when scheduling regular check-ins before small habits harden into rigid stalemates.',
    ],
    copyScript:
      'I’m not great at rushing big conversations on the spot, because I mean what I commit to. Give me until tomorrow evening so I can show up with a clear head.',
    faqs: [
      {
        q: 'Who matches best with Yang Earth (戊) in Eastern synastry?',
        a: 'Yin Water (癸) forms a direct Heavenly Stem Combination with Yang Earth, bringing warmth and emotional fluidity. Yang Fire (丙) and Yang Wood (甲) also create strong vitality.',
      },
      {
        q: 'Why does Yang Earth resist sudden relationship changes?',
        a: 'Yang Earth’s core instinct is stability. Framing changes as gradual, collaborative steps rather than abrupt ultimatums earns rapid cooperation.',
      },
      {
        q: 'What timing cycles matter most for Yang Earth marriages?',
        a: 'Seasonal Wood and Water transits activate Yang Earth’s commitment and attraction stars, making annual timing maps especially valuable.',
      },
    ],
  },
  己: {
    uniqueIntro:
      'Ji Earth (己) represents fertile garden soil: receptive, quietly magnetic, and extraordinarily perceptive about what helps a partner flourish. People confess secrets to you within 20 minutes because your presence feels disarmingly safe.',
    scenario:
      'When a partner hits a career slump, Yin Earth instinctively absorbs half their anxiety and reorganizes the whole week around their comfort—sometimes forgetting to voice your own emotional needs until resentment surfaces.',
    signals: [
      'Nurtures intimacy through practical thoughtfulness, memory for small details, and calm loyalty.',
      'Magnetizes ambitious Fire and Wood partners who crave an emotionally grounding sanctuary.',
      'Tends to internalize a partner’s bad mood as a personal failure unless boundaries stay clear.',
      'Needs explicit recognition and reciprocal care rather than being taken for granted as the reliable anchor.',
      'Experiences major relational breakthroughs when stating desires plainly without softening them away.',
    ],
    copyScript:
      'I’m always glad to be in your corner, and this week I’d really appreciate you taking the lead on planning our Friday night so I can just unwind with you.',
    faqs: [
      {
        q: 'Which BaZi Day Master is the top match for Yin Earth (己)?',
        a: 'Yang Wood (甲) forms a classical Heavenly Stem Combination with Yin Earth, creating mutual loyalty and balanced polarity. Yang Fire (丙) and Yin Metal (辛) also pair smoothly.',
      },
      {
        q: 'How can Yin Earth avoid emotional burnout in relationships?',
        a: 'Track reciprocity across a 30-day window rather than a single evening, and let partners solve their own minor discomforts without rescuing immediately.',
      },
      {
        q: 'Does Yin Earth prefer fast or steady dating progression?',
        a: 'Steady, transparent progression with consistent weekly contact builds the deepest trust for Yin Earth charts.',
      },
    ],
  },
  庚: {
    uniqueIntro:
      'Geng Metal (庚) carries forged-steel clarity in love: direct, fiercely protective, and allergic to passive-aggressive ambiguity. You respect partners who speak plainly and match your courage when real stakes appear.',
    scenario:
      'During a tense disagreement, Yang Metal jumps straight into tactical problem-solving within 60 seconds—accidentally bypassing the 5 minutes of emotional validation a softer partner needed first.',
    signals: [
      'Proves loyalty through decisive action, fierce defense of loved ones, and zero two-faced behavior.',
      'Respects honesty immediately—even difficult truth lands better than sugarcoated evasion.',
      'Can erect sharp emotional armor within seconds if pride or trust feels publicly challenged.',
      'Softens dramatically once a partner earns inner-circle respect through consistent integrity.',
      'Transforms conflict outcomes simply by validating feelings for 2 minutes before proposing fixes.',
    ],
    copyScript:
      'I hear how frustrated you felt tonight—I jumped into fix-it mode too fast. Tell me what you needed from me in that moment before we figure out the next step.',
    faqs: [
      {
        q: 'Which Day Master balances Yang Metal (庚) best?',
        a: 'Yin Wood (乙) forms a classical Heavenly Stem Combination with Yang Metal, pairing grace with decisive strength. Yin Fire (丁) refines Yang Metal’s passion, while Yin Water (癸) softens tension.',
      },
      {
        q: 'Why do Yang Metal partners seem guarded early in dating?',
        a: 'Yang Metal treats commitment as a serious contract. Guardedness in the first 60 days is usually careful vetting rather than lack of attraction.',
      },
      {
        q: 'What triggers a Yang Metal Spouse Palace clash?',
        a: 'Control battles, broken promises, or public criticism trigger rapid defensive walls. Private, direct conversation restores trust fastest.',
      },
    ],
  },
  辛: {
    uniqueIntro:
      'Xin Metal (辛) is refined jewelry—composed, discerning, and far more sensitive beneath the surface than casual observers realize. You bring taste, poise, and high emotional standards to every bond you choose.',
    scenario:
      'When a partner delivers a careless joke or forgets an important milestone, Yin Metal rarely explodes loudly; instead, temperature drops by 10 degrees while you privately reassess whether they truly appreciate your value.',
    signals: [
      'Values emotional intelligence, aesthetic care, and mutual pride in how you show up together.',
      'Picks up careless inconsistency immediately and prefers cool dignity over messy confrontations.',
      'Craves genuine admiration and attentive follow-through from a partner who notices nuance.',
      'Needs gentle, non-humiliating honesty during disagreements to stay emotionally open.',
      'Unlocks deeper intimacy by naming hurt within 24 hours rather than storing quiet scorecards.',
    ],
    copyScript:
      'I wasn’t trying to be distant earlier—that comment stung more than I expected. I’d rather tell you directly while it’s small so we can stay close.',
    faqs: [
      {
        q: 'Who is the classic BaZi match for Yin Metal (辛)?',
        a: 'Yang Fire (丙) forms a Heavenly Stem Combination with Yin Metal, illuminating your brilliance with warmth. Yang Water (壬) and Yin Earth (己) also create natural ease.',
      },
      {
        q: 'Why does Yin Metal pull back instead of arguing?',
        a: 'Protecting dignity is central to Yin Metal. Cool withdrawal happens when a conversation feels clumsy, loud, or dismissive of your feelings.',
      },
      {
        q: 'How does 5-Element balance shape Yin Metal attraction?',
        a: 'Because Yin Metal thrives with gentle Water expression and warm Fire appreciation, overly heavy Earth or rigid Metal charts can feel stagnant without conscious variety.',
      },
    ],
  },
  壬: {
    uniqueIntro:
      'Ren Water (壬) loves like an open ocean: expansive, quick-witted, and irresistibly drawn to depth, adventure, and intellectual freedom. Rigid micromanagement drains your spark faster than anything else.',
    scenario:
      'When a relationship settles into repetitive weekly logistics paired with anxious check-in interrogations, Yang Water instinctively creates space—not because love vanished, but because emotional claustrophobia triggers escape reflexes.',
    signals: [
      'Brings curiosity, strategic insight, and spontaneous energy that keeps long-term bonds vibrant.',
      'Requires trust and breathing room; jealousy-driven surveillance triggers immediate retreat.',
      'Processes big feelings in motion—walks, travel, or fresh scenery unlock deeper honesty than tense sit-downs.',
      'Thrives with self-assured partners who maintain rich lives and lively conversation.',
      'Builds rock-solid security for partners simply by giving a brief 10-second heads-up when needing solo recharge.',
    ],
    copyScript:
      'My brain is totally maxed out today so I’m going offline for a few hours to reset—can’t wait to hear about your week over dinner tomorrow.',
    faqs: [
      {
        q: 'Which Day Master matches Yang Water (壬) best in BaZi?',
        a: 'Yin Fire (丁) forms a classical Heavenly Stem Combination with Yang Water, blending intensity with flow. Yang Wood (甲) and Yang Earth (戊) give Yang Water constructive direction.',
      },
      {
        q: 'Why do Yang Water partners sometimes disappear briefly under stress?',
        a: 'Yang Water regulates pressure by stepping back to regain perspective. Reassuring your partner with a clear return time eliminates 80% of anxious conflict.',
      },
      {
        q: 'How do 10-Year Luck Pillars change Yang Water’s commitment readiness?',
        a: 'Entering an Earth or Wood decade often marks the exact window when Yang Water shifts from exploratory dating into decisive long-term commitment.',
      },
    ],
  },
  癸: {
    uniqueIntro:
      'Gui Water (癸) moves like quiet morning mist: deeply empathic, intuitive, and able to sense unspoken emotional truths others miss completely. Your intimacy is subtle, soulful, and fiercely private.',
    scenario:
      'When conflict heats up or a partner demands an instant verdict at midnight, Yin Water’s nervous system floods quietly—causing you to retreat inward for 24 to 48 hours to sort out what is yours versus what you absorbed from them.',
    signals: [
      'Reads beneath surface words effortlessly, offering soothing emotional attunement.',
      'Needs unhurried, low-pressure safety to share deepest fears and desires openly.',
      'Absorbs a partner’s tension like a sponge, requiring regular solo silence to stay grounded.',
      'Often misread as aloof during conflict when you are actually processing intensely behind the scenes.',
      'Thrives with patient, grounded partners who invite honesty gently instead of cornering for answers.',
    ],
    copyScript:
      'I care deeply about what you just shared, and I need a quiet night to process it properly so I don’t shut down. Let’s talk calmly tomorrow at 7.',
    faqs: [
      {
        q: 'Which Day Master is the strongest match for Yin Water (癸)?',
        a: 'Yang Earth (戊) forms a direct Heavenly Stem Combination with Yin Water, creating protective emotional grounding. Yang Metal (庚) and Yin Wood (乙) also support Yin Water gently.',
      },
      {
        q: 'Why do partners sometimes misinterpret Yin Water’s silence?',
        a: 'Because Yin Water processes stress internally rather than loudly, brief silence can look like detachment unless you name your need for a 24-hour pause.',
      },
      {
        q: 'What makes BaZi synastry uniquely helpful for Yin Water?',
        a: 'BaZi pinpoints exact Spouse Palace clash months in advance so you can lower conflict pressure before emotional withdrawal takes over.',
      },
    ],
  },
};

const MATRIX_BY_ELEMENT: Record<string, RichDayMaster['compatibilityRows']> = {
  Wood: [
    { partnerElement: 'Water', dynamic: 'Nurturing Support', score: '86%', trigger: 'Over-dependence during stress', pacingRule: 'Affirm effort weekly' },
    { partnerElement: 'Fire', dynamic: 'Creative Momentum', score: '84%', trigger: 'Burnout from fast tempo', pacingRule: 'Protect 1 quiet evening/wk' },
    { partnerElement: 'Earth', dynamic: 'Grounded Combine', score: '82%', trigger: 'Stubborn pace mismatch', pacingRule: 'Agree on 30-day goals' },
    { partnerElement: 'Metal', dynamic: 'Magnetic Polarity', score: '77%', trigger: 'Blunt criticism or pride', pacingRule: 'Use 24h cool-down rule' },
    { partnerElement: 'Wood', dynamic: 'Mirror Drive', score: '75%', trigger: 'Both refusing to yield first', pacingRule: 'Alternate decision lead' },
  ],
  Fire: [
    { partnerElement: 'Wood', dynamic: 'Steady Fuel', score: '87%', trigger: 'Taking quiet loyalty for granted', pacingRule: 'Express gratitude openly' },
    { partnerElement: 'Metal', dynamic: 'Refined Magnetism', score: '85%', trigger: 'Heat vs. cool withdrawal', pacingRule: 'Give 12h processing space' },
    { partnerElement: 'Earth', dynamic: 'Warm Anchor', score: '81%', trigger: 'Impatience with slow pacing', pacingRule: 'Avoid midnight ultimatums' },
    { partnerElement: 'Water', dynamic: 'Electric Tension', score: '78%', trigger: 'Pursuit-retreat spiral', pacingRule: 'Keep texts under 2 lines' },
    { partnerElement: 'Fire', dynamic: 'High-Voltage Mirror', score: '74%', trigger: 'Simultaneous ego spikes', pacingRule: 'Pause 30 mins when heated' },
  ],
  Earth: [
    { partnerElement: 'Fire', dynamic: 'Warm Devotion', score: '86%', trigger: 'Rushed emotional demands', pacingRule: 'Set clear weekly rituals' },
    { partnerElement: 'Water', dynamic: 'Deep Attraction', score: '84%', trigger: 'Routine vs. freedom clash', pacingRule: 'Plan monthly novelty' },
    { partnerElement: 'Metal', dynamic: 'Mutual Loyalty', score: '82%', trigger: 'Unspoken emotional distance', pacingRule: 'Name feelings within 24h' },
    { partnerElement: 'Wood', dynamic: 'Growth Polarity', score: '79%', trigger: 'Control vs. flexibility', pacingRule: 'Collaborate on timing' },
    { partnerElement: 'Earth', dynamic: 'Fortress Stability', score: '76%', trigger: 'Stagnation or silent stubbornness', pacingRule: 'Schedule candid check-ins' },
  ],
  Metal: [
    { partnerElement: 'Earth', dynamic: 'Steadfast Support', score: '86%', trigger: 'Emotional reserve buildup', pacingRule: 'Share vulnerability early' },
    { partnerElement: 'Water', dynamic: 'Intuitive Flow', score: '84%', trigger: 'Ambiguity vs. precision', pacingRule: 'Confirm next plans clearly' },
    { partnerElement: 'Wood', dynamic: 'Sculptor & Vine', score: '83%', trigger: 'Sharp tone hurting sensitivity', pacingRule: 'Validate before fixing' },
    { partnerElement: 'Fire', dynamic: 'Passionate Spark', score: '80%', trigger: 'Urgency triggering coldness', pacingRule: 'State return time clearly' },
    { partnerElement: 'Metal', dynamic: 'High-Standard Mirror', score: '74%', trigger: 'Pride standoff after conflict', pacingRule: 'Drop scorekeeping fast' },
  ],
  Water: [
    { partnerElement: 'Metal', dynamic: 'Clear Structure', score: '86%', trigger: 'Feeling micromanaged', pacingRule: 'Balance structure & space' },
    { partnerElement: 'Wood', dynamic: 'Soulful Growth', score: '85%', trigger: 'Quietly absorbing stress', pacingRule: 'Voice limits before fatigue' },
    { partnerElement: 'Earth', dynamic: 'Safe Container', score: '83%', trigger: 'Pace differences on commitment', pacingRule: 'Communicate 90-day intent' },
    { partnerElement: 'Fire', dynamic: 'Magnetic Tension', score: '78%', trigger: 'Retreat triggering pursuit', pacingRule: 'Send calm 1-line check-in' },
    { partnerElement: 'Water', dynamic: 'Deep Empathy Mirror', score: '76%', trigger: 'Mutual avoidance of hard talks', pacingRule: 'Set gentle 20-min talks' },
  ],
};

export const RICH_DAY_MASTERS: RichDayMaster[] = DAY_MASTER_ARTICLES.map((dm) => {
  const extra = UNIQUE_DETAILS[dm.zh] || UNIQUE_DETAILS['甲'];
  return {
    ...dm,
    uniqueIntro: extra.uniqueIntro,
    scenario: extra.scenario,
    signals: extra.signals,
    copyScript: extra.copyScript,
    faqs: extra.faqs,
    compatibilityRows: MATRIX_BY_ELEMENT[dm.element] || MATRIX_BY_ELEMENT.Fire,
  };
});
