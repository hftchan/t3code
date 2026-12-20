#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{O_ as e,Xa as t,Za as n,do as r,kc as i}from"./Schema-CJjxrQG8.mjs";import{r as a}from"./SqlClient-BGNH7kZk.mjs";const timestamp=n=>n===null?void 0:e(t(n));var o=i(function*(){let e=yield*a,t=yield*e`
    WITH
    legacy_settlements AS (
      SELECT
        stream_id AS thread_id,
        occurred_at,
        unixepoch(occurred_at, 'subsec') AS occurred_seconds
      FROM orchestration_events
      WHERE aggregate_kind = 'thread'
        AND event_type = 'thread.settled'
        AND actor_kind = 'client'
        AND application_event_version = 1
        AND json_type(payload_json, '$.settledAt') = 'text'
        AND json_extract(payload_json, '$.settledAt') = occurred_at
        AND json_extract(metadata_json, '$.origin.appVersion') IN ('0.0.35', '0.0.36', '0.0.37', '0.0.38')
        AND julianday(occurred_at) < julianday('2026-09-05T00:00:00.000Z')
    ),
    ordered AS (
      SELECT
        thread_id,
        occurred_at,
        occurred_seconds,
        occurred_seconds - LAG(occurred_seconds) OVER (ORDER BY occurred_seconds, thread_id)
          AS gap_seconds
      FROM legacy_settlements
    ),
    clustered AS (
      SELECT
        thread_id,
        occurred_at,
        occurred_seconds,
        SUM(CASE WHEN gap_seconds IS NULL OR gap_seconds > 30 THEN 1 ELSE 0 END)
          OVER (ORDER BY occurred_seconds, thread_id) AS cluster_id
      FROM ordered
    ),
    burst_clusters AS (
      SELECT
        cluster_id,
        COUNT(DISTINCT thread_id) AS distinct_thread_count,
        MAX(occurred_seconds) - MIN(occurred_seconds) AS span_seconds
      FROM clustered
      GROUP BY cluster_id
    ),
    automatic_settlements AS (
      SELECT clustered.thread_id, clustered.occurred_at
      FROM clustered
      JOIN burst_clusters ON burst_clusters.cluster_id = clustered.cluster_id
      WHERE burst_clusters.distinct_thread_count >= 10
        AND burst_clusters.span_seconds <= 120
    )
    SELECT DISTINCT thread_id, occurred_at FROM automatic_settlements
    ORDER BY thread_id, occurred_at
  `,i=Map.groupBy(t,e=>e.thread_id);for(let[t,a]of i){let i=a.map(e=>({occurredAt:e.occurred_at,cutoff:r(n(e.occurred_at)),activityAt:null,activityTime:-1/0})),recordActivity=e=>{let t=timestamp(e);if(t===void 0)return;let n=r(t);for(let t of i)n<=t.cutoff&&n>t.activityTime&&(t.activityAt=e,t.activityTime=n)};for(let n of i)recordActivity((yield*e`
        SELECT created_at FROM projection_thread_messages
        WHERE thread_id = ${t} AND role = 'user'
          AND julianday(created_at) <= julianday(${n.occurredAt})
        ORDER BY julianday(created_at) DESC LIMIT 1
      `)[0]?.created_at??null);let o=/* @__PURE__ */ new Map,s=/* @__PURE__ */ new Set,c=null,l=0;for(;;){let n=yield*e`
        SELECT sequence, event_type, occurred_at,
          json_extract(payload_json, '$.turnId') AS turn_id,
          json_extract(payload_json, '$.createdAt') AS created_at,
          json_extract(payload_json, '$.updatedAt') AS updated_at,
          json_extract(payload_json, '$.completedAt') AS completed_at,
          json_extract(payload_json, '$.role') AS role,
          json_extract(payload_json, '$.streaming') AS streaming,
          json_extract(payload_json, '$.session.status') AS status,
          json_extract(payload_json, '$.session.activeTurnId') AS session_turn_id,
          json_extract(payload_json, '$.session.updatedAt') AS session_updated_at,
          json_extract(payload_json, '$.checkpointTurnCount') AS checkpoint,
          json_extract(payload_json, '$.turnCount') AS turn_count
        FROM orchestration_events INDEXED BY idx_orch_events_stream_sequence
        WHERE aggregate_kind = 'thread' AND stream_id = ${t}
          AND application_event_version = 1 AND sequence > ${l}
          AND event_type IN (
            'thread.created', 'thread.turn-start-requested', 'thread.session-set',
            'thread.message-sent', 'thread.turn-interrupt-requested',
            'thread.turn-diff-completed', 'thread.reverted'
          )
        ORDER BY sequence LIMIT ${500}
      `;for(let e of n){let t=e.turn_id===null?void 0:o.get(e.turn_id);switch(e.event_type){case`thread.created`:o.clear(),s.clear(),c=null;break;case`thread.turn-start-requested`:recordActivity(e.created_at);break;case`thread.session-set`:{c=e.status===`running`?e.session_turn_id:null;let t=timestamp(e.session_updated_at)?e.session_updated_at:e.occurred_at;if(c!==null){for(let e of s)e!==c&&(o.get(e).state=`completed`,s.delete(e),recordActivity(t));let n=o.get(c);n===void 0?(o.set(c,{state:`running`,checkpoint:null}),s.add(c),recordActivity(e.occurred_at)):n.state===`interrupted`&&(n.state=`running`,s.add(c))}else if(e.status===`idle`||e.status===`ready`||e.status===`error`||e.status===`interrupted`||e.status===`stopped`){for(let n of s){let r=o.get(n);r.state=e.status===`error`?`error`:e.status===`interrupted`||e.status===`stopped`?`interrupted`:`completed`,recordActivity(t)}s.clear()}break}case`thread.message-sent`:if(e.role!==`assistant`||e.turn_id===null)break;recordActivity(e.created_at),e.streaming===0&&c!==e.turn_id?((t===void 0||t.state===`running`)&&recordActivity(e.updated_at),t===void 0?o.set(e.turn_id,{state:`completed`,checkpoint:null}):t.state===`running`&&(t.state=`completed`),s.delete(e.turn_id)):t===void 0&&(o.set(e.turn_id,{state:`running`,checkpoint:null}),s.add(e.turn_id));break;case`thread.turn-interrupt-requested`:if(e.turn_id===null)break;recordActivity(e.created_at),o.set(e.turn_id,{state:`interrupted`,checkpoint:t?.checkpoint??null}),s.delete(e.turn_id);break;case`thread.turn-diff-completed`:if(e.turn_id===null)break;recordActivity(e.completed_at),o.set(e.turn_id,{state:c===e.turn_id?t?.state??`running`:t?.state===`interrupted`?`interrupted`:`completed`,checkpoint:e.checkpoint}),o.get(e.turn_id).state===`running`?s.add(e.turn_id):s.delete(e.turn_id);break;case`thread.reverted`:for(let[t,n]of o)(n.checkpoint===null||n.checkpoint>(e.turn_count??0))&&(o.delete(t),s.delete(t))}}if(n.length<500)break;l=n.at(-1).sequence}for(let n of i)yield*e`
        UPDATE projection_threads
        SET settled_at = COALESCE(${n.activityAt}, created_at)
        WHERE thread_id = ${t} AND settled_override = 'settled'
          AND settled_at = ${n.occurredAt}
      `,yield*e`
        UPDATE orchestration_v2_projection_threads
        SET payload_json = json_set(payload_json, '$.settledAt',
          COALESCE(${n.activityAt}, json_extract(payload_json, '$.createdAt')))
        WHERE thread_id = ${t}
          AND json_extract(payload_json, '$.settledOverride') = 'settled'
          AND json_extract(payload_json, '$.settledAt') = ${n.occurredAt}
      `,yield*e`
        UPDATE orchestration_events
        SET payload_json = json_set(payload_json, '$.settledAt',
          COALESCE(${n.activityAt}, json_extract(payload_json, '$.createdAt'),
            json_extract(payload_json, '$.settledAt')))
        WHERE aggregate_kind = 'thread' AND stream_id = ${t}
          AND application_event_version = 2
          AND json_extract(payload_json, '$.settledOverride') = 'settled'
          AND json_extract(payload_json, '$.settledAt') = ${n.occurredAt}
      `}});export{o as default};
//# sourceMappingURL=066_RepairClientSettlementTimestamps-DgjTI5Am.mjs.map