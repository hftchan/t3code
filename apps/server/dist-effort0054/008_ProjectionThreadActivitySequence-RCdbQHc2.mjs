#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;yield*e`
    ALTER TABLE projection_thread_activities
    ADD COLUMN sequence INTEGER
  `,yield*e`
    CREATE INDEX IF NOT EXISTS idx_projection_thread_activities_thread_sequence
    ON projection_thread_activities(thread_id, sequence)
  `});export{n as default};
//# sourceMappingURL=008_ProjectionThreadActivitySequence-RCdbQHc2.mjs.map