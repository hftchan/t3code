#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;yield*e`ALTER TABLE agent_feedback ADD COLUMN error_code TEXT`,yield*e`CREATE INDEX agent_feedback_problem_idx ON agent_feedback(subject, created_at)`});export{n as default};
//# sourceMappingURL=121_AgentFeedbackErrorCode-B10WkeIA.mjs.map