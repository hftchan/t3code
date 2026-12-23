import { createHash, timingSafeEqual } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { UsageSummaryInput, type UsageSummary } from "@t3tools/contracts";
import * as Effect from "effect/Effect";
import * as Schema from "effect/Schema";
import { HttpRouter, HttpServerRequest, HttpServerResponse } from "effect/http";

import * as ServerConfig from "../config.ts";
import * as UsageService from "./UsageService.ts";

/**
 * Unified usage across machines. A server lists peers in `<stateDir>/usage-peers.json`:
 *   { "secret": "<token peers must present to read THIS server>",
 *     "peers": [{ "label": "G14", "url": "http://100.x.x.x:3773", "token": "<that peer's secret>" }] }
 * `readSummaryWithPeers` then answers with this server's buckets and sources plus every peer's,
 * so one page shows all machines without the browser connecting to each. The peer route answers
 * with LOCAL data only, so two servers listing each other never recurse or double count.
 */
export const USAGE_PEER_ROUTE = "/api/usage/peer-summary";
const PEER_TIMEOUT_MS = 12_000;
const CONFIG_TTL_MS = 15_000;

interface PeerEntry {
  readonly label: string;
  readonly url: string;
  readonly token: string;
}
interface PeerConfig {
  readonly secret: string | undefined;
  readonly peers: readonly PeerEntry[];
}

const cache = new Map<string, { readonly at: number; readonly config: PeerConfig }>();

async function readConfig(stateDir: string): Promise<PeerConfig> {
  const hit = cache.get(stateDir);
  if (hit !== undefined && Date.now() - hit.at < CONFIG_TTL_MS) return hit.config;
  let config: PeerConfig = { secret: undefined, peers: [] };
  try {
    const raw = JSON.parse(await readFile(join(stateDir, "usage-peers.json"), "utf8")) as {
      secret?: unknown;
      peers?: unknown;
    };
    const peers = Array.isArray(raw.peers)
      ? raw.peers.flatMap((peer): PeerEntry[] => {
          const p = peer as Partial<PeerEntry>;
          return typeof p.url === "string" && typeof p.token === "string" && p.token.length > 0
            ? [{ label: typeof p.label === "string" ? p.label : p.url, url: p.url, token: p.token }]
            : [];
        })
      : [];
    config = {
      secret: typeof raw.secret === "string" && raw.secret.length >= 16 ? raw.secret : undefined,
      peers,
    };
  } catch {
    // No file or unreadable: this server runs standalone.
  }
  cache.set(stateDir, { at: Date.now(), config });
  return config;
}

function secretMatches(expected: string, presented: string): boolean {
  const a = createHash("sha256").update(expected).digest();
  const b = createHash("sha256").update(presented).digest();
  return timingSafeEqual(a, b);
}

async function fetchPeer(peer: PeerEntry, input: UsageSummaryInput): Promise<UsageSummary | null> {
  try {
    const response = await fetch(new URL(USAGE_PEER_ROUTE, peer.url), {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${peer.token}` },
      body: JSON.stringify(input),
      signal: AbortSignal.timeout(PEER_TIMEOUT_MS),
    });
    if (!response.ok) return null;
    const json = (await response.json()) as UsageSummary;
    return Array.isArray(json.buckets) && Array.isArray(json.sources) ? json : null;
  } catch {
    return null; // The peer is asleep or unreachable: show this machine alone.
  }
}

function revisionOf(summary: UsageSummary): string {
  return createHash("sha256").update(JSON.stringify(summary.buckets)).digest("hex").slice(0, 32);
}

/** The local summary plus every reachable peer's buckets and sources. */
export const readSummaryWithPeers = Effect.fn("UsagePeers.readSummaryWithPeers")(function* (
  input: UsageSummaryInput,
) {
  const usage = yield* UsageService.UsageService;
  const config = yield* ServerConfig.ServerConfig;
  const peerConfig = yield* Effect.promise(() => readConfig(config.stateDir));
  if (peerConfig.peers.length === 0) return yield* usage.readSummary(input);

  const { ifRevision, ...window } = input;
  const [local, remotes] = yield* Effect.all(
    [
      usage.readSummary(window),
      Effect.promise(() =>
        Promise.all(peerConfig.peers.map((peer) => fetchPeer(peer, window))),
      ),
    ],
    { concurrency: 2 },
  );
  const answered = remotes.filter((remote): remote is UsageSummary => remote !== null);
  const missingPeers = peerConfig.peers.flatMap((peer, index) =>
    remotes[index] === null ? [peer.label] : [],
  );
  const missing = missingPeers.length > 0 ? { missingPeers } : {};
  const merged: UsageSummary =
    answered.length === 0
      ? { ...local, ...missing }
      : {
          ...local,
          ...missing,
          buckets: [...local.buckets, ...answered.flatMap((remote) => remote.buckets)],
          sources: [...local.sources, ...answered.flatMap((remote) => remote.sources)],
        };
  const revision = revisionOf(merged);
  if (ifRevision !== undefined && ifRevision === revision) {
    return { ...merged, revision, buckets: [], notModified: true as const };
  }
  return { ...merged, revision };
});

/** What a peer calls: this server's own usage only, behind the shared secret. */
export const layerUsagePeerRoute = HttpRouter.add(
  "POST",
  USAGE_PEER_ROUTE,
  Effect.gen(function* () {
    const config = yield* ServerConfig.ServerConfig;
    const usage = yield* UsageService.UsageService;
    const request = yield* HttpServerRequest.HttpServerRequest;
    const { secret } = yield* Effect.promise(() => readConfig(config.stateDir));
    const presented = (request.headers["authorization"] ?? "").replace(/^Bearer\s+/i, "");
    if (secret === undefined || presented.length === 0 || !secretMatches(secret, presented)) {
      return HttpServerResponse.empty({ status: 404 });
    }
    const body = yield* request.json.pipe(Effect.option);
    if (body._tag === "None") return HttpServerResponse.empty({ status: 400 });
    const input = yield* Schema.decodeUnknownEffect(UsageSummaryInput)(body.value).pipe(
      Effect.option,
    );
    if (input._tag === "None") return HttpServerResponse.empty({ status: 400 });
    const { ifRevision: _ignored, ...window } = input.value;
    const summary = yield* usage.readSummary(window).pipe(Effect.option);
    if (summary._tag === "None") return HttpServerResponse.empty({ status: 500 });
    return yield* HttpServerResponse.json(summary.value);
  }),
);
