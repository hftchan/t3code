import * as Fs from "node:fs/promises";
import * as Os from "node:os";
import * as Path from "node:path";

import type {
  CodexEfficiency,
  CodexEfficiencyGroup,
  CodexEfficiencyWindow,
  UsageSummary,
} from "@t3tools/contracts";

import { parseClaudeLine } from "../provider/Drivers/claudeUsage.ts";
import { initialCodexScanState, parseCodexLine } from "../provider/Drivers/codexUsage.ts";
import { parseRateTable, priceUsage, type RateTable } from "./usagePricing.ts";

/** A batch of identical-key requests (one record, or one hourly bucket of many). */
export interface EfficiencyRequest {
  readonly timeMs: number;
  readonly provider: string;
  /** Weekly limit window this usage draws from; see EFFICIENCY_WINDOWS. */
  readonly window: string;
  readonly model: string;
  readonly effort: string;
  readonly count: number;
  readonly inputTokens: number;
  readonly outputTokens: number;
  /** Parts of `inputTokens`; absent on entries saved before the split was recorded. */
  readonly cachedInputTokens?: number;
  readonly cacheWriteTokens?: number;
  /** Provider session the request belongs to, for joining it to a T3 run. */
  readonly sessionId?: string | null;
  /** Total API cost of the batch; null when the model has no price. */
  readonly costUsd: number | null;
}

export interface WeeklySample {
  readonly timeMs: number;
  readonly usedPercent: number;
  readonly resetsAt: string | null;
}

export const EFFICIENCY_WINDOWS: Readonly<Record<string, string>> = {
  codex: "Codex weekly",
  claude: "Claude weekly",
  "agy-gemini": "Antigravity Gemini weekly",
  "agy-3p": "Antigravity Claude/GPT weekly",
};

/** Antigravity names the reasoning level in the model id, e.g. gemini-3-pro-high. */
export function antigravityEffort(model: string): string {
  const match = /-(extra-low|none|minimal|low|medium|high|xhigh|max|thinking)$/.exec(model);
  return match?.[1] ?? "default";
}

export function antigravityWindow(model: string): string {
  return /^(claude|gpt|openai|o\d)/.test(model) ? "agy-3p" : "agy-gemini";
}

interface Fit {
  readonly beta: Map<string, number | null>;
  readonly ticks: number;
  readonly pooledPercent: number;
  readonly pooledCost: number;
  readonly pooledTokens: number;
  /** Percent that rose while this machine recorded no priced usage: another machine or app spent it. */
  readonly unexplainedPercent: number;
}

/** A tick is only usable when this machine caused it, so distrust rows past this unexplained share. */
const MAX_UNEXPLAINED_SHARE = 0.2;

/** Percent change between samples (one reset window) against priced cost, pooled until the percent ticks. */
/** Providers jitter resetsAt by about a second between polls; treat those as one window. */
function sameReset(a: string | null, b: string | null): boolean {
  if (a === b) return true;
  if (a === null || b === null) return false;
  return Math.abs(Date.parse(a) - Date.parse(b)) < 60_000;
}

function fitWindow(
  requests: ReadonlyArray<EfficiencyRequest>,
  weekly: ReadonlyArray<WeeklySample>,
): Fit {
  const keys = [...new Set(requests.map((r) => `${r.model}@${r.effort}`))];
  const index = new Map(keys.map((k, i) => [k, i]));
  const pooled: Array<{ y: number; x: number[]; tokens: number }> = [];
  let acc = { y: 0, x: keys.map(() => 0), tokens: 0 };
  let cursor = 0;
  let unexplainedPercent = 0;
  for (let i = 1; i < weekly.length; i++) {
    const a = weekly[i - 1]!;
    const b = weekly[i]!;
    if (!sameReset(a.resetsAt, b.resetsAt) || b.usedPercent < a.usedPercent) {
      acc = { y: 0, x: keys.map(() => 0), tokens: 0 };
      continue;
    }
    while (cursor < requests.length && requests[cursor]!.timeMs <= a.timeMs) cursor++;
    const x = keys.map(() => 0);
    let tokens = 0;
    for (let j = cursor; j < requests.length && requests[j]!.timeMs <= b.timeMs; j++) {
      const r = requests[j]!;
      if (r.costUsd !== null) {
        x[index.get(`${r.model}@${r.effort}`)!]! += r.costUsd;
        tokens += r.inputTokens + r.outputTokens;
      }
    }
    acc = {
      y: acc.y + (b.usedPercent - a.usedPercent),
      x: acc.x.map((v, k) => v + x[k]!),
      tokens: acc.tokens + tokens,
    };
    if (acc.y > 0) {
      if (acc.x.some((v) => v > 0)) pooled.push(acc);
      else unexplainedPercent += acc.y;
      acc = { y: 0, x: keys.map(() => 0), tokens: 0 };
    }
  }
  // Non-negative least squares by coordinate descent: percent = sum of cost_k * (percent per $)_k.
  const beta = keys.map(() => 0);
  for (let iter = 0; iter < 2000; iter++) {
    let change = 0;
    for (let k = 0; k < keys.length; k++) {
      let num = 0;
      let den = 0;
      for (const row of pooled) {
        const rest = row.y - row.x.reduce((s, v, i) => s + (i === k ? 0 : v * beta[i]!), 0);
        num += row.x[k]! * rest;
        den += row.x[k]! ** 2;
      }
      const next = den > 0 ? Math.max(0, num / den) : 0;
      change = Math.max(change, Math.abs(next - beta[k]!));
      beta[k] = next;
    }
    if (change < 1e-9) break;
  }
  return {
    ticks: pooled.length,
    unexplainedPercent,
    pooledPercent: pooled.reduce((sum, row) => sum + row.y, 0),
    pooledCost: pooled.reduce((sum, row) => sum + row.x.reduce((a, v) => a + v, 0), 0),
    pooledTokens: pooled.reduce((sum, row) => sum + row.tokens, 0),
    beta: new Map(
      keys.map((key, k) => [
        key,
        pooled.filter((row) => row.x[k]! > 0).length >= 2 &&
        pooled.some((row) => row.x[k]! > 0 && row.x.filter((v) => v > 0).length === 1) &&
        beta[k]! > 0
          ? beta[k]!
          : null,
      ]),
    ),
  };
}

export function computeEfficiency(input: {
  readonly requests: ReadonlyArray<EfficiencyRequest>;
  readonly weekly: Readonly<Record<string, ReadonlyArray<WeeklySample>>>;
  readonly nowMs: number;
}): CodexEfficiency {
  const groups: CodexEfficiencyGroup[] = [];
  const windows: CodexEfficiencyWindow[] = [];
  let weeklySamples = 0;

  for (const [windowId, label] of Object.entries(EFFICIENCY_WINDOWS)) {
    const requests = input.requests
      .filter(
        (r) =>
          r.window === windowId && r.timeMs >= input.nowMs - LOOKBACK_MS && r.timeMs <= input.nowMs,
      )
      .sort((a, b) => a.timeMs - b.timeMs);
    const weekly = [...(input.weekly[windowId] ?? [])]
      .filter((s) => s.timeMs >= input.nowMs - LOOKBACK_MS && s.timeMs <= input.nowMs)
      .sort((a, b) => a.timeMs - b.timeMs);
    if (requests.length === 0 && weekly.length === 0) continue;
    weeklySamples += weekly.length;
    const fit = fitWindow(requests, weekly);
    const totalPercent = fit.pooledPercent + fit.unexplainedPercent;
    const unexplainedShare = totalPercent > 0 ? fit.unexplainedPercent / totalPercent : null;
    const attributable = unexplainedShare !== null && unexplainedShare < MAX_UNEXPLAINED_SHARE;
    const latest = weekly.at(-1) ?? null;
    const remaining = latest === null ? null : Math.max(0, 100 - latest.usedPercent);

    const stats = new Map<
      string,
      {
        provider: string;
        model: string;
        effort: string;
        n: number;
        pricedN: number;
        input: number;
        output: number;
        cost: number;
        splitN: number;
        cached: number;
        cacheWrite: number;
      }
    >();
    for (const r of requests) {
      const key = `${r.model}@${r.effort}`;
      const g = stats.get(key) ?? {
        provider: r.provider,
        model: r.model,
        effort: r.effort,
        n: 0,
        pricedN: 0,
        input: 0,
        output: 0,
        cost: 0,
        splitN: 0,
        cached: 0,
        cacheWrite: 0,
      };
      g.n += r.count;
      g.input += r.inputTokens;
      g.output += r.outputTokens;
      if (r.cachedInputTokens !== undefined && r.cacheWriteTokens !== undefined) {
        g.splitN += r.count;
        g.cached += r.cachedInputTokens;
        g.cacheWrite += r.cacheWriteTokens;
      }
      if (r.costUsd !== null) {
        g.pricedN += r.count;
        g.cost += r.costUsd;
      }
      stats.set(key, g);
    }

    const draft = [...stats.entries()].map(([key, g]) => {
      const avgCostUsd = g.pricedN > 0 ? g.cost / g.pricedN : null;
      const pctPerUsd = fit.beta.get(key) ?? null;
      const avgPctPerRequest =
        pctPerUsd !== null && avgCostUsd !== null ? pctPerUsd * avgCostUsd : null;
      return {
        provider: g.provider,
        window: windowId,
        model: g.model,
        effort: g.effort,
        requests: g.n,
        avgInputTokens: Math.round(g.input / g.n),
        avgOutputTokens: Math.round(g.output / g.n),
        ...(g.splitN > 0
          ? {
              avgCachedInputTokens: Math.round(g.cached / g.splitN),
              avgCacheWriteTokens: Math.round(g.cacheWrite / g.splitN),
            }
          : {}),
        avgCostUsd,
        pctPerUsd,
        usdPerPct: pctPerUsd !== null ? 1 / pctPerUsd : null,
        avgPctPerRequest,
        requestsLeft:
          avgPctPerRequest !== null && avgPctPerRequest > 0 && remaining !== null
            ? Math.floor(remaining / avgPctPerRequest)
            : null,
        confident:
          attributable &&
          fit.ticks >= 10 &&
          g.n >= 20 &&
          requests.filter(
            (r) =>
              r.model === g.model &&
              r.effort === g.effort &&
              r.timeMs > (weekly[0]?.timeMs ?? Infinity) &&
              r.timeMs <= (latest?.timeMs ?? 0),
          ).length >= 20 &&
          pctPerUsd !== null,
      };
    });
    // A thin row can fit any rate, so only trusted rows may set or be compared with the baseline.
    const values = draft.flatMap((g) => (g.confident && g.usdPerPct !== null ? [g.usdPerPct] : []));
    const baseline = values.length > 0 ? Math.min(...values) : null;
    groups.push(
      ...draft.map((g) => ({
        ...g,
        subsidyVsLowest:
          g.confident && g.usdPerPct !== null && baseline !== null ? g.usdPerPct / baseline : null,
      })),
    );

    if (latest !== null) {
      const resetMs = latest.resetsAt === null ? Number.NaN : Date.parse(latest.resetsAt);
      const start = input.nowMs - 24 * 3.6e6;
      const first = weekly.find((s) => sameReset(s.resetsAt, latest.resetsAt) && s.timeMs >= start);
      const spanH = first === undefined ? 0 : (latest.timeMs - first.timeMs) / 3.6e6;
      const burn =
        first !== undefined && spanH >= 1
          ? Math.max(0, latest.usedPercent - first.usedPercent) / spanH
          : null;
      windows.push({
        id: windowId,
        label,
        usedPercent: latest.usedPercent,
        resetsAt: latest.resetsAt,
        hoursToReset: Number.isNaN(resetMs) ? null : Math.max(0, (resetMs - input.nowMs) / 3.6e6),
        burnPercentPerHour: burn,
        hoursToExhaust: burn !== null && burn > 0 && remaining !== null ? remaining / burn : null,
        pooledTicks: fit.ticks,
        unexplainedShare,
        usdPerPct:
          fit.pooledPercent > 0 && fit.pooledCost > 0 ? fit.pooledCost / fit.pooledPercent : null,
        tokensPerPct:
          fit.pooledPercent > 0 && fit.pooledTokens > 0
            ? fit.pooledTokens / fit.pooledPercent
            : null,
      });
    }
  }

  groups.sort((a, b) => b.requests - a.requests);
  return {
    generatedAt: new Date(input.nowMs).toISOString(),
    windows,
    groups,
    samples: {
      weeklySamples,
      unpricedRequests: input.requests
        .filter((r) => r.costUsd === null)
        .reduce((s, r) => s + r.count, 0),
    },
  };
}

const LOOKBACK_MS = 21 * 24 * 3.6e6;

async function listJsonl(root: string, sinceMs: number): Promise<string[]> {
  const out: string[] = [];
  const walk = async (dir: string): Promise<void> => {
    const entries = await Fs.readdir(dir, { withFileTypes: true }).catch(() => []);
    for (const entry of entries) {
      const full = Path.join(dir, entry.name);
      if (entry.isDirectory()) await walk(full);
      else if (entry.name.endsWith(".jsonl")) {
        const stat = await Fs.stat(full).catch(() => null);
        if (stat !== null && stat.mtimeMs >= sinceMs) out.push(full);
      }
    }
  };
  await walk(root);
  return out;
}

const UUID = /[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/;

/**
 * Codex names a rollout after its session; Claude names a transcript after its session, and keeps
 * subagent transcripts in a folder named after the parent session.
 */
function sessionIdFromPath(file: string): string | null {
  const subagents = file.lastIndexOf(`${Path.sep}subagents${Path.sep}`);
  const owner = subagents === -1 ? file : file.slice(0, subagents);
  return UUID.exec(Path.basename(owner))?.[0] ?? null;
}

async function readCodexRequests(rates: RateTable | null, sinceMs: number) {
  const requests: EfficiencyRequest[] = [];
  const seen = new Set<string>();
  const home = process.env.CODEX_HOME ?? Path.join(Os.homedir(), ".codex");
  for (const file of await listJsonl(Path.join(home, "sessions"), sinceMs)) {
    const text = await Fs.readFile(file, "utf8").catch(() => "");
    const state = initialCodexScanState();
    for (const line of text.split("\n")) {
      if (line.length === 0) continue;
      for (const record of parseCodexLine(line, state)) {
        if (record.dedupeKey !== undefined && record.dedupeKey !== null) {
          if (seen.has(record.dedupeKey)) continue;
          seen.add(record.dedupeKey);
        }
        const priced = rates === null ? null : priceUsage(rates, record);
        const t = record.totals;
        requests.push({
          timeMs: record.timestampMs,
          provider: "codex",
          window: "codex",
          model: record.model,
          effort: record.effort ?? "unknown",
          count: 1,
          inputTokens: t.uncachedInputTokens + t.cachedInputTokens + t.cacheCreationTokens,
          outputTokens: t.outputTokens,
          cachedInputTokens: t.cachedInputTokens,
          cacheWriteTokens: t.cacheCreationTokens,
          sessionId: sessionIdFromPath(file),
          costUsd: priced === null || priced.costSource === "unpriced" ? null : priced.costUsd,
        });
      }
    }
  }
  return requests;
}

async function readClaudeRequests(rates: RateTable | null, sinceMs: number) {
  const home = process.env.CLAUDE_CONFIG_DIR ?? Path.join(Os.homedir(), ".claude");
  // Claude repeats a message key per content block; keep the fullest copy.
  const byKey = new Map<string, EfficiencyRequest>();
  const extra: EfficiencyRequest[] = [];
  for (const file of await listJsonl(Path.join(home, "projects"), sinceMs)) {
    const text = await Fs.readFile(file, "utf8").catch(() => "");
    for (const line of text.split("\n")) {
      if (!line.includes('"usage"')) continue;
      for (const record of parseClaudeLine(line)) {
        const priced = rates === null ? null : priceUsage(rates, record);
        const t = record.totals;
        const request: EfficiencyRequest = {
          timeMs: record.timestampMs,
          provider: "claude",
          window: "claude",
          model: record.model,
          effort: record.effort ?? "unknown",
          count: 1,
          inputTokens: t.uncachedInputTokens + t.cachedInputTokens + t.cacheCreationTokens,
          outputTokens: t.outputTokens,
          cachedInputTokens: t.cachedInputTokens,
          cacheWriteTokens: t.cacheCreationTokens,
          sessionId: sessionIdFromPath(file),
          costUsd: priced === null || priced.costSource === "unpriced" ? null : priced.costUsd,
        };
        if (record.dedupeKey === undefined || record.dedupeKey === null) {
          extra.push(request);
          continue;
        }
        const prior = byKey.get(record.dedupeKey);
        if (
          prior === undefined ||
          request.inputTokens + request.outputTokens >= prior.inputTokens + prior.outputTokens
        ) {
          byKey.set(record.dedupeKey, request);
        }
      }
    }
  }
  return [...byKey.values(), ...extra];
}

/** Antigravity's usage lives in databases; take its hourly buckets from the usage summary. */
export function antigravityRequestsFromSummary(summary: UsageSummary): EfficiencyRequest[] {
  return summary.buckets.flatMap((bucket) => {
    if (bucket.provider !== "antigravity" || bucket.hourStart === undefined) return [];
    const timeMs = Date.parse(bucket.hourStart);
    if (Number.isNaN(timeMs) || bucket.records === 0) return [];
    const t = bucket.totals;
    const priced = bucket.unpricedRecords < bucket.records;
    return [
      {
        timeMs,
        provider: "antigravity",
        window: antigravityWindow(bucket.model),
        model: bucket.model,
        effort: antigravityEffort(bucket.model),
        count: bucket.records,
        inputTokens: t.uncachedInputTokens + t.cachedInputTokens + t.cacheCreationTokens,
        outputTokens: t.outputTokens,
        cachedInputTokens: t.cachedInputTokens,
        cacheWriteTokens: t.cacheCreationTokens,
        costUsd: priced ? bucket.costUsd : null,
      },
    ];
  });
}

const LIMIT_WINDOWS: Readonly<Record<string, string>> = {
  "codex:weekly": "codex",
  "claudeAgent:weekly": "claude",
  "antigravity:gemini-weekly": "agy-gemini",
  "antigravity:3p-weekly": "agy-3p",
};

async function readWeekly(stateDir: string): Promise<Record<string, WeeklySample[]>> {
  const text = await Fs.readFile(Path.join(stateDir, "usage-limit-history.jsonl"), "utf8").catch(
    () => "",
  );
  const out: Record<string, WeeklySample[]> = {};
  for (const line of text.split("\n")) {
    if (line.length === 0) continue;
    try {
      const row = JSON.parse(line) as Record<string, unknown>;
      if (row.kind !== "weekly") continue;
      const id =
        LIMIT_WINDOWS[`${String(row.driver)}:${String(row.windowId)}`] ??
        (row.driver === "antigravity" ? undefined : LIMIT_WINDOWS[`${String(row.driver)}:weekly`]);
      if (id === undefined) continue;
      const timeMs = Date.parse(String(row.at));
      if (Number.isNaN(timeMs) || typeof row.usedPercent !== "number") continue;
      (out[id] ??= []).push({
        timeMs,
        usedPercent: row.usedPercent,
        resetsAt: typeof row.resetsAt === "string" ? row.resetsAt : null,
      });
    } catch {
      // Skip torn lines.
    }
  }
  return out;
}

/** Local-file part (Codex, Claude, limit history); Antigravity requests are added by the caller. */
export async function readLocalEfficiencyInputs(stateDir: string, nowMs: number, grants: string[]) {
  const rates = await Fs.readFile(Path.join(stateDir, "usage-model-rates.json"), "utf8")
    .then((text) => parseRateTable((JSON.parse(text) as { document: unknown }).document))
    .catch(() => null);
  const sinceMs = nowMs - LOOKBACK_MS;
  const [codex, claude, weekly] = await Promise.all([
    grants.includes("codex") ? readCodexRequests(rates, sinceMs) : ([] as EfficiencyRequest[]),
    grants.includes("claudeAgent") ? readClaudeRequests(rates, sinceMs) : [],
    readWeekly(stateDir),
  ]);
  for (const id of Object.keys(weekly)) {
    if (
      !grants.includes(id.startsWith("agy-") ? "antigravity" : id === "claude" ? "claudeAgent" : id)
    )
      delete weekly[id];
  }
  if (grants.includes("codex")) {
    const file = Path.join(stateDir, "codex-request-metrics-v1.json");
    const prior: EfficiencyRequest[] = await Fs.readFile(file, "utf8")
      .then(JSON.parse)
      .catch(() => []);
    const key = (v: EfficiencyRequest) =>
      JSON.stringify([v.timeMs, v.model, v.inputTokens, v.outputTokens]);
    const current = new Set(codex.map(key));
    for (const v of prior) if (v.timeMs >= sinceMs && !current.has(key(v))) codex.push(v);
    await Fs.writeFile(file + ".tmp", JSON.stringify(codex.filter((v) => v.timeMs >= sinceMs)), {
      mode: 0o600,
    });
    await Fs.rename(file + ".tmp", file);
  }
  return { requests: [...codex, ...claude], weekly };
}

/** Identifies the state folder and signed-in providers that a stored estimate belongs to. */
export const efficiencyKey = (stateDir: string, grants: ReadonlyArray<string>) =>
  JSON.stringify([stateDir, grants]);

export const efficiencySnapshots = new Map<string, CodexEfficiency>();
/** Requests behind the snapshot with the same key; request outcomes take their cost from here. */
export const efficiencyRequests = new Map<string, ReadonlyArray<EfficiencyRequest>>();
/** Drivers whose usage may be read. An instance with no `enabled` value is on by default. */
export function efficiencyGrants(
  instances: Record<string, { driver: string; enabled?: boolean; usageAccess?: string }>,
) {
  return Object.values(instances)
    .filter((v) => v.enabled !== false && v.usageAccess === "allowed")
    .map((v) => v.driver)
    .sort();
}
