// Per (model, effort) Codex efficiency: tokens/request, API cost/request, and weekly-% moved.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { initialCodexScanState, parseCodexLine } from "../apps/server/src/provider/Drivers/codexUsage.ts";
import { parseRateTable, priceUsage } from "../apps/server/src/usage/usagePricing.ts";

const dataDir = process.argv[2] ?? "C:/Dev/t3code/t3code-local/.t3home/userdata";
const rates = parseRateTable(JSON.parse(fs.readFileSync(path.join(dataDir, "usage-model-rates.json"), "utf8")).document);
const limits = fs.readFileSync(path.join(dataDir, "usage-limit-history.jsonl"), "utf8").trim().split("\n")
  .map((l) => JSON.parse(l)).filter((r) => r.driver === "codex" && r.kind === "weekly")
  .sort((a, b) => Date.parse(a.at) - Date.parse(b.at));

type Req = { t: number; key: string; input: number; output: number; cost: number | null };
const reqs: Req[] = [];
const seen = new Set<string>();
const root = path.join(os.homedir(), ".codex/sessions");
for (const f of fs.readdirSync(root, { recursive: true }) as string[]) {
  if (!f.endsWith(".jsonl")) continue;
  const state = initialCodexScanState();
  let effort = "unknown";
  for (const line of fs.readFileSync(path.join(root, f), "utf8").split("\n")) {
    if (!line) continue;
    if (line.includes('"turn_context"')) {
      try { const e = JSON.parse(line).payload?.effort; if (typeof e === "string") effort = e; } catch {}
    }
    for (const rec of parseCodexLine(line, state)) {
      if (rec.dedupeKey) { if (seen.has(rec.dedupeKey)) continue; seen.add(rec.dedupeKey); }
      const p = priceUsage(rates, rec);
      const t = rec.totals;
      reqs.push({ t: rec.timestampMs, key: `${rec.model} @ ${effort}`, input: t.uncachedInputTokens + t.cachedInputTokens + t.cacheCreationTokens, output: t.outputTokens, cost: p.costSource === "unpriced" ? null : p.costUsd });
    }
  }
}
reqs.sort((a, b) => a.t - b.t);

type G = { n: number; priced: number; input: number; output: number; cost: number };
const groups = new Map<string, G>();
for (const r of reqs) {
  const g = groups.get(r.key) ?? { n: 0, priced: 0, input: 0, output: 0, cost: 0 };
  g.n++; g.input += r.input; g.output += r.output;
  if (r.cost !== null) { g.priced++; g.cost += r.cost; }
  groups.set(r.key, g);
}

// Percent moved: each interval between consecutive weekly samples (same reset) gets its delta%,
// attributed to the group costs inside it; solve non-negative least squares for $/1% per group.
const keys = [...groups.keys()];
const rows: { y: number; x: number[] }[] = [];
for (let i = 1; i < limits.length; i++) {
  const a = limits[i - 1], b = limits[i];
  if (a.resetsAt !== b.resetsAt) continue;
  const dy = b.usedPercent - a.usedPercent;
  const lo = Date.parse(a.at), hi = Date.parse(b.at);
  const x = keys.map((k) => reqs.filter((r) => r.key === k && r.t > lo && r.t <= hi && r.cost !== null).reduce((s, r) => s + r.cost!, 0));
  if (dy > 0 || x.some((v) => v > 0)) rows.push({ y: dy, x });
}
// Pool by cumulative windows where % actually ticked (integers), to reduce rounding noise.
const pooled: { y: number; x: number[] }[] = [];
let acc = { y: 0, x: keys.map(() => 0) };
for (const r of rows) {
  acc.y += r.y; acc.x = acc.x.map((v, i) => v + r.x[i]!);
  if (acc.y > 0) { pooled.push(acc); acc = { y: 0, x: keys.map(() => 0) }; }
}
// coordinate-descent NNLS on beta = % per $ ; y ≈ x·beta
const beta = keys.map(() => 0.1);
for (let it = 0; it < 4000; it++) {
  for (let k = 0; k < keys.length; k++) {
    let num = 0, den = 0;
    for (const r of pooled) {
      const rest = r.y - r.x.reduce((s, v, i) => s + (i === k ? 0 : v * beta[i]!), 0);
      num += r.x[k]! * rest; den += r.x[k]! ** 2;
    }
    if (den > 0) beta[k] = Math.max(0, num / den);
  }
}
const out = keys.map((k, i) => {
  const g = groups.get(k)!;
  return {
    "model @ effort": k, requests: g.n, "avg input tok/req": Math.round(g.input / g.n), "avg output tok/req": Math.round(g.output / g.n),
    "avg $/req (API)": +(g.priced ? g.cost / g.priced : NaN).toFixed(4),
    "% per $": +beta[i]!.toFixed(2), "$ per 1%": beta[i]! > 0 ? +(1 / beta[i]!).toFixed(3) : null,
    "avg % per req": +(beta[i]! * (g.priced ? g.cost / g.priced : 0)).toFixed(4),
  };
}).sort((a, b) => b.requests - a.requests);
console.table(out);
console.log("weekly samples:", limits.length, "pooled % ticks:", pooled.length, "unpriced reqs:", reqs.filter((r) => r.cost === null).length);
