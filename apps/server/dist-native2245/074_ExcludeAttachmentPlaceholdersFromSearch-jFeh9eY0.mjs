#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";import{t as n}from"./messageSearchIndex-D9593MQ3.mjs";var r=e(function*(){let e=yield*t;(yield*e`
    SELECT 1 FROM sqlite_master WHERE name = 'orchestration_v2_message_search'
  `).length!==0&&(yield*e`DROP TRIGGER orchestration_v2_message_search_insert`,yield*e`DROP TRIGGER orchestration_v2_message_search_update`,yield*e`DROP TRIGGER orchestration_v2_message_search_delete`,yield*n(e))});export{r as default};
//# sourceMappingURL=074_ExcludeAttachmentPlaceholdersFromSearch-jFeh9eY0.mjs.map