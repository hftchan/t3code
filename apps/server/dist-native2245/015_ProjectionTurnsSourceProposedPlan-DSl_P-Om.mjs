#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;yield*e`
    ALTER TABLE projection_turns
    ADD COLUMN source_proposed_plan_thread_id TEXT
  `,yield*e`
    ALTER TABLE projection_turns
    ADD COLUMN source_proposed_plan_id TEXT
  `});export{n as default};
//# sourceMappingURL=015_ProjectionTurnsSourceProposedPlan-DSl_P-Om.mjs.map