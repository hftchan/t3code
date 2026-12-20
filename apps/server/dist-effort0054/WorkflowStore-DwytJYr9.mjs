#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{T as e,g as t,w as n}from"./src-D5gE9Iv1.mjs";import{i as r}from"./assistantCitations-Dr_Y5It0.mjs";import{As as i,Bs as a,Cs as o,Dd as s,Ha as c,Hh as l,Hl as u,Id as d,Il as f,Qs as p,Sh as m,Wa as h,Wc as g,Wl as _,Zh as v,_c as y,_u as b,co as x,iu as S,k_ as C,kc as w,lu as T,pc as E,ro as D,ru as O,sl as k,tc as A,zl as j}from"./Schema-CJjxrQG8.mjs";import{G as M,In as N,Ln as P,Mn as F,Q as I,T as L,b as R,k as z,p as ee,z as B,zn as V}from"./Stream-Bn2Ft5-H.mjs";import{r as H}from"./SqlClient-BGNH7kZk.mjs";import{n as U}from"./nodeSqliteClient-CZ0dh2KY.mjs";import{g as W}from"./observability-B0OY1H_L.mjs";import{t as G}from"./graphemePrefix-R57_mOeU.mjs";const K=1e3;var MilestoneHub=class extends v()(`t3/milestones/MilestoneHub`){};const q=w(function*(){let t=yield*N(256),n=[],r=/* @__PURE__ */ new Set,i=0,a=(yield*s).toString(36),cursorAt=e=>`${a}.${e}`,seqOf=e=>{let[t,n]=e.split(`.`),r=Number(n);return t===a&&Number.isSafeInteger(r)&&r>=0&&r<=i?r:void 0},remember=e=>{if(r.has(e.id))return;r.add(e.id),r.size>4e3&&r.delete(r.values().next().value);let t={event:e,seq:++i};return n.push(t),n.length>K&&n.shift(),t},after=(e,t)=>{if(e.cursor===null)return{entries:[],truncated:!1};let r=seqOf(e.cursor),a=n[0]?.seq??i+1,o=r===void 0?n:n.filter(e=>e.seq>r),s=r===void 0||r<a-1;if(e.maxAgeMs!==void 0){let n=t-e.maxAgeMs,r=o.filter(e=>Date.parse(e.event.occurredAt)>=n);s||=r.length<o.length,o=r}return{entries:o,truncated:s}},positioned=e=>({event:e.event,cursor:cursorAt(e.seq)}),o=y(`MilestoneHub.subscribe`)(function*(n){let r=yield*P(t);return M(r).pipe(I(e=>e.event),L(t=>e(t,n)))}),c=y(`MilestoneHub.recent`)(function*(t={}){let r=Math.max(1,Math.min(t.limit??200,K)),i=t.sinceId===void 0?-1:n.findIndex(e=>e.event.id===t.sinceId),a=t.sinceId!==void 0&&i===-1,o=n.slice(i+1).map(e=>e.event).filter(n=>e(n,t.filter)),s=t.sinceId!==void 0&&!a?o.slice(0,r):o.slice(-r);return yield*j({events:s,truncated:a||s.length<o.length})}),l=y(`MilestoneHub.read`)(function*(t){let n=after(t,yield*s),r=n.entries.filter(n=>e(n.event,t.filter)),a=r.slice(0,Math.max(1,t.limit)),o=a.length<r.length;return{events:a.map(positioned),cursor:cursorAt(o?a.at(-1).seq:i),truncated:n.truncated,hasMore:o}});return MilestoneHub.of({publish:y(`MilestoneHub.publish`,{attributes:W})(function*(e){let n=remember(e);n!==void 0&&(yield*F(t,n))}),subscribe:o,recent:c,read:l,follow:y(`MilestoneHub.follow`)(function*(n){let r=M(yield*P(t)),i=yield*l({...n,limit:K}),a=i.events[0],o=seqOf(i.cursor),s=r.pipe(z(t=>{if(t.seq<=o)return R;let r=t.seq>o+1;o=t.seq;let i=e(t.event,n.filter)?{_tag:`Milestone`,...positioned(t)}:{_tag:`Position`,cursor:cursorAt(t.seq)};return B(r?[{_tag:`Gap`,cursor:cursorAt(t.seq-1)},i]:[i])}));return{cursor:a===void 0?i.cursor:cursorAt(seqOf(a.cursor)-1),truncated:i.truncated,items:B([...i.events.map(e=>({_tag:`Milestone`,...e})),...a!==void 0&&i.events.at(-1).cursor!==i.cursor?[{_tag:`Position`,cursor:i.cursor}]:[]]).pipe(ee(s))}})})}),J=d(MilestoneHub,q),Y=`engine/cancel-stop-pass`,jsonText=e=>JSON.stringify(e),jsonValue=e=>JSON.parse(e),cutGraphemes=(e,t)=>{let n=G(e,t);return n||t<=0||!e?n:e.slice(0,r(e,t)?t-1:t)},listedLine=(e,t=300)=>{let n=e.trim().split(/\r\n|\r|\n/,1)[0].trim();return n.length<=t?n:`${cutGraphemes(n,t-1)}\u2026`},shortenResult=e=>{if(typeof e==`string`)return listedLine(e);if(Array.isArray(e))return listedLine(jsonText(e));if(typeof e!=`object`||!e)return e;let t=Object.entries(e)[0];if(t===void 0)return e;let[n,r]=t,i=typeof r==`string`?r:jsonText(r),a=300-n.length-2;return/[\r\n]/.test(n)||a<=0?listedLine(`${n}: ${i}`):{[n]:listedLine(i,a)}},resultPreviewJson=e=>e===null||Buffer.byteLength(e)<=2e3?null:jsonText(shortenResult(jsonValue(e))),subjectOf=e=>JSON.parse(e),X=g(D,h),Z=l(30),Q=8e3,stepResultCut=e=>`${cutGraphemes(e,Q)}\u2026`,detailCut=e=>cutGraphemes(e,2e3),te=m(7),subjectTitle=e=>cutGraphemes(e,200),$=g(D,e=>h(c(e,te))),senderText=e=>jsonText({...e.answeredBy===void 0?{}:{answeredBy:e.answeredBy},...e.answeredBySession===void 0?{}:{answeredBySession:e.answeredBySession},answeredAt:e.answeredAt}),senderOf=e=>jsonValue(e),mailAddress=e=>JSON.stringify(`runId`in e?[`run`,e.runId,e.wait]:[`key`,e.workflow,e.channel]),prefixUpperBound=e=>{let t=e.toWellFormed();for(let e=t.length;e>0;){let n=t.charCodeAt(e-1),r=n>=56320&&n<=57343?e-2:e-1,i=t.codePointAt(r);if(i!==void 0&&i<1114111){let e=i===55295?57344:i+1;return`${t.slice(0,r)}${String.fromCodePoint(e)}`}e=r}return null};var WorkflowStore=class extends v()(`t3/workflows/WorkflowStore`){};const ne=w(function*(){let e=yield*H,r=yield*V(),write=(e,t)=>t.pipe(k,o(F(r,e)),i),s=e`run_id, name, token, schema_json, request_json, watch_json, deadline, opened_at, woke_json`,c=[t.issue,t.pullRequest],subjectMatch=t=>typeof t==`string`?e`(subject_url = ${t} OR subject_key = ${t} OR run_id IN (
          SELECT run_id FROM workflow_run_references
          WHERE ${e.in(`kind`,c)} AND (url = ${t} OR key = ${t})
        ))`:e`((subject_kind = ${t.kind} AND subject_key = ${t.key}) OR run_id IN (
          SELECT run_id FROM workflow_run_references
          WHERE ${e.in(`kind`,c)} AND kind = ${t.kind} AND key = ${t.key}
        ))`,l=e`run_id, workflow, idempotency_key, version, engine_tag, title, status, detail, parent_run_id, parent_wait, pauses, held, tags_json, subject_json, started_at, updated_at, ended_at`,d=e`${l}, result_json`,m=e`${l}, COALESCE(
    (SELECT preview_json FROM workflow_run_result_previews WHERE run_id = workflow_runs.run_id),
    result_json
  ) AS result_json`,v=y(`WorkflowStore.cacheResultPreviews`)(function*(t){let n=[],r=t.map(e=>{let t=resultPreviewJson(e.result_json);return t===null?e:(n.push([e.run_id,t]),{...e,result_json:t})});return n.length>0&&(yield*e`
        INSERT INTO workflow_run_result_previews (run_id, preview_json)
        SELECT run.run_id, entry.value ->> 1
        FROM json_each(${jsonText(n)}) AS entry
        JOIN workflow_runs AS run ON run.run_id = entry.value ->> 0
        WHERE run.ended_at IS NOT NULL
        ON CONFLICT (run_id) DO NOTHING
      `.pipe(k)),r}),M=e`
    SELECT run_id FROM workflow_waits WHERE request_json IS NOT NULL AND signalled_at IS NULL
  `,N=y(`WorkflowStore.subjectLearned`)(function*(t,n,r,i){let a=(yield*e`
      SELECT subject_json FROM workflow_runs
      WHERE run_id = ${t} AND subject_kind = ${n.kind}
        AND subject_key = ${n.key}
    `)[0];if(a===void 0)return;let o=subjectOf(a.subject_json),s={...o,title:r===``?o.title:subjectTitle(r),url:o.url??i};(s.title!==o.title||s.url!==o.url)&&(yield*e`
      UPDATE workflow_runs SET subject_url = ${s.url}, subject_json = ${jsonText(s)}
      WHERE run_id = ${t}
    `)}),P=yield*f(MilestoneHub),I=y(`WorkflowStore.tell`)(function*(t,r,i,a){if(C(P))return;let[o]=yield*e`
      SELECT workflow, title, parent_run_id FROM workflow_runs WHERE run_id = ${t}
    `.pipe(k);o!==void 0&&(yield*P.value.publish({id:n.make(`${a.type}:${r}`),occurredAt:i,projectId:null,threadId:null,parentThreadId:null,actor:{type:`system`},isSubagentChild:o.parent_run_id!==null,workflowRunId:t,workflow:o.workflow,runTitle:o.title,parentWorkflowRunId:o.parent_run_id,...a}))}),questionTitle=e=>{let t=e.request_json===null?null:jsonValue(e.request_json),n=typeof t==`object`&&t&&!Array.isArray(t)?t.title:void 0;return typeof n==`string`&&n.trim()!==``?n:e.name},claimWait=(t,n,r,i)=>e`
      UPDATE workflow_waits SET signalled_at = ${i}, woke_json = ${jsonText(r)}
      WHERE run_id = ${t} AND name = ${n} AND signalled_at IS NULL
      RETURNING signalled_at, CASE WHEN request_json IS NOT NULL THEN opened_at END AS question_at
    `,L=y(`WorkflowStore.questionClaimed`)(function*(e,t,n,r,i){if(i===null||C(P))return;let a=typeof n==`object`&&n?n:{};yield*I(e,`${e}:${t}:${i}`,r,{type:`workflow.input_resolved`,step:t,resolution:a.withdrawn===void 0?a.expired===!0?`expired`:`answered`:`withdrawn`})}),R=w(function*(){let t=yield*e`
      SELECT p.seq, p.pool, p.size, p.run_id, p.name, p.state, r.status = 'paused' AS paused
      FROM workflow_pool_places p JOIN workflow_runs r ON r.run_id = p.run_id
      WHERE p.state != 'away' ORDER BY p.seq
    `,n=/* @__PURE__ */ new Map,room=(e,t,r)=>{let i=n.get(e);return(i?.n??0)+t<=Math.min(i?.limit??1/0,r)},enter=(e,t,r)=>{let i=n.get(e);n.set(e,{n:(i?.n??0)+t,limit:Math.min(i?.limit??1/0,r)})},r=/* @__PURE__ */ new Map;for(let e of t)(e.state===`held`||e.state===`back`)&&enter(e.pool,1,Number(e.size)),e.state===`returning`&&Number(e.paused)!==1&&r.set(e.run_id,[...r.get(e.run_id)??[],e]);let i=[],take=(e,t)=>i.push({seq:e.seq,pool:e.pool,run_id:e.run_id,name:e.name,state:t}),a=/* @__PURE__ */ new Set;for(let[e,t]of r){let n=/* @__PURE__ */ new Map;for(let e of t){let t=n.get(e.pool);n.set(e.pool,{n:(t?.n??0)+1,limit:Math.min(t?.limit??1/0,Number(e.size))})}let i=[...n].filter(([e,t])=>!room(e,t.n,t.limit));if(i.length===0&&[...n.keys()].every(e=>!a.has(e))){for(let[e,t]of n)enter(e,t.n,t.limit);for(let e of t)take(e,`returning`);r.delete(e)}else for(let[e]of i)a.add(e)}for(let e of t)e.state===`queued`&&Number(e.paused)!==1&&(r.has(e.run_id)||a.has(e.pool)||(room(e.pool,1,Number(e.size))?(enter(e.pool,1,Number(e.size)),take(e,`queued`)):a.add(e.pool)));for(let t of i)yield*e`
        UPDATE workflow_pool_places
        SET state = ${t.state===`returning`?`back`:`held`} WHERE seq = ${t.seq}
      `;return i});return WorkflowStore.of({placeAsked:y(`WorkflowStore.placeAsked`)(function*(t){let n=yield*e.withTransaction(w(function*(){yield*e`
              INSERT INTO workflow_pool_places (pool, size, run_id, name, state)
              SELECT ${t.pool}, ${t.size}, ${t.runId}, ${t.name}, 'queued'
              FROM workflow_runs WHERE run_id = ${t.runId} AND ended_at IS NULL
              ON CONFLICT (run_id, name) DO NOTHING
            `;let n=yield*R,[r]=yield*e`
              SELECT state FROM workflow_pool_places
              WHERE run_id = ${t.runId} AND name = ${t.name}
            `;return{held:r?.state===`held`||r?.state===`back`,given:n.filter(e=>e.run_id!==t.runId||e.name!==t.name)}})).pipe(k);return yield*F(r,t.runId),n}),placeLeft:y(`WorkflowStore.placeLeft`)(function*(t,n){yield*write(t,e`DELETE FROM workflow_pool_places WHERE run_id = ${t} AND name = ${n}`)}),placesBack:y(`WorkflowStore.placesBack`)(function*(t){let n=yield*X,i=yield*e.withTransaction(w(function*(){let r=(yield*e`
              UPDATE workflow_pool_places SET state = 'returning'
              WHERE run_id = ${t} AND state = 'away'
              RETURNING pool
            `)[0];return r!==void 0&&(yield*e`
              UPDATE workflow_runs
              SET status = 'waiting', detail = ${`queue ${r.pool}`}, updated_at = ${n}
              WHERE run_id = ${t} AND ended_at IS NULL AND status != 'paused'
            `,!0)})).pipe(k);return yield*F(r,t),i}),placesReturning:y(`WorkflowStore.placesReturning`)(function*(t){return(yield*e`
        SELECT 1 FROM workflow_pool_places WHERE run_id = ${t} AND state = 'returning' LIMIT 1
      `.pipe(k)).length>0}),placesPending:y(`WorkflowStore.placesPending`)(function*(t){return(yield*e`
        SELECT 1 FROM workflow_pool_places
        WHERE run_id = ${t} AND state IN ('returning', 'back') LIMIT 1
      `.pipe(k)).length>0}),placesGiven:w(function*(){let t=yield*e.withTransaction(R).pipe(k);for(let e of t)yield*F(r,e.run_id);return t}),placesUnwoken:e`
      SELECT p.seq, p.pool, p.run_id, p.name, 'queued' AS state
      FROM workflow_pool_places p
      JOIN workflow_waits w ON w.run_id = p.run_id AND w.name = p.name
      WHERE p.state = 'held' AND w.signalled_at IS NULL
      UNION ALL
      SELECT seq, pool, run_id, name, 'returning' AS state
      FROM workflow_pool_places WHERE state = 'back'
    `.pipe(k),changes:r,runStarted:y(`WorkflowStore.runStarted`)(function*(t){let n=yield*X;(yield*e`
          INSERT INTO workflow_runs (
            run_id, workflow, version, engine_tag, idempotency_key, title, status, input_json,
            parent_run_id, parent_wait, started_at, updated_at
          ) VALUES (
            ${t.runId}, ${t.workflow}, ${t.version}, ${t.engineTag},
            ${t.idempotencyKey}, ${`${t.workflow} ${t.idempotencyKey}`}, 'running',
            ${jsonText(t.input)}, ${t.parent?.runId??null}, ${t.parent?.wait??null},
            ${n}, ${n}
          )
          ON CONFLICT DO NOTHING
          RETURNING run_id
        `.pipe(k)).length!==0&&(yield*F(r,t.runId),yield*I(t.runId,t.runId,n,{type:`workflow.run_started`}))}),runStatus:y(`WorkflowStore.runStatus`)(function*(t,n,r){let i=yield*X;yield*write(t,e`
          UPDATE workflow_runs
          SET status = ${n}, detail = ${r}, updated_at = ${i}
          WHERE run_id = ${t} AND ended_at IS NULL AND status != 'paused'
        `)}),runResumed:y(`WorkflowStore.runResumed`)(function*(t){let n=yield*X;yield*write(t,e`
          WITH out AS (
            SELECT CASE
                WHEN kind IN ('agent', 'sleep') THEN kind || ' ' || name
                WHEN kind = 'queue' THEN 'queue ' || COALESCE(detail, name)
                ELSE name
              END AS detail
            FROM workflow_steps
            WHERE run_id = ${t} AND status = 'running'
              AND kind IN ('wait', 'ask', 'agent', 'sleep', 'queue')
            ORDER BY started_at, rowid LIMIT 1
          )
          UPDATE workflow_runs
          SET status = CASE WHEN EXISTS (SELECT 1 FROM out) THEN 'waiting' ELSE 'running' END,
              detail = (SELECT detail FROM out), updated_at = ${n}
          WHERE run_id = ${t} AND ended_at IS NULL AND status != 'paused'
        `)}),runPaused:y(`WorkflowStore.runPaused`)(function*(t,n,i){let a=yield*X,o=detailCut(n),s=yield*e.withTransaction(w(function*(){let n=yield*e`
              UPDATE workflow_runs
              SET status = 'paused', detail = ${o}, pauses = pauses + 1,
                held = ${i===void 0?e`held`:+!!i}, updated_at = ${a}
              WHERE run_id = ${t} AND ended_at IS NULL AND status != 'paused'
              RETURNING run_id
            `;return n.length>0&&(yield*e`
                UPDATE workflow_pool_places SET state = 'away'
                WHERE run_id = ${t} AND state IN ('held', 'back')
              `),n})).pipe(k);yield*F(r,t),s.length>0&&(yield*I(t,`${t}:${a}`,a,{type:`workflow.run_paused`,reason:o}))}),runUnpaused:y(`WorkflowStore.runUnpaused`)(function*(t,n){let i=yield*X,a=yield*e`
        UPDATE workflow_runs SET status = 'running', detail = NULL, updated_at = ${i}
        WHERE run_id = ${t} AND ended_at IS NULL AND status = 'paused'
          AND (${+(n===void 0)} = 1
            OR (pauses = ${n?.pauses??0} AND updated_at = ${n?.updatedAt??``}))
        RETURNING run_id
      `.pipe(k);return yield*F(r,t),a.length!==0&&(yield*I(t,`${t}:${i}`,i,{type:`workflow.run_resumed`}),!0)}),runUnheld:y(`WorkflowStore.runUnheld`)(function*(t){yield*write(t,e.withTransaction(w(function*(){yield*e`UPDATE workflow_runs SET held = 0 WHERE run_id = ${t} AND status != 'paused'`,yield*e`
              UPDATE workflow_pool_places SET state = 'held' WHERE run_id = ${t} AND state = 'back'
            `})))}),runEnded:y(`WorkflowStore.runEnded`)(function*(t,n,i,a){let o=yield*X,s=jsonText(a),c=yield*e.withTransaction(w(function*(){let r=yield*e`
              UPDATE workflow_runs
              SET status = ${n}, detail = ${i}, result_json = ${s},
                  pauses = 0, updated_at = ${o}, ended_at = ${o},
                  -- Only a cancelled run's cleanup reads it again; a skipped one has nothing to undo.
                  input_json = CASE
                    WHEN ${n} = 'skipped' AND parent_run_id IS NULL THEN NULL
                    ELSE input_json
                  END
              WHERE run_id = ${t} AND ended_at IS NULL
              RETURNING run_id
            `,a=yield*e`
              DELETE FROM workflow_waits WHERE run_id = ${t}
              RETURNING name, CASE WHEN request_json IS NOT NULL AND signalled_at IS NULL
                THEN opened_at END AS question_at
            `;if(r.length>0){let n=resultPreviewJson(s);n!==null&&(yield*e`
                  INSERT INTO workflow_run_result_previews (run_id, preview_json)
                  VALUES (${t}, ${n})
                `),yield*e`DELETE FROM workflow_pool_places WHERE run_id = ${t}`}return{ended:r.length>0,closed:a}})).pipe(k);if(yield*F(r,t),!c.ended)return!1;for(let e of c.closed)e.question_at!==null&&(yield*I(t,`${t}:${e.name}:${e.question_at}`,o,{type:`workflow.input_resolved`,step:e.name,resolution:`cancelled`}));return yield*I(t,t,o,{type:`workflow.run_ended`,outcome:n,detail:i}),!0}),runTitle:y(`WorkflowStore.runTitle`)(function*(t,n){let r=cutGraphemes(n,200);yield*write(t,e`UPDATE workflow_runs SET title = ${r} WHERE run_id = ${t}`)}),runTags:y(`WorkflowStore.runTags`)(function*(t,n){yield*write(t,e`UPDATE workflow_runs SET tags_json = ${jsonText([...n])} WHERE run_id = ${t}`)}),runSubject:y(`WorkflowStore.runSubject`)(function*(t,n){let r=(yield*e`
        SELECT title, url FROM workflow_run_references
        WHERE run_id = ${t} AND kind = ${n.kind} AND key = ${n.key}
      `.pipe(k))[0],i={kind:n.kind,key:n.key,address:n.address,title:subjectTitle(n.title===``?r?.title??``:n.title),url:n.url??r?.url??null};yield*write(t,e`
          UPDATE workflow_runs
          SET subject_kind = ${i.kind}, subject_key = ${i.key}, subject_url = ${i.url},
            subject_json = ${jsonText(i)}
          WHERE run_id = ${t}
        `)}),stepStarted:y(`WorkflowStore.stepStarted`)(function*(t,n,i){let a=yield*X,o=yield*e`
        INSERT INTO workflow_steps (run_id, name, kind, status, attempts, started_at)
        VALUES (${t}, ${n}, ${i}, 'running', 1, ${a})
        ON CONFLICT (run_id, name) DO UPDATE
        SET status = 'running', attempts = attempts + 1, detail = NULL, ended_at = NULL,
            started_at = excluded.started_at
        RETURNING attempts
      `.pipe(k,_(()=>F(r,t)),S);return Number(o[0]?.attempts??1)}),stepEnded:y(`WorkflowStore.stepEnded`)(function*(t,n,r,i){let a=yield*X;yield*write(t,e.withTransaction(o(e`
              UPDATE workflow_steps
              SET status = ${r}, detail = ${i===null?null:detailCut(i)}, ended_at = ${a}
              WHERE run_id = ${t} AND name = ${n}
            `,r===`completed`?e`
                  UPDATE workflow_runs SET pauses = 0
                  WHERE run_id = ${t} AND ended_at IS NULL AND status != 'paused'
                `:T))).pipe(S)}),waitOpened:y(`WorkflowStore.waitOpened`)(function*(t){let n=yield*X;(yield*e`
        INSERT INTO workflow_waits (
          run_id, name, workflow, token, key, schema_json, request_json, watch_json, deadline,
          opened_at
        ) SELECT
          ${t.runId}, ${t.name}, ${t.workflow}, ${t.token}, ${t.key??null},
          ${t.schemaJson}, ${t.requestJson}, ${t.watchJson}, ${t.deadline}, ${n}
        FROM workflow_runs WHERE run_id = ${t.runId} AND ended_at IS NULL
        ON CONFLICT (run_id, name) DO NOTHING
        RETURNING name
      `.pipe(k)).length!==0&&(yield*F(r,t.runId),t.requestJson!==null&&(yield*I(t.runId,`${t.runId}:${t.name}:${n}`,n,{type:`workflow.needs_input`,step:t.name,question:questionTitle({name:t.name,request_json:t.requestJson})})))}),waitClosed:y(`WorkflowStore.waitClosed`)(function*(t,n){yield*write(t,e`DELETE FROM workflow_waits WHERE run_id = ${t} AND name = ${n}`)}),waitReopened:y(`WorkflowStore.waitReopened`)(function*(t,n,r){yield*write(t,e`
          UPDATE workflow_waits SET token = ${r}, signalled_at = NULL, woke_json = NULL
          WHERE run_id = ${t} AND name = ${n}
        `)}),waitSignalled:y(`WorkflowStore.waitSignalled`)(function*(t,n,r,i){let a=yield*X,[o]=yield*claimWait(t,n,r,a);return o!==void 0&&i!==void 0&&(yield*e`
            INSERT INTO workflow_signals (signal_id, kept_until)
            VALUES (${i}, MAX(${yield*$}, COALESCE(
              (SELECT expires_at FROM workflow_mail WHERE signal_id = ${i}), ''
            )))
            ON CONFLICT (signal_id) DO NOTHING
            RETURNING signal_id
          `).length===0?yield*A(`seen`):o},(t,n,i,o)=>e.withTransaction(t).pipe(a(e=>e===`seen`,()=>O),k,_(e=>e===void 0?T:L(n,i,o,e.signalled_at,e.question_at)),g(e=>e!==void 0),_(e=>e?F(r,n):T))),waitsToWake:w(function*(){let t=h(x(yield*D,Z));return yield*e`
        SELECT ${s} FROM workflow_waits
        WHERE woke_json IS NOT NULL AND signalled_at <= ${t}
          AND run_id IN (SELECT run_id FROM workflow_runs WHERE ended_at IS NULL)
      `.pipe(k)}),waitsClaimed:y(`WorkflowStore.waitsClaimed`)(function*(t){return yield*e`
        SELECT ${s} FROM workflow_waits WHERE run_id = ${t} AND woke_json IS NOT NULL
      `.pipe(k)}),mailDeliver:y(`WorkflowStore.mailDeliver`)(function*(t,n,i,o){let s=yield*e.withTransaction(w(function*(){let r=yield*X;if((yield*e`SELECT 1 FROM workflow_signals WHERE signal_id = ${t}`).length>0)return yield*e`DELETE FROM workflow_mail WHERE signal_id = ${t}`,`gone`;let[a]=yield*claimWait(n,i,o,r);if(a===void 0)return`claimed`;let s=(yield*e`
              DELETE FROM workflow_mail
              WHERE signal_id = ${t} AND expires_at > ${r} RETURNING expires_at
            `)[0];if(s===void 0)return yield*A(`gone`);let c=yield*$;return(yield*e`
              INSERT INTO workflow_signals (signal_id, kept_until)
              VALUES (${t}, ${s.expires_at>c?s.expires_at:c})
              ON CONFLICT (signal_id) DO NOTHING
              RETURNING signal_id
            `).length===0?yield*A(`gone`):a})).pipe(a(e=>e===`gone`,()=>j(`gone`)),k);return typeof s==`string`?s:(yield*L(n,i,o,s.signalled_at,s.question_at),yield*F(r,n),`delivered`)}),prunable:y(`WorkflowStore.prunable`)(function*(t,n){return yield*e`
        SELECT run_id, engine_tag FROM workflow_runs r
        WHERE ended_at IS NOT NULL AND ended_at < ${t} AND engine_pruned_at IS NULL
          AND NOT EXISTS (
            SELECT 1 FROM workflow_steps s WHERE s.run_id = r.run_id AND s.status = 'running'
          )
        ORDER BY ended_at LIMIT ${n}
      `.pipe(k)}),enginePruned:y(`WorkflowStore.enginePruned`)(function*(t){let n=yield*X;yield*e`
        UPDATE workflow_runs SET engine_pruned_at = ${n} WHERE run_id = ${t}
      `.pipe(k)}),pruneSkipped:y(`WorkflowStore.pruneSkipped`)(function*(t,n){let i=yield*e`
        SELECT DISTINCT workflow FROM workflow_runs INDEXED BY workflow_runs_skipped
        WHERE status = 'skipped' AND parent_run_id IS NULL
      `,a=0,o;return yield*w(function*(){for(let{workflow:r}of i){if(a>=n)break;let[i]=t===0?[{started_at:`\u{10FFFF}`,id:0}]:yield*e`
                  SELECT started_at, rowid AS id FROM workflow_runs
                  INDEXED BY workflow_runs_skipped
                  WHERE workflow = ${r} AND status = 'skipped' AND parent_run_id IS NULL
                  ORDER BY started_at DESC, rowid DESC LIMIT 1 OFFSET ${t-1}
                `;if(i===void 0)continue;let s=(yield*e`
            SELECT run_id FROM workflow_runs r INDEXED BY workflow_runs_skipped
            WHERE workflow = ${r} AND status = 'skipped' AND parent_run_id IS NULL
              AND (started_at, rowid) < (${i.started_at}, ${i.id})
              AND ended_at IS NOT NULL AND engine_pruned_at IS NOT NULL
              AND NOT EXISTS (SELECT 1 FROM workflow_runs c WHERE c.parent_run_id = r.run_id)
            ORDER BY started_at, rowid LIMIT ${n-a}
          `).map(e=>e.run_id);s.length!==0&&(yield*e.withTransaction(w(function*(){yield*e`
                INSERT INTO workflow_opened_run_receipts (workflow, idempotency_key)
                SELECT workflow, idempotency_key FROM workflow_runs
                WHERE ${e.in(`run_id`,s)}
                ON CONFLICT DO NOTHING
              `,yield*e`DELETE FROM workflow_steps WHERE ${e.in(`run_id`,s)}`,yield*e`DELETE FROM workflow_marks WHERE ${e.in(`run_id`,s)}`,yield*e`DELETE FROM workflow_run_references WHERE ${e.in(`run_id`,s)}`,yield*e`DELETE FROM workflow_runs WHERE ${e.in(`run_id`,s)}`})),a+=s.length,o=s.at(-1))}return a}).pipe(p(u(()=>o===void 0?T:F(r,o))))},k),orphans:e`
      SELECT c.* FROM workflow_runs c
      JOIN workflow_runs p ON p.run_id = c.parent_run_id
      WHERE c.ended_at IS NULL AND p.status = 'cancelled'
    `.pipe(k),unfinished:e`
      SELECT workflow, version FROM workflow_runs WHERE ended_at IS NULL
    `.pipe(g(e=>e.map(e=>({workflow:e.workflow,version:Number(e.version)}))),k),everyRun:y(`WorkflowStore.everyRun`)(function*(t){return yield*e`SELECT * FROM workflow_runs WHERE status = ${t}`.pipe(k)}),signalSeen:y(`WorkflowStore.signalSeen`)(function*(t){return(yield*e`
        SELECT 1 FROM workflow_signals WHERE signal_id = ${t}
      `.pipe(k)).length>0}),mark:y(`WorkflowStore.mark`)(function*(t,n){let r=yield*e`
        INSERT INTO workflow_marks (run_id, name, count) VALUES (${t}, ${n}, 1)
        ON CONFLICT (run_id, name) DO UPDATE SET count = count + 1
        RETURNING count
      `.pipe(k);return Number(r[0]?.count??1)}),children:y(`WorkflowStore.children`)(function*(t,n,r){let i=yield*e`
        SELECT ${r===`preview`?m:d} FROM workflow_runs WHERE parent_run_id = ${t}
        ${n===`unfinished`?e`AND ended_at IS NULL`:e``}
      `.pipe(k);return r===`preview`?yield*v(i):i}),stepsCancelled:y(`WorkflowStore.stepsCancelled`)(function*(t,n,i,a){let o=yield*X,s=jsonText(i.map(({name:e,turn:t})=>[e,t.threadId,t.environment??null,t.turnId??null]));yield*e.withTransaction(w(function*(){let r=yield*e`
              UPDATE workflow_steps SET status = 'failed', detail = 'cancelled', ended_at = ${o}
              WHERE run_id = ${t} AND status = 'running' AND name != ${n}
                AND (
                  (thread_id IS NULL AND (kind != 'agent' OR ${Number(a)} = 1))
                  OR (${Number(a)} = 1 AND EXISTS (
                    SELECT 1 FROM json_each(${s}) AS target
                    WHERE workflow_steps.name = json_extract(target.value, '$[0]')
                      AND thread_id = json_extract(target.value, '$[1]')
                      AND environment_id IS json_extract(target.value, '$[2]')
                      AND turn_id IS json_extract(target.value, '$[3]')
                  ))
                )
              RETURNING name
            `;return a&&(yield*e`
                INSERT INTO workflow_marks (run_id, name, count)
                SELECT ${t}, ${Y}, 1 WHERE EXISTS (
                  SELECT 1 FROM workflow_steps
                  WHERE run_id = ${t} AND kind = 'agent' AND status = 'running'
                )
                ON CONFLICT (run_id, name) DO NOTHING
              `),r.length})).pipe(k,_(e=>e>0?F(r,t):T),S)}),cancelStopReady:y(`WorkflowStore.cancelStopReady`)(function*(t){return(yield*e`
        SELECT 1 WHERE EXISTS (
          SELECT 1 FROM workflow_marks WHERE run_id = ${t} AND name = ${Y}
        ) OR NOT EXISTS (
          SELECT 1 FROM workflow_steps
          WHERE run_id = ${t} AND kind = 'agent' AND status = 'running'
        )
      `.pipe(k)).length>0}),runsToEnd:y(`WorkflowStore.runsToEnd`)(function*(t,n){return yield*e`
        SELECT r.*, s.attempts AS end_attempts, s.ended_at AS end_ended_at
        FROM workflow_runs r
        LEFT JOIN workflow_steps s ON s.run_id = r.run_id AND s.name = ${t}
        WHERE r.status = 'cancelled'
          AND (s.status IS NULL OR (s.status != 'completed' AND s.attempts < ${n}))
      `.pipe(k)}),cancelsCutShort:y(`WorkflowStore.cancelsCutShort`)(function*(t){return yield*e`
        SELECT r.* FROM workflow_runs r
        WHERE r.status = 'cancelled' AND EXISTS (
          SELECT 1 FROM workflow_steps s
          WHERE s.run_id = r.run_id AND s.status = 'running' AND s.name != ${t}
        )
      `.pipe(k)}),untold:e`
      SELECT c.* FROM workflow_waits w
      CROSS JOIN workflow_runs c ON c.parent_run_id = w.run_id AND c.parent_wait = w.name
      WHERE w.signalled_at IS NULL AND c.ended_at IS NOT NULL
    `.pipe(k),stepThread:y(`WorkflowStore.stepThread`)(function*(t,n,r,i,a){yield*write(t,e`
          UPDATE workflow_steps
          SET thread_id = ${r}, environment_id = ${i}, turn_id = ${a}
          WHERE run_id = ${t} AND name = ${n}
        `)}),runningThreads:y(`WorkflowStore.runningThreads`)(function*(t){return(yield*e`
        SELECT name, thread_id, environment_id, turn_id FROM workflow_steps
        WHERE run_id = ${t} AND status = 'running' AND thread_id IS NOT NULL
      `.pipe(k)).map(e=>({name:e.name,turn:{threadId:e.thread_id,...e.environment_id===null?{}:{environment:e.environment_id},...e.turn_id===null?{}:{turnId:e.turn_id}}}))}),waitAt:y(`WorkflowStore.waitAt`)(function*(t){return(yield*(`runId`in t?e`
              SELECT ${s} FROM workflow_waits
              WHERE run_id = ${t.runId} AND name = ${t.wait} AND signalled_at IS NULL
            `:e`
              SELECT ${s} FROM workflow_waits
              WHERE workflow = ${t.workflow} AND key = ${t.channel} AND signalled_at IS NULL
              ORDER BY opened_at LIMIT 1
            `).pipe(k))[0]}),waitsOn:y(`WorkflowStore.waitsOn`)(function*(t,n){return yield*e`
        SELECT ${s} FROM workflow_waits
        WHERE key = ${t} AND signalled_at IS NULL
          AND (${n??null} IS NULL OR workflow = ${n??null})
        ORDER BY opened_at
      `.pipe(k)}),waitsPastDeadline:E(X,t=>e`
        SELECT ${s} FROM workflow_waits
        WHERE deadline IS NOT NULL AND deadline <= ${t} AND signalled_at IS NULL
      `.pipe(k)),latestThreads:y(`WorkflowStore.latestThreads`)(function*(t){if(t.length===0)return/* @__PURE__ */ new Map;let n=yield*e`
        SELECT wanted.value AS run_id, step.thread_id, step.environment_id
        FROM json_each(${jsonText([...new Set(t)])}) AS wanted
        JOIN workflow_steps AS step ON step.rowid = (
          SELECT rowid FROM workflow_steps
          WHERE run_id = wanted.value AND thread_id IS NOT NULL
          ORDER BY started_at DESC, rowid DESC LIMIT 1
        )
      `.pipe(U,k);return new Map(n.map(e=>[e.run_id,{threadId:e.thread_id,environmentId:e.environment_id}]))}),progress:y(`WorkflowStore.progress`)(function*(t){if(t.length===0)return/* @__PURE__ */ new Map;let n=yield*e`
        SELECT run_id, name, kind, status, started_at, done, failed FROM (
          SELECT run_id, name, kind, status, started_at,
            SUM(status = 'completed') OVER (PARTITION BY run_id) AS done,
            SUM(status = 'failed') OVER (PARTITION BY run_id) AS failed,
            -- With steps in parallel, one still running is the current one, not the last started.
            ROW_NUMBER() OVER (
              PARTITION BY run_id ORDER BY status = 'running' DESC, started_at DESC, rowid DESC
            ) AS latest
          FROM workflow_steps
          WHERE run_id IN (SELECT value FROM json_each(${jsonText([...new Set(t)])}))
            AND kind != 'queue'
        ) WHERE latest = 1
      `.pipe(k);return new Map(n.map(e=>[e.run_id,{done:Number(e.done),failed:Number(e.failed),step:{name:e.name,kind:e.kind,status:e.status,startedAt:e.started_at}}]))}),counts:e`
      SELECT
        (SELECT COUNT(*) FROM workflow_waits
          WHERE request_json IS NOT NULL AND signalled_at IS NULL) AS questions,
        (SELECT COUNT(*) FROM workflow_runs WHERE status = 'paused') AS paused,
        (SELECT COUNT(*) FROM workflow_runs WHERE ended_at IS NULL) AS active,
        (SELECT COUNT(*) FROM workflow_runs) AS total
    `.pipe(k,g(e=>({needsYou:Number(e[0]?.questions??0)+Number(e[0]?.paused??0),active:Number(e[0]?.active??0),total:Number(e[0]?.total??0)}))),stepResult:y(`WorkflowStore.stepResult`)(function*(t,n,r,i){let a=jsonText(r),o=a.length<=Q?a:jsonText(stepResultCut(a)),s=i?.trim()??``,c=s===``?null:s.length<=Q?s:stepResultCut(s);yield*e`
        UPDATE workflow_steps SET result_json = ${o}, said = ${c}
        WHERE run_id = ${t} AND name = ${n}
      `.pipe(k)}),stepDetail:y(`WorkflowStore.stepDetail`)(function*(t,n,r){yield*write(t,e`UPDATE workflow_steps SET detail = ${r} WHERE run_id = ${t} AND name = ${n}`)}),requests:e`
      SELECT ${s} FROM workflow_waits
      WHERE request_json IS NOT NULL AND signalled_at IS NULL ORDER BY opened_at, run_id, name
    `.pipe(k),requestsOf:y(`WorkflowStore.requestsOf`)(function*(t){return t.length===0?[]:yield*e`
        SELECT ${s} FROM workflow_waits
        WHERE run_id IN (SELECT value FROM json_each(${jsonText([...new Set(t)])}))
          AND request_json IS NOT NULL AND signalled_at IS NULL
        ORDER BY opened_at, run_id, name
      `.pipe(k)}),waitingAmong:y(`WorkflowStore.waitingAmong`)(function*(t){return t.length===0?[]:yield*e`
        SELECT ${m} FROM workflow_runs
        WHERE run_id IN (SELECT value FROM json_each(${jsonText([...new Set(t)])}))
          AND (status = 'paused' OR run_id IN (${M}))
        ORDER BY started_at DESC, rowid DESC
      `.pipe(k,E(v))}),waitingOnPerson:e`
      SELECT
        (SELECT COUNT(*) FROM workflow_runs
          WHERE status = 'paused' OR run_id IN (${M})) AS runs,
        (SELECT COUNT(*) FROM workflow_waits
          WHERE request_json IS NOT NULL AND signalled_at IS NULL) AS questions
    `.pipe(k,g(e=>({runs:Number(e[0]?.runs??0),questions:Number(e[0]?.questions??0)})),b(`WorkflowStore.waitingOnPerson`)),watches:e`
      SELECT ${s} FROM workflow_waits
      WHERE watch_json IS NOT NULL AND signalled_at IS NULL ORDER BY opened_at
    `.pipe(k),mailPut:y(`WorkflowStore.mailPut`)(function*(t){yield*e.withTransaction(o(e`
              INSERT INTO workflow_mail (signal_id, address, value_json, expires_at, sender_json)
              VALUES (
                ${t.signalId}, ${mailAddress(t.address)}, ${t.valueJson},
                ${t.expiresAt}, ${senderText(t.sender)}
              )
              ON CONFLICT (signal_id) DO NOTHING
            `,e`
              UPDATE workflow_signals SET kept_until = ${t.expiresAt}
              WHERE signal_id = ${t.signalId} AND kept_until < ${t.expiresAt}
            `)).pipe(k)}),mailNext:y(`WorkflowStore.mailNext`)(function*(t,n=/* @__PURE__ */ new Set){let r=yield*X,i=(yield*e`
        SELECT signal_id, address, value_json, sender_json FROM workflow_mail
        WHERE ${e.in(`address`,t.map(mailAddress))} AND expires_at > ${r}
        ORDER BY rowid
      `.pipe(k)).find(e=>!n.has(e.signal_id)),a=t.find(e=>mailAddress(e)===i?.address);if(i!==void 0&&a!==void 0)return{signalId:i.signal_id,valueJson:i.value_json,address:a,sender:i.sender_json===null?void 0:senderOf(i.sender_json)}}),mailSender:y(`WorkflowStore.mailSender`)(function*(t){let n=(yield*e`
        SELECT sender_json FROM workflow_mail WHERE signal_id = ${t}
      `.pipe(k))[0]?.sender_json;return n==null?void 0:senderOf(n)}),mailDelete:y(`WorkflowStore.mailDelete`)(function*(t){yield*e`DELETE FROM workflow_mail WHERE signal_id = ${t}`.pipe(k)}),mailExpire:w(function*(){let t=yield*D;yield*e`DELETE FROM workflow_mail WHERE expires_at <= ${h(t)}`,yield*e`DELETE FROM workflow_signals WHERE kept_until <= ${h(t)}`}).pipe(k),run:y(`WorkflowStore.run`)(function*(t){return(yield*e`SELECT * FROM workflow_runs WHERE run_id = ${t}`.pipe(k))[0]}),runExists:y(`WorkflowStore.runExists`)(function*(t){return(yield*e`SELECT 1 FROM workflow_runs WHERE run_id = ${t}`.pipe(k)).length>0}),runSeen:y(`WorkflowStore.runSeen`)(function*(t,n){return(yield*e`
        SELECT 1 FROM workflow_runs WHERE workflow = ${t} AND idempotency_key = ${n}
        UNION ALL
        SELECT 1 FROM workflow_opened_run_receipts
        WHERE workflow = ${t} AND idempotency_key = ${n}
        LIMIT 1
      `.pipe(k)).length>0}),runPruned:y(`WorkflowStore.runPruned`)(function*(t,n){return(yield*e`
        SELECT 1 FROM workflow_opened_run_receipts
        WHERE workflow = ${t} AND idempotency_key = ${n}
      `.pipe(k)).length>0}),runByKey:y(`WorkflowStore.runByKey`)(function*(t,n){return(yield*e`
        SELECT * FROM workflow_runs WHERE workflow = ${t} AND idempotency_key = ${n}
        ORDER BY started_at LIMIT 1
      `.pipe(k))[0]}),runsWhere:y(`WorkflowStore.runsWhere`)(function*(t){let n=t.keyPrefix??null,r=n===null?null:prefixUpperBound(n),i=e.and([...t.workflow===void 0?[]:[e`workflow = ${t.workflow}`],...t.status===void 0?[]:[e`status = ${t.status}`],...n===null?[]:[e`idempotency_key >= ${n}`],...r===null?[]:[e`idempotency_key < ${r}`],...t.skippedTopLevel===void 0?[]:t.skippedTopLevel?[e`status = 'skipped' AND parent_run_id IS NULL`]:[e`NOT (status = 'skipped' AND parent_run_id IS NULL)`],...t.tag===void 0?[]:[e`EXISTS (SELECT 1 FROM json_each(r.tags_json) WHERE json_each.value = ${t.tag})`],...t.subject===void 0?[]:[subjectMatch(t.subject)],...t.kind===void 0?[]:[e`EXISTS (
                SELECT 1 FROM workflow_waits w
                WHERE w.run_id = r.run_id AND w.signalled_at IS NULL AND w.request_json IS NOT NULL
                  AND json_extract(w.request_json, '$.kind') = ${t.kind}
              )`],...t.before===void 0?[]:[e`(r.started_at, r.rowid) < (
                SELECT b.started_at, b.rowid FROM workflow_runs b WHERE b.run_id = ${t.before}
              )`]]),a=t.status!==void 0&&t.tag!==void 0&&t.workflow===void 0&&t.subject===void 0?e`INDEXED BY workflow_runs_status_tags`:e``,o=t.omitResult?e`${l}, NULL AS result_json`:d;return yield*e`
        SELECT ${o} FROM workflow_runs r ${a}
        WHERE ${i}
        ORDER BY started_at DESC, rowid DESC LIMIT ${t.limit??500}
      `.pipe(k)}),runs:y(`WorkflowStore.runs`)(function*(t,n){let r=n===`preview`?m:d,i=yield*(t===void 0?e`
              SELECT ${d} FROM (
                SELECT ${r} FROM workflow_runs
                WHERE NOT (status = 'skipped' AND parent_run_id IS NULL)
                ORDER BY started_at DESC, rowid DESC LIMIT 500
              )
              UNION ALL
              SELECT ${d} FROM (
                SELECT ${r} FROM workflow_runs
                WHERE status = 'skipped' AND parent_run_id IS NULL
                ORDER BY started_at DESC, rowid DESC LIMIT 500
              )
              UNION
              SELECT ${d} FROM (
                SELECT ${r} FROM workflow_runs
                WHERE status = 'paused' OR run_id IN (${M})
                ORDER BY started_at DESC, rowid DESC LIMIT ${500}
              )
              ORDER BY started_at DESC
            `:e`
              SELECT ${r} FROM workflow_runs WHERE status = ${t}
              ORDER BY started_at DESC, rowid DESC LIMIT 500
            `).pipe(k);return n===`preview`?yield*v(i):i}),triggerNext:y(`WorkflowStore.triggerNext`)(function*(t){return(yield*e`
        SELECT next_at FROM workflow_triggers WHERE trigger_id = ${t}
      `.pipe(k))[0]?.next_at}),triggerSet:y(`WorkflowStore.triggerSet`)(function*(t,n){yield*e`
        INSERT INTO workflow_triggers (trigger_id, next_at) VALUES (${t}, ${n})
        ON CONFLICT (trigger_id) DO UPDATE SET next_at = excluded.next_at
      `.pipe(k)}),triggerIds:e`SELECT trigger_id FROM workflow_triggers`.pipe(g(e=>e.map(e=>e.trigger_id)),k,b(`WorkflowStore.triggerIds`)),triggersKeep:y(`WorkflowStore.triggersKeep`)(function*(t){let n=yield*e`SELECT trigger_id FROM workflow_triggers`;for(let{trigger_id:r}of n)t.includes(r)||(yield*e`DELETE FROM workflow_triggers WHERE trigger_id = ${r}`)},k),hookToken:y(`WorkflowStore.hookToken`)(function*(t,n){return yield*e`
        INSERT INTO workflow_hooks (hook_id, token) VALUES (${t}, ${n})
        ON CONFLICT (hook_id) DO NOTHING
      `,(yield*e`
        SELECT token FROM workflow_hooks WHERE hook_id = ${t}
      `)[0]?.token??n},k),queuesForPlace:y(`WorkflowStore.queuesForPlace`)(function*(t,n){return(yield*e`
        SELECT 1 FROM workflow_steps WHERE run_id = ${t} AND name = ${n} AND kind = 'queue'
      `.pipe(k)).length>0}),steps:y(`WorkflowStore.steps`)(function*(t){return yield*e`
        SELECT s.name, s.kind,
               CASE WHEN back.seq IS NULL THEN s.status ELSE 'running' END AS status,
               s.attempts, s.detail, s.thread_id, s.environment_id, s.result_json, s.said,
               s.started_at, CASE WHEN back.seq IS NULL THEN s.ended_at END AS ended_at,
               CASE WHEN s.kind = 'queue' AND (s.status = 'running' OR back.seq IS NOT NULL) THEN (
                 SELECT COUNT(*) FROM workflow_pool_places me
                 JOIN workflow_pool_places other
                   ON other.pool = me.pool
                   AND ((other.state = 'returning' AND (me.state = 'queued'
                     OR (me.state = 'returning' AND other.run_id != me.run_id
                       AND (SELECT MIN(seq) FROM workflow_pool_places
                            WHERE run_id = other.run_id AND state = 'returning')
                         < (SELECT MIN(seq) FROM workflow_pool_places
                            WHERE run_id = me.run_id AND state = 'returning'))))
                     OR (other.state = 'queued' AND me.state = 'queued' AND other.seq < me.seq))
                 JOIN workflow_runs r ON r.run_id = other.run_id AND r.status != 'paused'
                 WHERE me.run_id = s.run_id AND me.name = s.name
               ) END AS ahead
        FROM workflow_steps s
        LEFT JOIN workflow_pool_places back
          ON s.kind = 'queue' AND back.run_id = s.run_id AND back.name = s.name
          AND back.state IN ('returning', 'back')
        WHERE s.run_id = ${t} ORDER BY s.started_at, s.rowid
      `.pipe(k)}),referenceNoted:y(`WorkflowStore.referenceNoted`)(function*(t,n,i){let a=yield*X,o=jsonText(i.address),s=cutGraphemes(i.title,300);(yield*e.withTransaction(w(function*(){let r=(yield*e`
              SELECT kind, key, address_json, title, url, state, steps_json, origin
              FROM workflow_run_references
              WHERE run_id = ${t} AND kind = ${i.kind} AND key = ${i.key}
            `)[0];if(r===void 0)return yield*e`
                INSERT INTO workflow_run_references (
                  run_id, kind, key, address_json, title, url, state, steps_json, origin, noted_at
                ) VALUES (
                  ${t}, ${i.kind}, ${i.key}, ${o}, ${s},
                  ${i.url??null}, ${i.state??null},
                  ${jsonText(n===null?[]:[n])}, ${n===null?`trigger`:`step`},
                  ${a}
                )
              `,yield*N(t,i,s,i.url??null),!0;let c=jsonValue(r.steps_json),l={address_json:o,title:s===``?r.title:s,url:i.url??r.url,state:i.state??r.state,steps_json:n===null||c.includes(n)?r.steps_json:jsonText([...c,n])};return l.address_json===r.address_json&&l.title===r.title&&l.url===r.url&&l.state===r.state&&l.steps_json===r.steps_json?!1:(yield*e`
              UPDATE workflow_run_references
              SET address_json = ${l.address_json}, title = ${l.title}, url = ${l.url},
                  state = ${l.state}, steps_json = ${l.steps_json}
              WHERE run_id = ${t} AND kind = ${i.kind} AND key = ${i.key}
            `,yield*N(t,i,l.title,l.url),!0)})).pipe(k))&&(yield*F(r,t))}),references:y(`WorkflowStore.references`)(function*(t){return(yield*e`
        SELECT kind, key, address_json, title, url, state, steps_json, origin
        FROM workflow_run_references WHERE run_id = ${t} ORDER BY rowid
      `.pipe(k)).map(e=>({kind:e.kind,key:e.key,address:jsonValue(e.address_json),title:e.title,url:e.url,state:e.state,steps:jsonValue(e.steps_json),origin:e.origin}))})})}),re=d(WorkflowStore,ne);export{re as a,MilestoneHub as c,jsonValue as i,J as l,detailCut as n,prefixUpperBound as o,jsonText as r,subjectOf as s,WorkflowStore as t};
//# sourceMappingURL=WorkflowStore-DwytJYr9.mjs.map