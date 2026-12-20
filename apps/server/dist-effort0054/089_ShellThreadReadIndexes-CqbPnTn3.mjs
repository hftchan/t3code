#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;yield*e`
    CREATE INDEX IF NOT EXISTS orchestration_v2_projection_threads_worktree_path_idx
    ON orchestration_v2_projection_threads(
      CASE WHEN json_valid(payload_json) THEN json_extract(payload_json, '$.worktreePath') END
    )
  `,yield*e`
    CREATE INDEX IF NOT EXISTS orchestration_v2_projection_threads_root_thread_idx
    ON orchestration_v2_projection_threads(
      CASE WHEN json_valid(payload_json) THEN json_extract(payload_json, '$.lineage.rootThreadId') END
    )
  `,yield*e`
    CREATE INDEX IF NOT EXISTS orchestration_v2_projection_runs_run_status_idx
    ON orchestration_v2_projection_runs(run_id, status)
  `});export{n as default};
//# sourceMappingURL=089_ShellThreadReadIndexes-CqbPnTn3.mjs.map