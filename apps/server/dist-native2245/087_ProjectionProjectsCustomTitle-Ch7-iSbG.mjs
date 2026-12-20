#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;(yield*e`
    PRAGMA table_info(projection_projects)
  `).some(e=>e.name===`has_custom_title`)||(yield*e`
      ALTER TABLE projection_projects
      ADD COLUMN has_custom_title INTEGER NOT NULL DEFAULT 0
    `),yield*e`
    UPDATE projection_projects
    SET has_custom_title = 1
    WHERE project_id IN (
      SELECT stream_id FROM orchestration_events
      WHERE aggregate_kind = 'project'
        AND event_type = 'project.meta-updated'
        AND json_type(payload_json, '$.title') = 'text'
    )
  `});export{n as default};
//# sourceMappingURL=087_ProjectionProjectsCustomTitle-Ch7-iSbG.mjs.map