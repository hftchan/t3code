#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;(yield*e`
    PRAGMA table_info(auth_sessions)
  `).some(e=>e.name===`last_connected_at`)||(yield*e`
      ALTER TABLE auth_sessions
      ADD COLUMN last_connected_at TEXT
    `)});export{n as default};
//# sourceMappingURL=022_AuthSessionLastConnectedAt-BSA-XRa3.mjs.map