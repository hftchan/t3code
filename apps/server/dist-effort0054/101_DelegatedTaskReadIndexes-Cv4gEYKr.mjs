#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";import{t as n}from"./delegatedTaskMessage-exKmrxYS.mjs";var r=e(function*(){let e=yield*t;yield*e`
    CREATE INDEX IF NOT EXISTS orchestration_v2_projection_runs_delegated_task_idx
    ON orchestration_v2_projection_runs(thread_id, json_extract(payload_json, '$.delegatedTaskId'))
    WHERE json_valid(payload_json) AND json_extract(payload_json, '$.delegatedTaskId') IS NOT NULL
  `,yield*e.unsafe(`
    CREATE INDEX IF NOT EXISTS orchestration_v2_projection_messages_delegated_task_idx
    ON orchestration_v2_projection_messages(thread_id, created_at, message_id)
    WHERE ${n}
  `)});export{r as default};
//# sourceMappingURL=101_DelegatedTaskReadIndexes-Cv4gEYKr.mjs.map