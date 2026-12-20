#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{Bs as e,Os as t,Vc as n,kc as r,vv as i}from"./Schema-CJjxrQG8.mjs";import{r as a}from"./SqlClient-BGNH7kZk.mjs";import{n as o,r as s,t as c}from"./messageSearchIndex-D9593MQ3.mjs";var l=r(function*(){let r=yield*a;(yield*r`
    CREATE VIRTUAL TABLE orchestration_v2_message_search USING fts5(
      text,
      content = '',
      contentless_delete = 1,
      tokenize = 'trigram remove_diacritics 1'
    )
  `.pipe(t(!0),e(e=>i(e.reason.cause,`errcode`)&&e.reason.cause.errcode===1,e=>n(`Message search index unavailable; search will scan messages.`,e).pipe(t(!1)))))&&(yield*c(r),yield*r`
    INSERT INTO orchestration_v2_message_search (rowid, text)
    SELECT messages.rowid, ${s(r,`messages.payload_json`)}
    FROM orchestration_v2_projection_messages AS messages
    WHERE ${o(r)}
      AND json_extract(messages.payload_json, '$.text') IS NOT NULL
  `)});export{l as default};
//# sourceMappingURL=069_ThreadMessageSearch-HTUAjHQr.mjs.map