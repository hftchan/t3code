#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;yield*e`ALTER TABLE workflow_runs ADD COLUMN subject_kind TEXT`,yield*e`ALTER TABLE workflow_runs ADD COLUMN subject_key TEXT`,yield*e`ALTER TABLE workflow_runs ADD COLUMN subject_url TEXT`,yield*e`ALTER TABLE workflow_runs ADD COLUMN subject_json TEXT`,yield*e`
    CREATE INDEX IF NOT EXISTS workflow_runs_subject ON workflow_runs (subject_key)
    WHERE subject_key IS NOT NULL
  `,yield*e`
    CREATE INDEX IF NOT EXISTS workflow_runs_subject_url ON workflow_runs (subject_url)
    WHERE subject_url IS NOT NULL
  `});export{n as default};
//# sourceMappingURL=119_WorkflowRunSubject-C8_Yzx8-.mjs.map