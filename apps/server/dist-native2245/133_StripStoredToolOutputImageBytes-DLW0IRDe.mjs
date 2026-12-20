#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";import{t as n}from"./toolOutputImageBytes-WJrIqHAf.mjs";function strippedPayloadJson(e){let t=JSON.parse(e),r=n(t);return r===t?void 0:JSON.stringify(r)}var r=e(function*(){let e=yield*t,n=0;for(;;){let t=yield*e`
      SELECT rowid
      FROM orchestration_v2_projection_turn_items
      WHERE rowid > ${n}
        AND type = 'dynamic_tool'
        AND instr(payload_json, 'image') > 0
        AND json_valid(payload_json)
      ORDER BY rowid
      LIMIT ${200}
    `;for(let n of t){let[t]=yield*e`
        SELECT payload_json FROM orchestration_v2_projection_turn_items
        WHERE rowid = ${n.rowid}
      `,r=strippedPayloadJson(t.payload_json);r!==void 0&&(yield*e`
        UPDATE orchestration_v2_projection_turn_items
        SET payload_json = ${r}
        WHERE rowid = ${n.rowid}
      `)}if(t.length<200)break;n=t.at(-1).rowid}let r=0;for(;;){let t=yield*e`
      SELECT sequence
      FROM orchestration_events
      WHERE sequence > ${r}
        AND application_event_version = 2 AND aggregate_kind = 'thread'
        AND event_type = 'turn-item.updated'
        AND instr(payload_json, 'image') > 0
        AND json_valid(payload_json)
        AND json_extract(payload_json, '$.type') = 'dynamic_tool'
      ORDER BY sequence
      LIMIT ${200}
    `;for(let n of t){let[t]=yield*e`
        SELECT payload_json FROM orchestration_events WHERE sequence = ${n.sequence}
      `,r=strippedPayloadJson(t.payload_json);r!==void 0&&(yield*e`
        UPDATE orchestration_events
        SET payload_json = ${r}
        WHERE sequence = ${n.sequence}
      `)}if(t.length<200)break;r=t.at(-1).sequence}});export{r as default};
//# sourceMappingURL=133_StripStoredToolOutputImageBytes-DLW0IRDe.mjs.map