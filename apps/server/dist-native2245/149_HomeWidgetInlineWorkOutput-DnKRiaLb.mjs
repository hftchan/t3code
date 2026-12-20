#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){yield*(yield*t)`
    UPDATE orchestration_v2_projection_turn_items
    SET inline_work_output = 1
    WHERE updated_at >= '2026-12-15' AND type = 'dynamic_tool' AND payload_json LIKE '%"toolName":"%t3_widget_set"%'
  `});export{n as default};
//# sourceMappingURL=149_HomeWidgetInlineWorkOutput-DnKRiaLb.mjs.map