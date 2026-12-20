#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;yield*e`
    CREATE INDEX IF NOT EXISTS workflow_runs_skipped
    ON workflow_runs (workflow, started_at)
    WHERE status = 'skipped' AND parent_run_id IS NULL
  `,yield*e`
    UPDATE workflow_runs SET input_json = NULL
    WHERE status = 'skipped' AND parent_run_id IS NULL AND input_json IS NOT NULL
  `});export{n as default};
//# sourceMappingURL=113_WorkflowSkippedRuns-DudhEKBC.mjs.map