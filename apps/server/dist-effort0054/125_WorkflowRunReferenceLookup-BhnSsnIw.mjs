#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;yield*e`
    CREATE INDEX IF NOT EXISTS workflow_run_references_key ON workflow_run_references (key)
  `,yield*e`
    CREATE INDEX IF NOT EXISTS workflow_run_references_url ON workflow_run_references (url)
    WHERE url IS NOT NULL
  `});export{n as default};
//# sourceMappingURL=125_WorkflowRunReferenceLookup-BhnSsnIw.mjs.map