#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;yield*e`ALTER TABLE orchestration_v2_projection_subagents ADD COLUMN completion_delivery_state TEXT`,yield*e`
    UPDATE orchestration_v2_projection_subagents
    SET completion_delivery_state = json_extract(payload_json, '$.completionDelivery.state')
    WHERE CASE WHEN json_valid(payload_json)
      THEN json_type(payload_json, '$.completionDelivery') IS NOT NULL
      ELSE 0 END
  `,yield*e`
    CREATE INDEX orchestration_v2_projection_subagents_settled_idx
    ON orchestration_v2_projection_subagents(thread_id, status, completion_delivery_state, run_id)
  `});export{n as default};
//# sourceMappingURL=075_SubagentDeliveryState-Bxt3NPIM.mjs.map