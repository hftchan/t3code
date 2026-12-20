#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;yield*e`
    CREATE INDEX IF NOT EXISTS orchestration_v2_projection_turn_items_window_ordinal_idx
    ON orchestration_v2_projection_turn_items(
      thread_id, ordinal, turn_item_id, run_id, type, status, node_id, inline_work_output
    )
    WHERE inline_work_output >= 0
  `,yield*e`
    CREATE INDEX IF NOT EXISTS orchestration_v2_projection_turn_items_fold_run_idx
    ON orchestration_v2_projection_turn_items(
      run_id, ordinal, turn_item_id, thread_id, type, status, node_id, parent_item_id,
      inline_work_output
    )
    WHERE inline_work_output >= 0
  `,yield*e`
    CREATE INDEX IF NOT EXISTS orchestration_v2_projection_nodes_root_idx
    ON orchestration_v2_projection_nodes(node_id, root_node_id)
    WHERE root_node_id IS NOT NULL
  `});export{n as default};
//# sourceMappingURL=139_TurnItemFoldPlanningIndexes-BEQ-QTWQ.mjs.map