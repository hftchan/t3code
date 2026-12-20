#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;yield*e`DROP INDEX IF EXISTS orchestration_v2_projection_nodes_parent_idx`,yield*e`DROP INDEX IF EXISTS orchestration_v2_projection_nodes_provider_turn_idx`,yield*e`DROP INDEX IF EXISTS orchestration_v2_projection_turn_items_provider_turn_idx`});export{n as default};
//# sourceMappingURL=136_DropUnusedNodeAndTurnItemIndexes-GDjkLbEx.mjs.map