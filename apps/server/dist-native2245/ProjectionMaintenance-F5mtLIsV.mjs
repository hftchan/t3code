#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{n as e}from"./nodeSqliteClient-CZ0dh2KY.mjs";import{$ as t,Ac as n,Cs as r,Gh as i,Hn as a,Id as o,Jc as s,Qs as c,Sh as l,Wa as u,Zh as d,_c as f,_u as p,bu as m,do as h,kc as g,lu as _,m as v,q as y,ro as b,vc as x}from"./Schema-CJjxrQG8.mjs";import{r as S}from"./SqlClient-BGNH7kZk.mjs";import{K as C,q as w}from"./ProjectionStore-BH-F-6la.mjs";var ProjectionMaintenanceError=class extends t()(`ProjectionMaintenanceError`,{operation:y,cause:a(v())}){},ProjectionMaintenanceV2=class extends d()(`t3/orchestration-v2/ProjectionMaintenance/ProjectionMaintenanceV2`){};const T=l(1),E=`legacy-receipts-through`,D=`Deleted thread`,O=[`orchestration_v2_turn_item_positions`,`orchestration_v2_projection_turn_items`,`orchestration_v2_projection_messages`,`orchestration_v2_projection_nodes`,`orchestration_v2_projection_runs`,`orchestration_v2_projection_subagents`,`orchestration_v2_projection_context_handoffs`,`orchestration_v2_projection_runtime_requests`,`orchestration_v2_projection_plans`,`mcp_app_model_context`,`projection_thread_messages`],k=o(ProjectionMaintenanceV2,g(function*(){let t=yield*S,writeMetadata=(e,n,r)=>t`
      INSERT INTO orchestration_v2_projection_metadata (
        projection_name, schema_version, last_sequence, updated_at
      )
      VALUES (
        ${e},
        ${2},
        ${n},
        ${u(r)}
      )
      ON CONFLICT(projection_name) DO UPDATE SET
        last_sequence = excluded.last_sequence,
        updated_at = excluded.updated_at
    `,a=x(function*(n,r,i){let a=/* @__PURE__ */ new Set;for(let o=n;o<r;){let n=Math.min(o+1e3,r),s=yield*t`
          SELECT json_extract(payload_json, '$.promptSequence') AS prompt_sequence
          FROM orchestration_events
          WHERE sequence > ${o}
            AND sequence <= ${n}
            AND event_type IN ('subagent.updated', 'turn-item.updated')
            AND json_type(payload_json, '$.promptSequence') = 'integer'
        `.pipe(e);for(let e of s)a.add(e.prompt_sequence);o=n,yield*i}return a}),o=x(function*(n,r,i){let o=yield*a(n,r,i),s=yield*t`
        SELECT json_extract(event.payload_json, '$.promptSequence') AS prompt_sequence
        FROM (
          SELECT MAX(sequence) AS sequence FROM orchestration_events
          GROUP BY aggregate_kind, stream_id
        ) AS heads
        JOIN orchestration_events AS event ON event.sequence = heads.sequence
        WHERE heads.sequence <= ${n}
          AND event.event_type IN ('subagent.updated', 'turn-item.updated')
          AND json_type(event.payload_json, '$.promptSequence') = 'integer'
      `.pipe(e);for(let e of s)o.add(e.prompt_sequence);yield*i;let c=r,l=0,u=0;for(;u<n;){let r=yield*t`
          SELECT
            event.sequence,
            CASE
              WHEN event.application_event_version = 1 THEN 0
              -- The legacy importer treats a thread without thread.created as not yet imported.
              WHEN event.event_type = 'thread.created' THEN 0
              -- Codex usage history reads the selection a run attempt started with.
              WHEN event.event_type = 'run.updated'
                AND json_extract(event.payload_json, '$.status') = 'running' THEN 0
              -- The newest row keeps each stream's high water, stream_version, and snapshot sequence.
              WHEN event.sequence = (
                SELECT MAX(newer.sequence) FROM orchestration_events AS newer
                WHERE newer.aggregate_kind = event.aggregate_kind
                  AND newer.stream_id = event.stream_id
              ) THEN 0
              ELSE 1
            END AS prunable
          FROM orchestration_events AS event
          WHERE event.sequence > ${u}
            AND event.sequence <= ${n}
          ORDER BY event.sequence ASC
          LIMIT ${50}
        `.pipe(e),a=r.filter(e=>e.prunable===1).map(e=>e.sequence);if(yield*m,a.length>0&&(l+=yield*t.withTransaction(g(function*(){let e=yield*t`
                SELECT
                  sequence,
                  CASE
                    WHEN event_type IN ('subagent.updated', 'turn-item.updated')
                      AND json_type(payload_json, '$.promptSequence') = 'integer'
                    THEN json_extract(payload_json, '$.promptSequence')
                  END AS prompt_sequence
                FROM orchestration_events
                WHERE sequence > ${c}
              `;for(let t of e)t.prompt_sequence!==null&&o.add(t.prompt_sequence),c=Math.max(c,t.sequence);let n=a.filter(e=>!o.has(e));return n.length===0?0:(yield*t`DELETE FROM orchestration_events WHERE sequence IN ${t.in(n)}`,n.length)})),yield*m),yield*i,r.length<50)break;u=r.at(-1)?.sequence??n}return l}),l=x(function*(){let[e]=yield*t`SELECT changes() AS count`;return e?.count??0}),d=x(function*(e,i){return e<=0?0:yield*t.withTransaction(g(function*(){return yield*t`CREATE TEMP TABLE IF NOT EXISTS _prune_stream_heads (sequence INTEGER PRIMARY KEY)`,yield*t`DELETE FROM _prune_stream_heads`,yield*t`
              INSERT OR IGNORE INTO _prune_stream_heads (sequence)
              SELECT MAX(sequence) FROM orchestration_events
              GROUP BY aggregate_kind, stream_id
            `,yield*t`CREATE TEMP TABLE IF NOT EXISTS _prune_keep_sequences (sequence INTEGER PRIMARY KEY)`,yield*t`DELETE FROM _prune_keep_sequences`,yield*t`
              INSERT OR IGNORE INTO _prune_keep_sequences (sequence)
              SELECT sequence FROM _prune_stream_heads
            `,yield*t`
              INSERT OR IGNORE INTO _prune_keep_sequences (sequence)
              SELECT json_extract(event.payload_json, '$.promptSequence')
              FROM _prune_stream_heads AS heads
              JOIN orchestration_events AS event ON event.sequence = heads.sequence
              WHERE heads.sequence <= ${e}
                AND event.event_type IN ('subagent.updated', 'turn-item.updated')
                AND json_type(event.payload_json, '$.promptSequence') = 'integer'
            `,yield*t`
              INSERT OR IGNORE INTO _prune_keep_sequences (sequence)
              SELECT json_extract(payload_json, '$.promptSequence')
              FROM orchestration_events
              WHERE sequence > ${e}
                AND sequence <= ${i}
                AND event_type IN ('subagent.updated', 'turn-item.updated')
                AND json_type(payload_json, '$.promptSequence') = 'integer'
            `,yield*t`
              DELETE FROM orchestration_events
              WHERE sequence <= ${e}
                AND application_event_version <> 1
                AND event_type <> 'thread.created'
                AND NOT (
                  event_type = 'run.updated'
                  AND json_extract(payload_json, '$.status') = 'running'
                )
                AND NOT EXISTS (
                  SELECT 1 FROM _prune_keep_sequences AS keep
                  WHERE keep.sequence = orchestration_events.sequence
                )
            `,yield*l()})).pipe(c(t`DROP TABLE IF EXISTS _prune_keep_sequences`.pipe(r(t`DROP TABLE IF EXISTS _prune_stream_heads`),n)))}),v=x(function*(n,r,i){let a=0,o=0,s=0;for(let r=0;;){let o=yield*t`
          SELECT
            event.sequence,
            event.aggregate_kind = 'thread' AND EXISTS (
              SELECT 1 FROM orchestration_v2_legacy_imports AS legacy_import
              WHERE legacy_import.thread_id = event.stream_id
                AND legacy_import.transcript_imported_at IS NOT NULL
            ) AS imported
          FROM orchestration_events AS event
            INDEXED BY idx_orchestration_events_application_sequence
          WHERE event.application_event_version = 1
            AND event.sequence > ${r}
            AND event.sequence <= ${n}
          ORDER BY event.sequence ASC
          LIMIT ${50}
        `.pipe(e),s=o.filter(e=>e.imported===1).map(e=>e.sequence);if(yield*m,s.length>0&&(yield*t`DELETE FROM orchestration_events WHERE sequence IN ${t.in(s)}`,a+=s.length,yield*m),yield*i,o.length<50)break;r=o.at(-1)?.sequence??r}for(let n=0;;){let a=yield*t`
          SELECT
            receipt.rowid AS row_id,
            receipt.command_id,
            receipt.command_type = 'legacy' AND receipt.aggregate_kind = 'thread' AS legacy,
            receipt.command_type = 'legacy' AND receipt.aggregate_kind = 'thread' AND EXISTS (
              SELECT 1 FROM orchestration_v2_legacy_imports AS legacy_import
              WHERE legacy_import.thread_id = receipt.aggregate_id
                AND legacy_import.transcript_imported_at IS NOT NULL
            ) AS imported
          FROM orchestration_command_receipts AS receipt
          WHERE receipt.rowid > ${n} AND receipt.rowid <= ${r}
          ORDER BY receipt.rowid ASC
          LIMIT ${50}
        `.pipe(e),c=a.filter(e=>e.imported===1).map(e=>e.command_id);for(let e of a)e.legacy===1&&e.imported===0&&(s=e.row_id);if(yield*m,c.length>0&&(yield*t`DELETE FROM orchestration_command_receipts WHERE command_id IN ${t.in(c)}`,o+=c.length,yield*m),yield*i,a.length<50)break;n=a.at(-1)?.row_id??n}return{deletedEventCount:a,deletedReceiptCount:o,legacyReceiptsThrough:s}}),y=x(function*(e,n){return yield*t.withTransaction(g(function*(){yield*t`
            DELETE FROM orchestration_events
            WHERE application_event_version = 1
              AND sequence <= ${e}
              AND aggregate_kind = 'thread'
              AND EXISTS (
                SELECT 1 FROM orchestration_v2_legacy_imports AS legacy_import
                WHERE legacy_import.thread_id = orchestration_events.stream_id
                  AND legacy_import.transcript_imported_at IS NOT NULL
              )
          `;let r=yield*l();if(n<=0)return{deletedEventCount:r,deletedReceiptCount:0,legacyReceiptsThrough:0};yield*t`
            DELETE FROM orchestration_command_receipts
            WHERE rowid <= ${n}
              AND command_type = 'legacy'
              AND aggregate_kind = 'thread'
              AND EXISTS (
                SELECT 1 FROM orchestration_v2_legacy_imports AS legacy_import
                WHERE legacy_import.thread_id = orchestration_command_receipts.aggregate_id
                  AND legacy_import.transcript_imported_at IS NOT NULL
              )
          `;let i=yield*l(),[a]=yield*t`
            SELECT COALESCE(MAX(receipt.rowid), 0) AS row_id
            FROM orchestration_command_receipts AS receipt
            WHERE receipt.rowid <= ${n}
              AND receipt.command_type = 'legacy'
              AND receipt.aggregate_kind = 'thread'
              AND NOT EXISTS (
                SELECT 1 FROM orchestration_v2_legacy_imports AS legacy_import
                WHERE legacy_import.thread_id = receipt.aggregate_id
                  AND legacy_import.transcript_imported_at IS NOT NULL
              )
          `;return{deletedEventCount:r,deletedReceiptCount:i,legacyReceiptsThrough:a?.row_id??0}}))}),purgeableThreads=n=>t`
      WITH RECURSIVE shown(thread_id) AS (
        SELECT thread_id FROM orchestration_v2_projection_threads WHERE deleted_at IS NULL
        UNION
        SELECT transfer.source_thread_id
        FROM orchestration_v2_projection_context_transfers AS transfer
        JOIN orchestration_v2_projection_threads AS target
          ON target.thread_id = transfer.target_thread_id
        WHERE transfer.type = 'merge_back' AND transfer.status = 'pending'
          AND target.deleted_at IS NULL
        UNION
        SELECT json_extract(fork.payload_json, '$.forkedFrom.threadId')
        FROM shown
        JOIN orchestration_v2_projection_threads AS fork ON fork.thread_id = shown.thread_id
        WHERE json_extract(fork.payload_json, '$.forkedFrom.type') = 'run'
      ),
      candidate(thread_id) AS (${n===void 0?t`SELECT thread_id FROM orchestration_v2_projection_threads WHERE deleted_at IS NOT NULL`:t`
              SELECT ${n}
              UNION
              SELECT json_extract(fork.payload_json, '$.forkedFrom.threadId')
              FROM candidate
              JOIN orchestration_v2_projection_threads AS fork
                ON fork.thread_id = candidate.thread_id
              WHERE json_extract(fork.payload_json, '$.forkedFrom.type') = 'run'
            `})
      SELECT thread.thread_id
      FROM candidate
      JOIN orchestration_v2_projection_threads AS thread ON thread.thread_id = candidate.thread_id
      WHERE thread.deleted_at IS NOT NULL
        AND thread.thread_id NOT IN (SELECT thread_id FROM shown WHERE thread_id IS NOT NULL)
        -- Earlier effects still read the thread; a later purge or sweep takes it.
        AND NOT EXISTS (
          SELECT 1 FROM orchestration_v2_effect_outbox AS effect
          WHERE effect.thread_id = thread.thread_id
            AND effect.status IN ('pending', 'running')
            -- Title generation has its own lane and needs nothing the purge removes.
            AND effect.effect_type NOT IN ('thread-content.purge', 'thread-title.generate')
        )
        -- A live parent settles its delegated task from this child's runs.
        AND NOT EXISTS (
          SELECT 1 FROM orchestration_v2_projection_subagents AS task
          JOIN orchestration_v2_projection_threads AS parent ON parent.thread_id = task.thread_id
          WHERE task.child_thread_id = thread.thread_id
            AND task.status IN ('idle', 'pending', 'running', 'waiting')
            AND parent.deleted_at IS NULL
        )
        -- The delete's own purge always runs; the sweep only takes threads with something left.
        AND ${n===void 0?t.or([t`thread.title <> ${D}`,t`EXISTS (
            SELECT 1 FROM orchestration_events
              INDEXED BY idx_orchestration_events_agent_stream_sequence
            WHERE application_event_version = 2
              AND aggregate_kind = 'thread'
              AND stream_id = thread.thread_id
              AND event_type IN ('thread.created', 'thread.deleted')
              AND json_extract(payload_json, '$.title') IS NOT ${D}
          )`,t`json_type(thread.payload_json, '$.guestShare') IS NOT NULL`,t`EXISTS (
                  SELECT 1 FROM orchestration_events
                    INDEXED BY idx_orchestration_events_agent_stream_sequence
                  WHERE application_event_version = 2
                    AND aggregate_kind = 'thread'
                    AND stream_id = thread.thread_id
                    AND event_type NOT IN ('thread.created', 'thread.deleted')
                    AND NOT (
                      event_type = 'run.updated'
                      AND json_extract(payload_json, '$.status') = 'running'
                    )
                )`,t`EXISTS (
                  SELECT 1 FROM orchestration_v2_effect_outbox AS effect
                  WHERE effect.thread_id = thread.thread_id
                    AND effect.effect_type <> 'thread-content.purge'
                    AND (
                      effect.status IN ('succeeded', 'cancelled')
                      OR (effect.status = 'failed' AND effect.last_error IS NOT NULL)
                    )
                )`,...O.map(e=>t`EXISTS (SELECT 1 FROM ${t(e)} WHERE thread_id = thread.thread_id)`)]):t`1 = 1`}
    `.pipe(e),k=x(function*(e,n){let r=yield*purgeableThreads(e),i=u(yield*b),a=0,o=x(function*(e){for(;;){let t=yield*e;if(a+=t.length,yield*m,yield*n,t.length<50)return}});for(let{thread_id:e}of r){let n=t`EXISTS (
          SELECT 1 FROM orchestration_v2_projection_threads
          WHERE thread_id = ${e} AND deleted_at IS NOT NULL
        )`,r=t`(
          SELECT json_remove(json_set(payload_json, '$.title', ${D}), '$.guestShare')
          FROM orchestration_v2_projection_threads WHERE thread_id = ${e}
        )`;yield*t`
          UPDATE orchestration_events
          SET payload_json = json_remove(
            json_set(payload_json, '$.title', ${D}),
            '$.guestShare'
          )
          WHERE application_event_version = 2
            AND aggregate_kind = 'thread'
            AND stream_id = ${e}
            AND event_type IN ('thread.created', 'thread.deleted')
            AND ${n}
        `,yield*t`
          UPDATE orchestration_events
          SET event_type = 'thread.deleted', payload_json = ${r}, metadata_json = '{}'
          WHERE sequence = (
              SELECT MAX(sequence) FROM orchestration_events
              WHERE application_event_version = 2
                AND aggregate_kind = 'thread'
                AND stream_id = ${e}
            )
            AND event_type NOT IN ('thread.created', 'thread.deleted')
            AND NOT (
              event_type = 'run.updated' AND json_extract(payload_json, '$.status') = 'running'
            )
            AND ${n}
        `;for(let r of O)yield*o(t`
            DELETE FROM ${t(r)}
            WHERE rowid IN (
              SELECT rowid FROM ${t(r)} WHERE thread_id = ${e} LIMIT ${50}
            )
              AND ${n}
            RETURNING 1 AS purged
          `);yield*o(t`
          DELETE FROM orchestration_events
          WHERE sequence IN (
            SELECT sequence FROM orchestration_events
              INDEXED BY idx_orchestration_events_agent_stream_sequence
            WHERE application_event_version = 2
              AND aggregate_kind = 'thread'
              AND stream_id = ${e}
              AND event_type NOT IN ('thread.created', 'thread.deleted')
              AND NOT (
                event_type = 'run.updated' AND json_extract(payload_json, '$.status') = 'running'
              )
              AND sequence < (
                SELECT MAX(sequence) FROM orchestration_events
                WHERE application_event_version = 2
                  AND aggregate_kind = 'thread'
                  AND stream_id = ${e}
              )
            -- Newest first: a row borrowing its prompt goes before the anchor it borrows from.
            ORDER BY sequence DESC
            LIMIT ${50}
          )
            AND ${n}
          RETURNING 1 AS purged
        `),yield*t`
          DELETE FROM orchestration_v2_effect_outbox
          WHERE thread_id = ${e} AND status IN ('succeeded', 'cancelled')
            AND ${n}
        `,yield*t`
          UPDATE orchestration_v2_effect_outbox
          SET payload_json = CASE
            WHEN json_type(payload_json, '$.title') = 'text'
              THEN json_set(payload_json, '$.title', ${D})
            ELSE json_remove(payload_json, '$.feedback', '$.answers')
          END,
            last_error = NULL
          WHERE thread_id = ${e} AND status = 'failed' AND ${n}
        `,yield*t`
          UPDATE orchestration_v2_legacy_imports
          SET transcript_imported_at = ${i}
          WHERE thread_id = ${e} AND transcript_imported_at IS NULL AND ${n}
        `,yield*t`
          UPDATE projection_threads SET title = ${D}
          WHERE thread_id = ${e} AND ${n}
        `,yield*t`
          UPDATE orchestration_v2_projection_threads
          SET title = ${D}, payload_json = ${r}
          WHERE thread_id = ${e} AND deleted_at IS NOT NULL
        `}return a}),A=x(function*(){let e=yield*purgeableThreads(void 0);if(e.length===0)return 0;let n=u(yield*b);return yield*t.withTransaction(g(function*(){let r=0;for(let{thread_id:i}of e){let e=t`(
              SELECT json_remove(json_set(payload_json, '$.title', ${D}), '$.guestShare')
              FROM orchestration_v2_projection_threads WHERE thread_id = ${i}
            )`;yield*t`
              UPDATE orchestration_events
              SET payload_json = json_remove(
                json_set(payload_json, '$.title', ${D}),
                '$.guestShare'
              )
              WHERE application_event_version = 2
                AND aggregate_kind = 'thread'
                AND stream_id = ${i}
                AND event_type IN ('thread.created', 'thread.deleted')
            `,yield*t`
              UPDATE orchestration_events
              SET event_type = 'thread.deleted', payload_json = ${e}, metadata_json = '{}'
              WHERE sequence = (
                  SELECT MAX(sequence) FROM orchestration_events
                  WHERE application_event_version = 2
                    AND aggregate_kind = 'thread'
                    AND stream_id = ${i}
                )
                AND event_type NOT IN ('thread.created', 'thread.deleted')
                AND NOT (
                  event_type = 'run.updated' AND json_extract(payload_json, '$.status') = 'running'
                )
            `;for(let e of O)yield*t`DELETE FROM ${t(e)} WHERE thread_id = ${i}`,r+=yield*l();yield*t`
              DELETE FROM orchestration_events
              WHERE application_event_version = 2
                AND aggregate_kind = 'thread'
                AND stream_id = ${i}
                AND event_type NOT IN ('thread.created', 'thread.deleted')
                AND NOT (
                  event_type = 'run.updated' AND json_extract(payload_json, '$.status') = 'running'
                )
                AND sequence < (
                  SELECT MAX(sequence) FROM orchestration_events
                  WHERE application_event_version = 2
                    AND aggregate_kind = 'thread'
                    AND stream_id = ${i}
                )
            `,r+=yield*l(),yield*t`
              DELETE FROM orchestration_v2_effect_outbox
              WHERE thread_id = ${i} AND status IN ('succeeded', 'cancelled')
            `,yield*t`
              UPDATE orchestration_v2_effect_outbox
              SET payload_json = CASE
                WHEN json_type(payload_json, '$.title') = 'text'
                  THEN json_set(payload_json, '$.title', ${D})
                ELSE json_remove(payload_json, '$.feedback', '$.answers')
              END,
                last_error = NULL
              WHERE thread_id = ${i} AND status = 'failed'
            `,yield*t`
              UPDATE orchestration_v2_legacy_imports
              SET transcript_imported_at = ${n}
              WHERE thread_id = ${i} AND transcript_imported_at IS NULL
            `,yield*t`
              UPDATE projection_threads SET title = ${D}
              WHERE thread_id = ${i}
            `,yield*t`
              UPDATE orchestration_v2_projection_threads
              SET title = ${D}, payload_json = ${e}
              WHERE thread_id = ${i} AND deleted_at IS NOT NULL
            `}return r}))}),purgeDeletedThread=e=>k(e,_).pipe(p(`ProjectionMaintenance.purgeDeletedThread`),s(e=>new ProjectionMaintenanceError({operation:`purge deleted thread`,cause:e}))),j=f(`ProjectionMaintenance.pruneEventStore`)(function*(n=_,r){let a=r?.offline===!0,s=yield*b,c=yield*t`
          SELECT projection_name, last_sequence, updated_at
          FROM orchestration_v2_projection_metadata
          WHERE projection_name IN (
            'thread-projections', ${w}, ${C},
            ${E}
          )
        `.pipe(e),read=e=>c.find(t=>t.projection_name===e),l=read(`thread-projections`)?.last_sequence??0,u=read(w),f=read(`event-log-pruned-through`)?.last_sequence??0,p=yield*t`
          SELECT
            COALESCE((SELECT MAX(sequence) FROM orchestration_events), 0) AS sequence,
            COALESCE((SELECT MAX(rowid) FROM orchestration_command_receipts), 0) AS receipt_row_id
        `.pipe(e),m=p[0]?.sequence??0,g=0,x=u!==void 0&&h(s)-Date.parse(u.updated_at)>=i(T);if(u!==void 0&&x){let e=Math.max(Math.min(u.last_sequence,l),f);e>f&&(yield*writeMetadata(C,e,s)),g+=a?yield*d(e,m):yield*o(e,m,n)}(u===void 0||x)&&(yield*writeMetadata(w,m,s));let S=a?yield*A():yield*k(void 0,n),D=p[0]?.receipt_row_id??0,O=read(E)?.last_sequence,j=Math.min(D,O??D),M=a?yield*y(m,j):yield*v(m,j,n);g+=M.deletedEventCount,M.legacyReceiptsThrough!==O&&(yield*writeMetadata(E,M.legacyReceiptsThrough,s));let N=yield*t`PRAGMA freelist_count`,P=yield*t`PRAGMA page_size`,F=(N[0]?.freelist_count??0)*(P[0]?.page_size??0);return{deletedEventCount:g,deletedReceiptCount:M.deletedReceiptCount,purgedRowCount:S,reclaimableBytes:F}},s(e=>new ProjectionMaintenanceError({operation:`prune event store`,cause:e})));return ProjectionMaintenanceV2.of({pruneEventStore:j,purgeDeletedThread})}));export{ProjectionMaintenanceV2 as n,k as r,D as t};
//# sourceMappingURL=ProjectionMaintenance-F5mtLIsV.mjs.map