#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t,n=yield*e`
    PRAGMA table_info(auth_sessions)
  `;n.some(e=>e.name===`client_surface`)||(yield*e`
      ALTER TABLE auth_sessions
      ADD COLUMN client_surface TEXT
    `),n.some(e=>e.name===`client_app_version`)||(yield*e`
      ALTER TABLE auth_sessions
      ADD COLUMN client_app_version TEXT
    `)});export{n as default};
//# sourceMappingURL=041_AuthSessionClientConnection-CAEJPuti.mjs.map