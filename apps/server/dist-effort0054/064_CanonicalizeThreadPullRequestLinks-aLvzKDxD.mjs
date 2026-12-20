#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{ao as e,so as t}from"./src-D5gE9Iv1.mjs";import{t as n}from"./legacyThreadPullRequestKey-DirziQd0.mjs";import{Rt as r,Tt as i,Ut as a,kc as o,n as s,vc as c}from"./Schema-CJjxrQG8.mjs";import{r as l}from"./SqlClient-BGNH7kZk.mjs";const u=i(a(e)),d=r(a(s(t))),f=c(function*(e,t){let r=yield*u(e);return d([{...n(r),url:r.url,source:`manual`,linkedAt:t,snapshot:null,stack:null}])});var p=o(function*(){let e=yield*l,t=``;for(;;){let n=yield*e`
      SELECT thread_id, json_extract(payload_json, '$.linkedPullRequest') AS linked_pull_request_json,
        updated_at
      FROM orchestration_v2_projection_threads
      WHERE thread_id > ${t}
        AND json_valid(payload_json)
        AND json_type(payload_json, '$.pullRequests') IS NULL
        AND json_type(payload_json, '$.linkedPullRequest') = 'object'
      ORDER BY thread_id
      LIMIT ${500}
    `;for(let t of n)yield*e`
        UPDATE orchestration_v2_projection_threads
        SET payload_json = json_set(payload_json, '$.pullRequests', json(${yield*f(t.linked_pull_request_json,t.updated_at)}))
        WHERE thread_id = ${t.thread_id}
      `;if(n.length<500)break;t=n.at(-1).thread_id}let n=0;for(;;){let t=yield*e`
      SELECT sequence, json_extract(payload_json, '$.linkedPullRequest') AS linked_pull_request_json,
        json_extract(payload_json, '$.updatedAt') AS updated_at
      FROM orchestration_events
      WHERE sequence > ${n}
        AND application_event_version = 2 AND aggregate_kind = 'thread'
        AND event_type LIKE 'thread.%'
        AND json_valid(payload_json)
        AND json_type(payload_json, '$.pullRequests') IS NULL
        AND json_type(payload_json, '$.linkedPullRequest') = 'object'
      ORDER BY sequence
      LIMIT ${500}
    `;for(let n of t)yield*e`
        UPDATE orchestration_events
        SET payload_json = json_set(payload_json, '$.pullRequests', json(${yield*f(n.linked_pull_request_json,n.updated_at)}))
        WHERE sequence = ${n.sequence}
      `;if(t.length<500)break;n=t.at(-1).sequence}});export{p as default};
//# sourceMappingURL=064_CanonicalizeThreadPullRequestLinks-aLvzKDxD.mjs.map