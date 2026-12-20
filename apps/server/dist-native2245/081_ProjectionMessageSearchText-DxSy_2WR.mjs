#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";import{c as n,o as r}from"./messageSearchIndex-D9593MQ3.mjs";var i=e(function*(){let e=yield*t;yield*e`ALTER TABLE orchestration_v2_projection_messages ADD COLUMN search_text TEXT`,yield*n(e);let i=``;for(;;){let t=yield*e`
      SELECT message_id, json_extract(payload_json, '$.text') AS text
      FROM orchestration_v2_projection_messages
      WHERE message_id > ${i}
        AND payload_json LIKE '%t3-citation://%'
        AND json_type(payload_json, '$.text') = 'text'
      ORDER BY message_id
      LIMIT ${500}
    `;for(let n of t){let t=r(n.text);t!==null&&(yield*e`
        UPDATE orchestration_v2_projection_messages
        SET search_text = ${t}
        WHERE message_id = ${n.message_id}
      `)}if(t.length<500)break;i=t.at(-1).message_id}});export{i as default};
//# sourceMappingURL=081_ProjectionMessageSearchText-DxSy_2WR.mjs.map