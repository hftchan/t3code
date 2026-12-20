#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;yield*e`
    ALTER TABLE projection_thread_proposed_plans
    ADD COLUMN implemented_at TEXT
  `,yield*e`
    ALTER TABLE projection_thread_proposed_plans
    ADD COLUMN implementation_thread_id TEXT
  `});export{n as default};
//# sourceMappingURL=014_ProjectionThreadProposedPlanImplementation-DE3KHXbg.mjs.map