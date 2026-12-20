#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;yield*e`DROP TABLE IF EXISTS projection_thread_activities`,yield*e`DROP TABLE IF EXISTS projection_turns`,yield*e`DROP TABLE IF EXISTS projection_thread_proposed_plans`,yield*e`DROP TABLE IF EXISTS projection_pending_approvals`,yield*e`DROP TABLE IF EXISTS projection_state`,yield*e`DROP TABLE IF EXISTS checkpoint_diff_blobs`});export{n as default};
//# sourceMappingURL=063_DropUnusedV1Projections-D3V_En0g.mjs.map