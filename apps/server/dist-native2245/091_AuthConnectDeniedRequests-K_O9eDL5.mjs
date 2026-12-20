#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;(yield*e`
    PRAGMA table_info(auth_pairing_links)
  `).some(e=>e.name===`connect_denied`)||(yield*e`
      ALTER TABLE auth_pairing_links
      ADD COLUMN connect_denied INTEGER NOT NULL DEFAULT 0
    `)});export{n as default};
//# sourceMappingURL=091_AuthConnectDeniedRequests-K_O9eDL5.mjs.map