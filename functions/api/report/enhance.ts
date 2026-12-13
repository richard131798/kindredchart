import { calculateSynastry, type BirthInput } from '../../../src/lib/bazi-engine';
import { buildTwentyPageReport } from '../../../src/lib/report-engine';

interface EnhanceEnv {
  LLM_API_KEY?: string;
  LLM_FALLBACK_API_KEY?: string;
  LLM_API_BASE?: string;
  LLM_MODEL?: string;
}

async function callLlmOnce(apiBase: string, apiKey: string, model: string, prompt: string) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 14000);
  try {
    const llmRes = await fetch(`${apiBase}/chat/completions`, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.7,
        response_format: { type: 'json_object' },
        messages: [{ role: 'user', content: prompt }],
      }),
    });
    if (!llmRes.ok) return null;
    const llmJson: any = await llmRes.json();
    const rawContent = String(llmJson?.choices?.[0]?.message?.content || '')
      .trim()
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();
    if (!rawContent) return null;
    return JSON.parse(rawContent);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function onRequestPost(context: { request: Request; env: EnhanceEnv }): Promise<Response> {
  try {
    const body = (await context.request.json()) as {
      personA: BirthInput;
      personB?: BirthInput;
      includeCalendarBump?: boolean;
      relationshipContext?: string;
    };

    if (!body?.personA?.date) {
      return new Response(JSON.stringify({ ok: false, error: 'Missing personA birth date' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const synastry = calculateSynastry(body.personA, body.personB);
    const report = buildTwentyPageReport(synastry, body.includeCalendarBump !== false);

    const apiKey = (context.env?.LLM_API_KEY || '').trim();
    const fallbackKey = (context.env?.LLM_FALLBACK_API_KEY || '').trim();
    const apiBase = (context.env?.LLM_API_BASE || 'https://generativelanguage.googleapis.com/v1beta/openai').replace(/\/+$/, '');
    const model = (context.env?.LLM_MODEL || 'gemini-3.5-flash-lite').trim();

    if (!apiKey && !fallbackKey) {
      return new Response(
        JSON.stringify({
          ok: true,
          mode: 'deterministic',
          note: 'LLM_API_KEY not configured; served deterministic lunar-typescript 20-page blueprint.',
          synastry,
          report,
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const prompt = [
      'You are a refined, luxury Western relationship coach specializing in classical Eastern BaZi (Four Pillars) synastry.',
      'NEVER alter or recalculate the deterministic Four Pillars provided below.',
      'Return strict JSON with keys: "executiveSummary" (string, 2 concise paragraphs), "deepDynamic" (string, 2 paragraphs), "customScripts" (array of 3 strings).',
      `Deterministic Chart JSON: ${JSON.stringify({
        pair: synastry.pairHeadline,
        score: synastry.resonanceScore,
        personA: {
          name: synastry.personA.input.name,
          dayMaster: synastry.personA.dayMaster.en,
          spousePalace: synastry.personA.spousePalace.branchEn,
          favorableElement: synastry.personA.favorableElement,
        },
        personB: synastry.personB
          ? {
              name: synastry.personB.input.name,
              dayMaster: synastry.personB.dayMaster.en,
              spousePalace: synastry.personB.spousePalace.branchEn,
              favorableElement: synastry.personB.favorableElement,
            }
          : null,
        turningPoint: synastry.turningPointWindow,
        userNote: (body.relationshipContext || '').slice(0, 400),
      })}`,
    ].join('\n');

    let parsed = apiKey ? await callLlmOnce(apiBase, apiKey, model, prompt) : null;
    if (!parsed && fallbackKey && fallbackKey !== apiKey) {
      parsed = await callLlmOnce(apiBase, fallbackKey, model, prompt);
    }

    if (parsed && typeof parsed === 'object') {
      if (typeof parsed.executiveSummary === 'string' && parsed.executiveSummary.trim()) {
        report.sections[1].body = [parsed.executiveSummary.trim(), ...report.sections[1].body.slice(-1)];
      }
      if (typeof parsed.deepDynamic === 'string' && parsed.deepDynamic.trim()) {
        report.sections[6].body = [parsed.deepDynamic.trim(), ...report.sections[6].body.slice(-1)];
      }
      if (Array.isArray(parsed.customScripts) && parsed.customScripts.length >= 2) {
        report.sections[12].body = parsed.customScripts
          .filter((s: unknown) => typeof s === 'string' && s.trim())
          .map((s: string, idx: number) => `Custom Script ${idx + 1}: ${s.trim()}`);
      }
      report.engineMode = 'llm-enhanced';
    }

    return new Response(
      JSON.stringify({
        ok: true,
        mode: report.engineMode,
        synastry,
        report,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err: any) {
    return new Response(JSON.stringify({ ok: false, error: err?.message || 'Report generation failed' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
