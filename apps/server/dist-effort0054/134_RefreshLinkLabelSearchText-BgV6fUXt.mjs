#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";import{o as n}from"./messageSearchIndex-D9593MQ3.mjs";var r=e(function*(){let e=yield*t,r=``;for(;;){let t=yield*e`
      SELECT message_id, json_extract(payload_json, '$.text') AS text, search_text
      FROM orchestration_v2_projection_messages
      WHERE message_id > ${r}
        AND streaming = 0
        AND payload_json LIKE '%](%'
        AND json_valid(payload_json)
        AND json_type(payload_json, '$.text') = 'text'
      ORDER BY message_id
      LIMIT ${500}
    `;for(let r of t){let t=n(r.text);t!==r.search_text&&(yield*e`
        UPDATE orchestration_v2_projection_messages
        SET search_text = ${t}
        WHERE message_id = ${r.message_id}
      `)}if(t.length<500)break;r=t.at(-1).message_id}});export{r as default};
//# sourceMappingURL=134_RefreshLinkLabelSearchText-BgV6fUXt.mjs.map