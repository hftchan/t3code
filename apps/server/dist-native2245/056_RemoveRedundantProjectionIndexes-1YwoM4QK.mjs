#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;yield*e`DROP INDEX IF EXISTS idx_projection_threads_project_id`,yield*e`DROP INDEX IF EXISTS idx_projection_thread_messages_thread_created`,yield*e`DROP INDEX IF EXISTS idx_projection_thread_activities_thread_sequence`,yield*e`DROP INDEX IF EXISTS idx_projection_turns_thread_requested`});export{n as default};
//# sourceMappingURL=056_RemoveRedundantProjectionIndexes-1YwoM4QK.mjs.map