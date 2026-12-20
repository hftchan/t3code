#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){yield*(yield*t)`
    CREATE INDEX IF NOT EXISTS workflow_runs_status_tags
    ON workflow_runs (status, started_at, tags_json)
  `});export{n as default};
//# sourceMappingURL=123_WorkflowRunTagIndex-x908qQfl.mjs.map